import path from "node:path";
import { NextResponse } from "next/server";
import {
  ALLOWED_EXTENSIONS,
  MAX_FILE_SIZE_BYTES,
  quoteSchema,
  type QuoteAttachment,
  type QuoteRecord,
} from "@/lib/quote-schema";
import {
  generateQuoteId,
  sanitizeFilename,
  saveAttachmentFile,
  saveQuote,
} from "@/lib/quote-store";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const raw = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      company: String(formData.get("company") ?? ""),
      service: String(formData.get("service") ?? ""),
      description: String(formData.get("description") ?? ""),
      quantity: String(formData.get("quantity") ?? ""),
      dimensions: String(formData.get("dimensions") ?? ""),
      city: String(formData.get("city") ?? ""),
      contactMethod: String(formData.get("contactMethod") ?? "whatsapp"),
      website: String(formData.get("website") ?? ""),
    };

    const parsed = quoteSchema.safeParse(raw);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "يرجى التحقق من البيانات المدخلة.";
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    // Handle optional reference attachment
    let attachment: QuoteAttachment | null = null;
    const maybeFile = formData.get("file");
    const quoteId = generateQuoteId();

    if (maybeFile instanceof File && maybeFile.size > 0) {
      if (maybeFile.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          {
            success: false,
            error: "حجم الملف يتجاوز الحد الأقصى المسموح به (10 ميجابايت).",
          },
          { status: 400 }
        );
      }

      const ext = path.extname(maybeFile.name).toLowerCase();
      if (
        !ALLOWED_EXTENSIONS.includes(
          ext as (typeof ALLOWED_EXTENSIONS)[number]
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "نوع الملف غير مدعوم. الصيغ المقبولة: PDF, AI, PSD, PNG, JPG, ZIP.",
          },
          { status: 400 }
        );
      }

      const cleanName = sanitizeFilename(maybeFile.name);
      const storedName = `${quoteId}-${cleanName}`;
      const buffer = Buffer.from(await maybeFile.arrayBuffer());
      await saveAttachmentFile(storedName, buffer);

      attachment = {
        originalName: maybeFile.name,
        storedName,
        sizeBytes: maybeFile.size,
        mimeType: maybeFile.type || "application/octet-stream",
      };
    }

    const record: QuoteRecord = {
      id: quoteId,
      createdAt: new Date().toISOString(),
      status: "جديد",
      name: parsed.data.name,
      phone: parsed.data.phone,
      company: parsed.data.company,
      service: parsed.data.service,
      description: parsed.data.description,
      quantity: parsed.data.quantity,
      dimensions: parsed.data.dimensions,
      city: parsed.data.city,
      contactMethod: parsed.data.contactMethod,
      attachment,
    };

    await saveQuote(record);

    return NextResponse.json(
      {
        success: true,
        referenceNumber: record.id,
        createdAt: record.createdAt,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Quote API error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "حدث خطأ أثناء حفظ الطلب. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.",
      },
      { status: 500 }
    );
  }
}
