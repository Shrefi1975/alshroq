import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { companyProfile } from "@/data/company";

export const metadata: Metadata = {
  title: "خدماتنا",
  description:
    "استعرض جميع خدمات مطابع الشروق العالمية: المطبوعات التجارية، التغليف وعلب المطاعم والحلويات، اللوحات والبنرات، تجهيزات المعارض، والهدايا الدعائية.",
};

const serviceSections = [
  {
    id: "commercial-printing",
    title: "المطبوعات التجارية والمكتبية",
    description:
      "تنفيذ جميع المطبوعات الورقية والمكتبية التي تعتمد عليها الشركات والمؤسسات في أعمالها اليومية وتعريفها التجاري.",
    items: [
      "فواتير عادية وملونة",
      "فواتير كمبيوتر",
      "سندات",
      "عقود",
      "أوراق رسمية",
      "مراسلات",
      "بروشورات",
      "مناشير",
      "فولدرات",
      "مجلات",
      "كتيبات",
      "شهادات",
      "بطاقات الأعمال",
      "بطاقات ID",
      "النوت بوك",
    ],
    image: "/images/commercial/saleh-cars-card.jpeg",
    alt: "كرت أعمال أحمر مطبوع لمجموعة صالح للسيارات",
  },
  {
    id: "personal-printing",
    title: "المطبوعات الشخصية",
    description:
      "حلول دقيقة ومخصصة للمناسبات والاحتياجات الفردية بألوان واضحة وتنفيذ منظم.",
    items: ["الأختام", "كروت الأفراح"],
    image: "/images/packaging/moonlight-abaya-pack.jpeg",
    alt: "بطاقات وكروت شكر وتغليف مخصص",
  },
  {
    id: "packaging",
    title: "التغليف والمنتجات الغذائية",
    description:
      "تصميم وتصنيع وطباعة علب المطاعم والمقاهي والحلويات وأكياس التغليف وبوكسات الهدايا بما يبرز هوية علامتك التجارية.",
    items: [
      "علب المطاعم",
      "علب الحلويات",
      "أكياس القهوة",
      "أكياس المكسرات",
      "أكياس التغليف",
      "بوكسات الهدايا",
    ],
    image: "/images/packaging/lofty-line-box.jpeg",
    alt: "بوكس تغليف أبيض بمقبض وشريطة سوداء مع استكرات",
  },
  {
    id: "signage-and-advertising",
    title: "اللوحات والدعاية والإعلان",
    description:
      "أعمال الدعاية الخارجية والداخلية للمتاجر والمشاريع والشركات من التصميم والطباعة حتى التركيب.",
    items: [
      "البنرات",
      "الاستكرات",
      "اللوحات الإعلانية",
      "لوحات المشاريع",
      "أسوار المشاريع",
      "الطباعة على البنرات",
      "التصميم والتركيب",
    ],
    image: "/images/signage/bubble-cafe-illuminated-sign.jpeg",
    alt: "لوحة مضيئة وحروف بارزة مركبة على واجهة مقهى",
  },
  {
    id: "exhibition-displays",
    title: "تجهيزات المعارض",
    description:
      "تجهيز أجنحة المعارض والفعاليات والمؤتمرات بحلول عرض احترافية سهلة التركيب وواضحة البصري.",
    items: [
      "بوب أب",
      "رول أب",
      "دروب أب",
      "الاستندات",
      "مجسمات فوركس",
      "الأعلام",
    ],
    image: "/images/exhibitions/katkoot-alwadi-booth.jpeg",
    alt: "خلفية وبوب أب عرض لفعالية ومعرض",
  },
  {
    id: "promotional-gifts",
    title: "الهدايا الدعائية",
    description:
      "منتجات دعائية مطبوعة ومطرزة بالهوية التجارية لتعزيز حضور الشركات في الفعاليات والمناسبات.",
    items: [
      "الأقلام",
      "التيشيرتات",
      "الأكواب",
      "التقاويم",
      "الميداليات",
      "هدايا دعائية متنوعة",
    ],
    image: "/images/gifts/embroidered-cap.jpeg",
    alt: "كاب رمادي مطرز بالهوية التجارية",
  },
  {
    id: "full-execution",
    title: "خدمات التصميم والتنفيذ والتوريد والتركيب",
    description:
      "نرافقك في جميع مراحل المشروع: من إعداد التصميم والطباعة والتنفيذ حتى التوريد والتركيب مع التوصيل داخل المملكة والشحن لدول الخليج.",
    items: [
      "إعداد وتجهيز التصاميم",
      "الطباعة العادية والملونة",
      "التنفيذ والتشطيب",
      "التوريد للمشاريع والشركات",
      "التركيب الميداني للوحات والمعارض",
    ],
    image: "/images/signage/truck-wrap-campaign.jpeg",
    alt: "طباعة وتركيب استكر دعائي على شاحنة",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#0f172a]">
      <Header />
      <main>
        <PageHeader
          badge={companyProfile.name}
          title="خدماتنا وحلول الطباعة والإعلان"
          description={companyProfile.tagline}
          currentLabel="خدماتنا"
          backgroundImage="/images/packaging/kraft-restaurant-box.jpeg"
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            {serviceSections.map((section, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#e2e5e9] bg-white p-5 sm:p-8 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2e5e9] bg-[#f1f3f5]">
                      <Image
                        src={section.image}
                        alt={section.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="text-xs font-bold text-[#c26d1f]">
                      0{index + 1}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-[#0b1f3a] sm:text-3xl">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {section.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e5e9] bg-[#faf9f6] px-3 py-1.5 text-sm font-medium text-[#0b1f3a]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#c26d1f]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <a
                        href={`/quote?service=${encodeURIComponent(
                          section.title
                        )}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132d52]"
                      >
                        <span>اطلب عرض سعر لهذا القسم</span>
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
