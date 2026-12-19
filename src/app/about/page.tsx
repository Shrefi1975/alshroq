import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Globe2, MapPin, Truck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { companyProfile } from "@/data/company";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "تعرف على مطابع الشروق العالمية، مقرها الرئيسي في الرياض، ومجالات تخصصها في الطباعة والتصميم والتنفيذ والتوريد والتركيب.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#0f172a]">
      <Header />
      <main>
        <PageHeader
          badge="نبذة عن المنشأة"
          title={companyProfile.name}
          description={companyProfile.tagline}
          currentLabel="من نحن"
          backgroundImage="/images/exhibitions/flawless-event-backdrop.jpeg"
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex flex-col items-center justify-center rounded-3xl border border-[#e2e5e9] bg-white p-10 text-center">
                  <div className="relative h-40 w-40 overflow-hidden rounded-full border border-[#0b1f3a]/10 bg-white shadow-sm">
                    <Image
                      src="/images/brand/logo.jpeg"
                      alt={`شعار ${companyProfile.name}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <h2 className="mt-6 text-xl font-bold text-[#0b1f3a]">
                    {companyProfile.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {companyProfile.headquarters}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold text-[#0b1f3a] sm:text-3xl">
                  طبيعة النشاط ومجالات التخصص
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {companyProfile.activity}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {companyProfile.serviceCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="flex items-center gap-2.5 rounded-xl border border-[#e2e5e9] bg-white px-4 py-3 text-sm font-semibold text-[#0b1f3a]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#c26d1f]"
                        aria-hidden="true"
                      />
                      <span>{cat.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-6">
                <MapPin
                  className="mb-3 h-6 w-6 text-[#c26d1f]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  المقر الرئيسي
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {companyProfile.headquarters}
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-6">
                <Truck
                  className="mb-3 h-6 w-6 text-[#c26d1f]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  التوصيل داخل المملكة
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  توصيل لجميع أنحاء المملكة العربية السعودية.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-6">
                <Globe2
                  className="mb-3 h-6 w-6 text-[#c26d1f]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  الشحن لدول الخليج
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  شحن لجميع دول الخليج وفق متطلبات الطلب.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
