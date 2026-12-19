import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { readAllQuotes } from "@/lib/quote-store";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET(request: Request) {
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!adminPassword) {
    return NextResponse.json(
      {
        error:
          "لوحة الطلبات غير مفعلة بعد. يرجى إضافة ADMIN_PASSWORD في ملف .env.local.",
      },
      { status: 503 }
    );
  }

  const provided = request.headers.get("x-admin-password") ?? "";
  if (!safeEqual(provided, adminPassword)) {
    return NextResponse.json(
      { error: "كلمة المرور غير صحيحة." },
      { status: 401 }
    );
  }

  const quotes = await readAllQuotes();
  return NextResponse.json({ quotes }, { status: 200 });
}
