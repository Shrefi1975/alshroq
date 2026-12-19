import { z } from "zod";

export const ALLOWED_EXTENSIONS = [
  ".pdf",
  ".ai",
  ".psd",
  ".png",
  ".jpg",
  ".jpeg",
  ".zip",
] as const;

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "يرجى إدخال اسم العميل (حرفين على الأقل).")
    .max(120, "الاسم طويل جداً."),
  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9\s\-()]{8,20}$/,
      "يرجى إدخال رقم هاتف صحيح (مثال: +966537706846 أو 05XXXXXXXX)."
    ),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().min(2, "يرجى اختيار نوع الخدمة.").max(120),
  description: z
    .string()
    .trim()
    .min(5, "يرجى كتابة وصف مختصر للطلب (5 أحرف على الأقل).")
    .max(2000, "وصف الطلب طويل جداً."),
  quantity: z.string().trim().max(100).optional().default(""),
  dimensions: z.string().trim().max(100).optional().default(""),
  city: z
    .string()
    .trim()
    .min(2, "يرجى إدخال المدينة أو الدولة.")
    .max(100),
  contactMethod: z.enum(["whatsapp", "phone"]).default("whatsapp"),
  // Honeypot anti-spam field — must stay empty for real users
  website: z.string().max(0).optional().default(""),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export interface QuoteAttachment {
  originalName: string;
  storedName: string;
  sizeBytes: number;
  mimeType: string;
}

export interface QuoteRecord {
  id: string;
  createdAt: string;
  status: "جديد" | "قيد المراجعة" | "تم التسعير" | "مغلق";
  name: string;
  phone: string;
  company: string;
  service: string;
  description: string;
  quantity: string;
  dimensions: string;
  city: string;
  contactMethod: "whatsapp" | "phone";
  attachment: QuoteAttachment | null;
}
