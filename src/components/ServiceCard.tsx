import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

interface ServiceCardProps {
  title: string;
  items: readonly string[];
  icon: LucideIcon;
  accent?: boolean;
  backgroundImage?: string;
}

export function ServiceCard({
  title,
  items,
  icon: Icon,
  accent = false,
  backgroundImage,
}: ServiceCardProps) {
  if (backgroundImage) {
    return (
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
          accent
            ? "border-[#c26d1f]/50 hover:border-[#e59a4a]"
            : "border-[#0b1f3a]/20 hover:border-[#e59a4a]/60"
        }`}
      >
        <Image
          src={backgroundImage}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            accent
              ? "bg-gradient-to-t from-[#0b1f3a]/95 via-[#0b1f3a]/82 to-[#5c330f]/75"
              : "bg-gradient-to-t from-[#0b1f3a]/95 via-[#0b1f3a]/80 to-[#0b1f3a]/65"
          }`}
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full flex-col">
          <div
            className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
              accent
                ? "bg-[#c26d1f] text-white"
                : "bg-white/15 text-amber-300 backdrop-blur-sm group-hover:bg-[#c26d1f] group-hover:text-white"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <h3 className="text-lg font-bold text-white">{title}</h3>

          <ul className="mt-4 flex flex-1 flex-wrap gap-2">
            {items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-100 backdrop-blur-sm"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-white/15 pt-4">
            <a
              href={`/quote?service=${encodeURIComponent(title)}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 transition-colors hover:text-amber-200"
            >
              <span>طلب تسعير لهذه الفئة</span>
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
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
