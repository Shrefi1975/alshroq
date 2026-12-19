import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Gift,
  Globe2,
  Layers,
  MapPin,
  Package,
  Palette,
  Printer,
  Store,
  Truck,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import {
  CallButton,
  QuoteButton,
  WhatsAppButton,
} from "@/components/ContactButtons";
import { ServiceCard } from "@/components/ServiceCard";
import { HeroImageSlider } from "@/components/HeroImageSlider";
import { FeaturedPortfolio } from "@/components/FeaturedPortfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { QuoteForm } from "@/components/QuoteForm";
import { CtaSection } from "@/components/CtaSection";
import { companyProfile } from "@/data/company";
import { portfolioItems } from "@/data/portfolio";

const categoryIcons: Record<string, typeof Printer> = {
  "commercial-printing": BookOpen,
  "personal-printing": Award,
  packaging: Package,
  "signage-and-advertising": Building2,
  "exhibition-displays": Store,
  "promotional-gifts": Gift,
  "notebooks-and-other": Layers,
};

const categoryImages: Record<string, string> = {
  "commercial-printing": "/images/commercial/saleh-cars-card.jpeg",
  "personal-printing": "/images/packaging/moonlight-abaya-pack.jpeg",
  packaging: "/images/packaging/lofty-line-box.jpeg",
  "signage-and-advertising": "/images/signage/bubble-cafe-illuminated-sign.jpeg",
  "exhibition-displays": "/images/exhibitions/katkoot-alwadi-booth.jpeg",
  "promotional-gifts": "/images/gifts/embroidered-cap.jpeg",
  "notebooks-and-other": "/images/packaging/guess-paper-bags.jpeg",
};

const workflowSteps = [
  {
    number: "01",
    title: "التصميم",
    description:
      "إعداد وتجهيز ملفات التصميم بما يناسب الهوية البصرية والمقاسات المطلوبة للطباعة أو التنفيذ.",
    icon: Palette,
  },
  {
    number: "02",
    title: "الطباعة",
    description:
      "تنفيذ المطبوعات العادية والملونة، التغليف، البنرات، الاستكرات، والهدايا الدعائية بمقاسات متنوعة.",
    icon: Printer,
  },
  {
    number: "03",
    title: "التنفيذ والتوريد",
    description:
      "تجهيز علب المطاعم، بوكسات الهدايا، استندات المعارض، ولوحات وأسوار المشاريع وفق المواصفات.",
    icon: Layers,
  },
  {
    number: "04",
    title: "التركيب",
    description:
      "تركيب اللوحات الإعلانية، البنرات، أسوار المشاريع، وتجهيزات المعارض بدقة وتنظيم.",
    icon: Wrench,
  },
];

const featuredPortfolio = [
  portfolioItems.find((i) => i.id === "lofty-line-box"),
  portfolioItems.find((i) => i.id === "kraft-restaurant-box"),
  portfolioItems.find((i) => i.id === "bubble-cafe-illuminated-sign"),
  portfolioItems.find((i) => i.id === "katkoot-alwadi-booth"),
  portfolioItems.find((i) => i.id === "saleh-cars-card"),
  portfolioItems.find((i) => i.id === "embroidered-cap"),
].filter((i): i is NonNullable<typeof i> => Boolean(i));

export default function HomePage() {
  const packagingCat = companyProfile.serviceCategories.find(
    (c) => c.id === "packaging"
  );
  const signageCat = companyProfile.serviceCategories.find(
    (c) => c.id === "signage-and-advertising"
  );
  const exhibitionCat = companyProfile.serviceCategories.find(
    (c) => c.id === "exhibition-displays"
  );
  const commercialCat = companyProfile.serviceCategories.find(
    (c) => c.id === "commercial-printing"
  );
  const giftsCat = companyProfile.serviceCategories.find(
    (c) => c.id === "promotional-gifts"
  );

  return (
    <div id="top" className="min-h-screen bg-[#faf9f6] text-[#0f172a]">
      <Header />

      <main>
        <ScrollReveal />
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-[#e2e5e9] bg-[#0b1f3a] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(194,109,31,0.18),transparent_42%),linear-gradient(135deg,#0b1f3a_20%,#112d4c_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(to left, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
          <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 lg:pe-8">
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#e59a4a]/25 bg-[#e59a4a]/10 px-3.5 py-2 text-xs font-semibold text-[#f1bd83] sm:px-4">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{companyProfile.headquarters}</span>
                  <span className="hidden text-white/30 sm:inline" aria-hidden="true">|</span>
                  <span className="hidden sm:inline">توصيل للمملكة وشحن لدول الخليج</span>
                </div>

                <h1 className="mt-6 max-w-2xl text-3xl font-bold leading-[1.35] tracking-tight text-white sm:mt-7 sm:text-5xl sm:leading-[1.3] lg:text-[3.4rem]">
                  طباعة، تصميم، تنفيذ
                  <span className="mt-2 block text-[#e9a65e] sm:hidden">حلول طباعة ودعاية متكاملة</span>
                  <span className="mt-2 hidden text-[#e9a65e] sm:block">كل ما تحتاجونه في عالم الطباعة والدعاية والإعلان</span>
                </h1>

                <div aria-hidden="true" className="mt-5 h-1 w-14 rounded-full bg-[#e59a4a] sm:mt-6" />
                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:hidden">نصمم ونطبع وننفذ حلولاً تعكس هوية مشروعك، من التغليف إلى اللوحات والمعارض.</p>
                <p className="mt-5 hidden max-w-xl text-base leading-8 text-slate-300 sm:block lg:text-lg">
                  في {companyProfile.name} نقدم حلولاً متكاملة تشمل المطبوعات
                  التجارية، علب المطاعم والحلويات والتغليف، اللوحات والبنرات
                  وأسوار المشاريع، تجهيزات المعارض، والهدايا الدعائية مع خدمات
                  التوريد والتركيب.
                </p>

                <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
                  <QuoteButton
                    href="/quote"
                    label="اطلب عرض سعر"
                    className="min-h-12 flex-1 rounded-xl px-4 py-3.5 shadow-lg shadow-black/10 sm:flex-none sm:px-7"
                  />
                  <WhatsAppButton
                    variant="outline"
                    label="تواصل عبر واتساب"
                    className="min-h-12 flex-1 rounded-xl px-4 py-3.5 sm:flex-none sm:px-7"
                    message="مرحباً مطابع الشروق العالمية، أرغب في الاستفسار وطلب عرض سعر."
                  />
                </div>

                <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-300 sm:flex sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e9a65e]" aria-hidden="true" />
                    تصميم وطباعة وتنفيذ
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e9a65e]" aria-hidden="true" />
                    توريد وتركيب اللوحات وأسوار المشاريع
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e9a65e]" aria-hidden="true" />
                    توصيل وشحن لجميع المناطق والخليج
                  </span>
                </div>
              </div>

              {/* Hero Real Product Showcase */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/15 bg-white/5 p-3 backdrop-blur-sm">
                  <HeroImageSlider />
                  <div className="mt-3 grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-white/5 px-3 py-3">
                      <p className="text-xs text-slate-300">المقر الرئيسي</p>
                      <p className="mt-1 text-sm font-bold text-white">الرياض</p>
                    </div>
                    <div className="rounded-xl bg-white/5 px-3 py-3">
                      <p className="text-xs text-slate-300">للتواصل المباشر</p>
                      <a
                        href={`tel:${companyProfile.phone}`}
                        dir="ltr"
                        className="mt-1 block text-sm font-bold text-amber-300 hover:text-amber-200"
                      >
                        {companyProfile.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. All Services Overview */}
        <section id="services" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-sm font-bold text-[#c26d1f]">
                  خدماتنا المتكاملة
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">
                  حلول طباعة وإعلان شاملة للشركات والمشاريع
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {companyProfile.activity}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0b1f3a] hover:text-[#c26d1f]"
              >
                <span>عرض جميع الخدمات</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {companyProfile.serviceCategories.map((category, index) => (
                <div key={category.id} data-reveal style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as React.CSSProperties}>
                <ServiceCard
                  key={category.id}
                  title={category.title}
                  items={category.items}
                  icon={categoryIcons[category.id] ?? Printer}
                  accent={category.id === "packaging"}
                  compactOnMobile
                  backgroundImage={categoryImages[category.id]}
                />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Featured Section: Packaging & Restaurant Boxes */}
        <section
          id="packaging"
          className="border-y border-[#e2e5e9] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div data-reveal className="grid items-center gap-10 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-[#e2e5e9]">
                  <Image
                    src="/images/packaging/lofty-line-box.jpeg"
                    alt="بوكس تغليف أبيض بمقبض وشريطة سوداء"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2e5e9]">
                  <Image
                    src="/images/packaging/kraft-restaurant-box.jpeg"
                    alt="علب كرتون كرافت مطبوعة للمطاعم"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2e5e9]">
                  <Image
                    src="/images/packaging/pink-cafe-boxes.jpeg"
                    alt="علب مشروبات وقهوة ملونة للمقاهي"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-[#f7ede2] px-3.5 py-1 text-xs font-bold text-[#c26d1f]">
                  قطاع التغليف والضيافة
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">
                  علب المطاعم والحلويات وحلول التغليف المخصصة
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  ننفذ حلول التغليف للمطاعم والمقاهي ومتاجر الحلويات والهدايا،
                  بما يعكس هوية العلامة التجارية ويحافظ على جودة التقديم.
                </p>

                {packagingCat && (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {packagingCat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm font-semibold text-[#0b1f3a]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#c26d1f]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <QuoteButton
                    href={`/quote?service=${encodeURIComponent("التغليف")}`}
                    label="اطلب تسعير التغليف"
                  />
                  <WhatsAppButton
                    variant="light"
                    message="مرحباً، أرغب في الاستفسار عن علب المطاعم والتغليف."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Featured Section: Signage, Banners & Exhibitions */}
        <section id="signage" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div data-reveal className="grid items-center gap-10 lg:grid-cols-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <span className="inline-block rounded-full bg-[#0b1f3a]/10 px-3.5 py-1 text-xs font-bold text-[#0b1f3a]">
                  الدعاية الخارجية والمعارض
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">
                  اللوحات، البنرات، أسوار المشاريع، وتجهيزات المعارض
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  من التصميم والطباعة إلى التوريد والتركيب في الموقع؛ نغطي
                  احتياجات الشركات والمشاريع والفعاليات والمعارض.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
                  {signageCat && (
                    <div className="rounded-2xl border border-[#e2e5e9] bg-white p-3 sm:p-5">
                      <h3 className="text-sm font-bold text-[#0b1f3a]">
                        {signageCat.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:hidden">لوحات وبنرات واستكرات وأسوار مشاريع، مع التصميم والتركيب.</p>
                      <ul className="mt-3 hidden space-y-2 text-sm text-slate-600 sm:block">
                        {signageCat.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#c26d1f]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exhibitionCat && (
                    <div className="rounded-2xl border border-[#e2e5e9] bg-white p-3 sm:p-5">
                      <h3 className="text-sm font-bold text-[#0b1f3a]">
                        {exhibitionCat.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:hidden">بوب أب ورول أب واستندات ومجسمات وأعلام للفعاليات.</p>
                      <ul className="mt-3 hidden space-y-2 text-sm text-slate-600 sm:block">
                        {exhibitionCat.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0b1f3a]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <QuoteButton
                    href={`/quote?service=${encodeURIComponent(
                      "اللوحات والإعلانات"
                    )}`}
                    label="اطلب تسعير اللوحات أو المعارض"
                  />
                  <CallButton variant="light" />
                </div>
              </div>

              <div className="order-1 grid grid-cols-2 gap-3 lg:order-2 lg:col-span-6">
                <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-[#e2e5e9]">
                  <Image
                    src="/images/signage/bubble-cafe-illuminated-sign.jpeg"
                    alt="لوحة مضيئة وحروف بارزة مركبة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2e5e9]">
                  <Image
                    src="/images/exhibitions/flawless-event-backdrop.jpeg"
                    alt="تجهيز بوث عرض مع طاولة استقبال"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2e5e9]">
                  <Image
                    src="/images/signage/truck-wrap-campaign.jpeg"
                    alt="تغليف شاحنة باستكر إعلاني"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Promotional Gifts & Commercial Printing */}
        <section className="border-y border-[#e2e5e9] bg-[#f1f3f5]/70 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-bold text-[#c26d1f]">
                الهدايا الدعائية والمطبوعات التجارية
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">
                مطبوعات يومية وهدايا دعائية تعزز حضور علامتك التجارية
              </h2>
            </div>

            <div data-reveal className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-1 sm:gap-6 lg:grid-cols-2">
              {commercialCat && (
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e5e9] bg-white">
                  <div className="relative aspect-[16/9] border-b border-[#e2e5e9]">
                    <Image
                      src="/images/commercial/saleh-cars-card.jpeg"
                      alt="كروت أعمال مطبوعة"
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3 sm:p-7">
                    <h3 className="text-sm font-bold text-[#0b1f3a] sm:text-xl">
                      {commercialCat.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1 sm:mt-4 sm:gap-2">
                      {commercialCat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-[#e2e5e9] bg-[#faf9f6] px-1.5 py-1 text-[11px] sm:px-3 sm:py-1.5 sm:text-sm font-medium text-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {giftsCat && (
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e5e9] bg-white">
                  <div className="relative aspect-[16/9] border-b border-[#e2e5e9]">
                    <Image
                      src="/images/apparel/polo-shirt-branded.jpeg"
                      alt="تيشيرت بولو مطبوع ومطرز بالشعار"
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3 sm:p-7">
                    <h3 className="text-sm font-bold text-[#0b1f3a] sm:text-xl">
                      {giftsCat.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1 sm:mt-4 sm:gap-2">
                      {giftsCat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-[#c26d1f]/20 bg-[#f7ede2]/60 px-1.5 py-1 text-[11px] sm:px-3 sm:py-1.5 sm:text-sm font-medium text-[#0b1f3a]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:mt-4 sm:text-sm sm:leading-5">
                      متاح أيضاً: النوت بوك، الأختام، كروت الأفراح، وجميع أنواع
                      المطبوعات الأخرى.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 6. Curated Portfolio */}
        <section id="portfolio" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-sm font-bold text-[#c26d1f]">
                  معرض الأعمال
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">
                  نماذج مختارة من أعمالنا
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  صور حقيقية لأعمالنا في التغليف، المطبوعات، اللوحات، وتجهيزات
                  المعارض والهدايا الدعائية.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0b1f3a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132d52]"
              >
                <span>تصفح المعرض الكامل</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <FeaturedPortfolio items={featuredPortfolio} />
          </div>
        </section>

        {/* 7. Process Section */}
        <section
          id="process"
          className="border-y border-[#e2e5e9] bg-white py-10 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold text-[#c26d1f]">
                منهجية التنفيذ
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">
                من الفكرة والتصميم حتى التوريد والتركيب
              </h2>
            </div>

            <div className="relative mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
              <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-11 hidden border-t-2 border-dashed border-[#c26d1f]/30 lg:block" />
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    data-reveal
                    style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
                    className="relative rounded-2xl border border-[#e2e5e9] bg-[#faf9f6] p-3 shadow-sm sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl bg-[#0b1f3a] text-white shadow-lg">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-2xl font-bold text-[#c26d1f]/40 sm:text-4xl">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold sm:mt-5 sm:text-lg text-[#0b1f3a]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Delivery & GCC Shipping Section */}
        <section id="shipping" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-7">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b1f3a]/5 text-[#0b1f3a]">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  المقر الرئيسي
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {companyProfile.headquarters}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-7">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7ede2] text-[#c26d1f]">
                  <Truck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  التوصيل داخل المملكة
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  توصيل طلبات المطبوعات والتغليف والتجهيزات إلى جميع أنحاء
                  المملكة العربية السعودية.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e2e5e9] bg-white p-7">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b1f3a]/5 text-[#0b1f3a]">
                  <Globe2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1f3a]">
                  الشحن لدول الخليج
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  خدمة الشحن متاحة لجميع دول الخليج وفق متطلبات الطلب والكمية.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="home-quote" className="border-t border-[#e2e5e9] bg-[#f1f3f5]/70 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4" data-reveal>
              <span className="text-sm font-bold text-[#c26d1f]">لنبدأ مشروعك</span>
              <h2 className="mt-3 text-2xl font-bold text-[#0b1f3a] sm:text-4xl">اطلب عرض سعر لمشروعك</h2>
              <p className="mt-4 leading-relaxed text-slate-600">شاركنا تفاصيل طلبك وأرفق ما يساعدنا على فهم احتياجاتك. سيتم تسجيل طلبك في نظام استقبال الطلبات.</p>
            </div>
            <div className="lg:col-span-8" data-reveal><QuoteForm /></div>
          </div>
        </section>

        {/* 9. Final CTA */}
        <CtaSection />
      </main>

      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
