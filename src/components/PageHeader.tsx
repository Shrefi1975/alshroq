import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  currentLabel: string;
}

export function PageHeader({
  badge,
  title,
  description,
  currentLabel,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[#e2e5e9] bg-[#0b1f3a] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="مسار التنقل"
          className="mb-5 flex items-center gap-1.5 text-xs text-slate-300"
        >
          <Link href="/" className="transition-colors hover:text-amber-300">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <span className="text-amber-300">{currentLabel}</span>
        </nav>

        {badge && (
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-amber-300">
            {badge}
          </span>
        )}
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
