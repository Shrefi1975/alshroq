import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { CtaSection } from "@/components/CtaSection";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { companyProfile } from "@/data/company";

export const metadata: Metadata = {
  title: "معرض الأعمال",
  description:
    "استعرض نماذج أعمال مطابع الشروق العالمية في علب المطاعم والتغليف، المطبوعات التجارية، اللوحات والبنرات، تجهيزات المعارض، والهدايا الدعائية.",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#0f172a]">
      <Header />
      <main>
        <PageHeader
          badge="نماذج فعلية من أعمالنا"
          title="معرض الأعمال"
          description={`نماذج مصنفة من أعمال ${companyProfile.name} في التغليف، المطبوعات التجارية، اللوحات الإعلانية، تجهيزات المعارض، والملابس والهدايا الدعائية.`}
          currentLabel="معرض الأعمال"
          backgroundImage="/images/exhibitions/kia-event-wall.jpeg"
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PortfolioGallery />
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
