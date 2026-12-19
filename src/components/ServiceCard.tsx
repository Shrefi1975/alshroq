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
      <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(11,31,58,0.05)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(11,31,58,0.12)] ${accent ? "border-[#c26d1f]/30" : "border-[#e2e5e9] hover:border-[#c26d1f]/30"}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f1f3f5]">
          <Image
            src={backgroundImage}
            alt={title}
            fill
            sizes={compactOnMobile ? "(max-width: 1023px) 50vw, 33vw" : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"}
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className={`flex flex-1 flex-col ${compactOnMobile ? "p-3 sm:p-6" : "p-6"}`}>
          <div className={`flex items-start ${compactOnMobile ? "gap-2 sm:gap-3" : "gap-3"}`}>
            <span className={`inline-flex shrink-0 items-center justify-center rounded-xl ${compactOnMobile ? "h-9 w-9 sm:h-11 sm:w-11" : "h-11 w-11"} ${accent ? "bg-[#c26d1f] text-white" : "bg-[#f7ede2] text-[#b96319]"}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 self-center">
              <h3 className={`font-bold leading-snug text-[#0b1f3a] ${compactOnMobile ? "text-sm sm:text-lg" : "text-lg"}`}>{title}</h3>
            </div>
          </div>
          <ul className={`flex flex-1 flex-wrap content-start ${compactOnMobile ? "mt-4 gap-1.5 sm:mt-5 sm:gap-2" : "mt-5 gap-2"}`}>
            {items.map((item) => (
              <li key={item} className={`rounded-lg border border-[#e9edf0] bg-[#faf9f6] font-medium leading-relaxed text-slate-700 ${compactOnMobile ? "px-1.5 py-1 text-[11px] sm:px-2.5 sm:text-xs" : "px-2.5 py-1 text-xs"}`}>{item}</li>
            ))}
          </ul>
          <div className={`border-t border-[#e2e5e9] ${compactOnMobile ? "mt-4 pt-3 sm:mt-6 sm:pt-4" : "mt-6 pt-4"}`}>
            <a href={`/quote?service=${encodeURIComponent(title)}`} className={`flex items-center justify-between gap-2 rounded-md font-semibold text-[#b96319] transition-colors hover:text-[#87430e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c26d1f] ${compactOnMobile ? "text-xs sm:text-sm" : "text-sm"}`}>
              <span>طلب تسعير لهذه الفئة</span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7ede2] transition-colors group-hover:bg-[#c26d1f] group-hover:text-white"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></span>
            </a>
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
