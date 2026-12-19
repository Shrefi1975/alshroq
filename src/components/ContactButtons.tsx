import { MessageCircle, Phone, FileText } from "lucide-react";
import { companyProfile } from "@/data/company";

interface ContactButtonProps {
  className?: string;
  label?: string;
  variant?: "primary" | "secondary" | "outline" | "light";
  message?: string;
}

export function WhatsAppButton({
  className = "",
  label = "تواصل عبر واتساب",
  variant = "secondary",
  message,
}: ContactButtonProps) {
  const href = message
    ? `${companyProfile.whatsappUrl}?text=${encodeURIComponent(message)}`
    : companyProfile.whatsappUrl;

  const styles = {
    primary:
      "bg-[#16a34a] text-white hover:bg-[#15803d] border border-transparent",
    secondary:
      "bg-white text-[#0b1f3a] hover:bg-slate-50 border border-[#e2e5e9]",
    outline:
      "bg-transparent text-white hover:bg-white/10 border border-white/30",
    light:
      "bg-[#16a34a]/10 text-[#15803d] hover:bg-[#16a34a]/20 border border-[#16a34a]/20",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function CallButton({
  className = "",
  label,
  variant = "outline",
}: Omit<ContactButtonProps, "message">) {
  const styles = {
    primary:
      "bg-[#0b1f3a] text-white hover:bg-[#132d52] border border-transparent",
    secondary:
      "bg-white text-[#0b1f3a] hover:bg-slate-50 border border-[#e2e5e9]",
    outline:
      "bg-transparent text-white hover:bg-white/10 border border-white/25",
    light:
      "bg-[#f1f3f5] text-[#0b1f3a] hover:bg-[#e2e5e9] border border-transparent",
  };

  return (
    <a
      href={`tel:${companyProfile.phone}`}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span dir="ltr">{label ?? companyProfile.phone}</span>
    </a>
  );
}

export function QuoteButton({
  className = "",
  label = "اطلب عرض سعر",
  variant = "primary",
  href = "/quote",
}: Omit<ContactButtonProps, "message"> & { href?: string }) {
  const styles = {
    primary:
      "bg-[#c26d1f] text-white hover:bg-[#a85b16] border border-transparent shadow-sm",
    secondary:
      "bg-[#0b1f3a] text-white hover:bg-[#132d52] border border-transparent",
    outline:
      "bg-transparent text-[#0b1f3a] hover:bg-[#0b1f3a]/5 border border-[#0b1f3a]/20",
    light:
      "bg-white text-[#0b1f3a] hover:bg-slate-100 border border-transparent",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
