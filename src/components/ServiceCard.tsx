import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

interface ServiceCardProps {
  title: string;
  items: readonly string[];
  icon: LucideIcon;
  accent?: boolean;
}

export function ServiceCard({
  title,
  items,
  icon: Icon,
  accent = false,
}: ServiceCardProps) {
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
