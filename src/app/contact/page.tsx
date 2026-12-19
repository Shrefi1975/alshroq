import type { Metadata } from "next";
import { Globe2, MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import {
  CallButton,
  QuoteButton,
  WhatsAppButton,
} from "@/components/ContactButtons";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { companyProfile } from "@/data/company";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "تواصل مع مطابع الشروق العالمية في الرياض عبر الهاتف أو واتساب لطلبات الطباعة والتغليف واللوحات والمعارض.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#0f172a]">
      <Header />
      <main>
        <PageHeader
          badge="خدمة العملاء والطلبات"
          title="تواصل معنا"
          description="يسعدنا تواصلك معنا للاستفسار عن جميع خدمات الطباعة والدعاية والإعلان وطلب عروض الأسعار."
          currentLabel="تواصل معنا"
          backgroundImage="/images/signage/truck-wrap-campaign.jpeg"
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#e2e5e9] bg-white p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7ede2] text-[#c26d1f]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-[#0b1f3a]">
                  الهاتف المباشر
                </h2>
                <a
                  href={`tel:${companyProfile.phone}`}
                  dir="ltr"
                  className="mt-2 block text-xl font-bold text-[#0b1f3a] hover:text-[#c26d1f]"
                >
                  {companyProfile.phone}
                </a>
                <div className="mt-5">
                  <CallButton variant="primary" className="w-full" />
                </div>
              </div>

              <div className="rounded-3xl border border-[#e2e5e9] bg-white p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#16a34a]/10 text-[#16a34a]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-[#0b1f3a]">
                  واتساب
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  تواصل مباشر عبر واتساب لإرسال تفاصيل طلبك أو صور مرجعية.
                </p>
                <div className="mt-5">
                  <WhatsAppButton
                    variant="primary"
                    label="فتح محادثة واتساب"
                    className="w-full"
                    message="مرحباً مطابع الشروق العالمية، أرغب في الاستفسار وطلب عرض سعر."
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-6">
                <MapPin
                  className="mb-3 h-5 w-5 text-[#c26d1f]"
                  aria-hidden="true"
                />
                <h3 className="text-base font-bold text-[#0b1f3a]">
                  المقر الرئيسي
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {companyProfile.headquarters}
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-6">
                <Truck
                  className="mb-3 h-5 w-5 text-[#c26d1f]"
                  aria-hidden="true"
                />
                <h3 className="text-base font-bold text-[#0b1f3a]">
                  التوصيل داخل المملكة
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  التوصيل لجميع أنحاء المملكة العربية السعودية.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-6">
                <Globe2
                  className="mb-3 h-5 w-5 text-[#c26d1f]"
                  aria-hidden="true"
                />
                <h3 className="text-base font-bold text-[#0b1f3a]">
                  الشحن لدول الخليج
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  الشحن لجميع دول الخليج.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-3xl border border-[#e2e5e9] bg-white p-8 text-center">
              <h2 className="text-xl font-bold text-[#0b1f3a]">
                تفضل بتعبئة نموذج طلب عرض السعر؟
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                أدخل مواصفات الطلب والكميات والمقاسات لتسهيل تسعيره.
              </p>
              <div className="mt-5">
                <QuoteButton label="الانتقال إلى نموذج طلب عرض السعر" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
