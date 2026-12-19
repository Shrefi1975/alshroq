/**
 * قراءة متغيرات البيئة بشكل آمن دون فرض قيم افتراضية وهمية لبيانات التواصل.
 */
export function getSiteUrl(): string {
  // Netlify supplies URL for the published site and DEPLOY_PRIME_URL for previews.
  const netlifyUrl = process.env.NETLIFY
    ? (process.env.CONTEXT === "production" ? process.env.URL : process.env.DEPLOY_PRIME_URL || process.env.URL)
    : undefined;
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || netlifyUrl?.trim();
  if (!raw) return "http://localhost:3000";
  return raw.startsWith("http://") || raw.startsWith("https://")
    ? raw
    : `https://${raw}`;
}

export function getWhatsAppUrl(prefilledMessage?: string): string | null {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!number) return null;
  const query = prefilledMessage
    ? `?text=${encodeURIComponent(prefilledMessage)}`
    : "";
  return `https://wa.me/${number}${query}`;
}

export function getPhoneNumber(): string | null {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim();
  return phone || null;
}
