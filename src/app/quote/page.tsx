import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { companyProfile } from "@/data/company";

export const metadata: Metadata = {
  title: "طلب عرض سعر",
  description:
    "اطلب عرض سعر مخصص لخدمات الطباعة، التغليف، اللوحات، وتجهيزات المعارض من مطابع الشروق العالمية.",
};

interface QuotePageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const params = await searchParams;
  const defaultService = params?.service ?? "";

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#0f172a]">
      <Header />
      <main>
        <PageHeader
          badge="تسعير سريع ومخصص"
          title="طلب عرض سعر"
          description="املأ بيانات طلبك ليتم تجهيز العرض المناسب وفق المواصفات والكميات المطلوبة. نخدم الرياض وجميع أنحاء المملكة ودول الخليج."
          currentLabel="طلب عرض سعر"
          backgroundImage="/images/packaging/la-touche-ziplock-bag.jpeg"
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <QuoteForm defaultService={defaultService} />
            <p className="mt-6 text-center text-sm text-slate-600">
              للاستفسار المباشر:{" "}
              <a
                href={`tel:${companyProfile.phone}`}
                dir="ltr"
                className="font-bold text-[#0b1f3a] hover:text-[#c26d1f]"
              >
                {companyProfile.phone}
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
