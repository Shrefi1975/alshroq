import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

interface ServiceCardProps {
  title: string;
  items: readonly string[];
  icon: LucideIcon;
  accent?: boolean;
  backgroundImage?: string;
  compactOnMobile?: boolean;
}

export function ServiceCard({
  title,
  items,
  icon: Icon,
  accent = false,
  backgroundImage,
  compactOnMobile = false,
}: ServiceCardProps) {
  if (backgroundImage) {
    return (
      <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-lg ${accent ? "border-[#c26d1f]/40" : "border-[#e2e5e9]"}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f1f3f5]">
          <Image src={backgroundImage} alt={title} fill sizes={compactOnMobile ? "(max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"} className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
        </div>
        <div className={`flex flex-1 flex-col ${compactOnMobile ? "p-3 sm:p-6" : "p-6"}`}>
          <div className={`${compactOnMobile ? "mb-3 h-9 w-9 sm:mb-4 sm:h-11 sm:w-11" : "mb-4 h-11 w-11"} inline-flex items-center justify-center rounded-xl ${accent ? "bg-[#c26d1f] text-white" : "bg-[#0b1f3a]/5 text-[#0b1f3a]"}`}><Icon className="h-5 w-5" aria-hidden="true" /></div>
          <h3 className={`${compactOnMobile ? "text-sm sm:text-lg" : "text-lg"} font-bold text-[#0b1f3a]`}>{title}</h3>
          <ul className={`flex flex-1 flex-wrap content-start ${compactOnMobile ? "mt-3 gap-1 sm:mt-4 sm:gap-2" : "mt-4 gap-2"}`}>
            {items.map((item) => <li key={item} className={`rounded-md bg-[#f1f3f5] font-medium leading-relaxed text-slate-700 ${compactOnMobile ? "px-1.5 py-0.5 text-[11px] sm:px-2.5 sm:py-1 sm:text-xs" : "px-2.5 py-1 text-xs"}`}>{item}</li>)}
          </ul>
          <div className={`border-t border-[#e2e5e9] ${compactOnMobile ? "mt-4 pt-3 sm:mt-6 sm:pt-4" : "mt-6 pt-4"}`}>
            <a href={`/quote?service=${encodeURIComponent(title)}`} className={`inline-flex items-center gap-1.5 font-semibold text-[#c26d1f] hover:text-[#a85b16] ${compactOnMobile ? "text-xs sm:text-sm" : "text-sm"}`}>طلب تسعير لهذه الفئة <ArrowLeft className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border p-6 transition-colors ${
        accent
          ? "border-[#c26d1f]/30 bg-[#f7ede2]/45 hover:border-[#c26d1f]/55"
          : "border-[#e2e5e9] bg-white hover:border-[#0b1f3a]/25"
      }`}
    >
      <div
        className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${
          accent
            ? "bg-[#c26d1f] text-white"
            : "bg-[#0b1f3a]/5 text-[#0b1f3a] group-hover:bg-[#0b1f3a] group-hover:text-white"
        } transition-colors`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      <h3 className="text-lg font-bold text-[#0b1f3a]">{title}</h3>

      <ul className="mt-4 flex flex-1 flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-md bg-[#f1f3f5] px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-[#e2e5e9]/70 pt-4">
        <a
          href={`/quote?service=${encodeURIComponent(title)}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c26d1f] transition-colors hover:text-[#a85b16]"
        >
          <span>طلب تسعير لهذه الفئة</span>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
