import { MessageCircle } from "lucide-react";
import { companyProfile } from "@/data/company";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={`${companyProfile.whatsappUrl}?text=${encodeURIComponent(
        "مرحباً مطابع الشروق العالمية، أرغب في الاستفسار وطلب عرض سعر."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="التواصل عبر واتساب مع مطابع الشروق العالمية"
      className="fixed bottom-5 left-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-lg ring-4 ring-[#16a34a]/20 transition-transform hover:scale-105 hover:bg-[#15803d]"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
