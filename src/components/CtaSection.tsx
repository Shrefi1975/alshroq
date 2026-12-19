import {
  CallButton,
  QuoteButton,
  WhatsAppButton,
} from "@/components/ContactButtons";
import { companyProfile } from "@/data/company";

interface CtaSectionProps {
  id?: string;
  title?: string;
  description?: string;
}

export function CtaSection({
  id = "contact",
  title = "هل لديك مشروع طباعة أو تغليف أو تجهيز لوحات؟",
  description = "تواصل معنا مباشرة للحصول على عرض سعر مناسب لمواصفاتك وكمياتك. مقرنا الرئيسي في الرياض مع توصيل لجميع أنحاء المملكة وشحن لدول الخليج.",
}: CtaSectionProps) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0b1f3a] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#c26d1f]"
            aria-hidden="true"
          />
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-semibold text-amber-300">
            {companyProfile.name}
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold leading-snug text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              variant="primary"
              className="w-full sm:w-auto"
              message="مرحباً مطابع الشروق العالمية، أرغب في طلب عرض سعر."
            />
            <CallButton variant="outline" className="w-full sm:w-auto" />
            <QuoteButton
              href={companyProfile.whatsappUrl}
              variant="light"
              label="إرسال تفاصيل الطلب"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
