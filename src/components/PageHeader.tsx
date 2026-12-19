import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  currentLabel: string;
  backgroundImage?: string;
}

export function PageHeader({
  badge,
  title,
  description,
  currentLabel,
  backgroundImage,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#e2e5e9] bg-[#0b1f3a] py-14 text-white sm:py-20">
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-85"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0b1f3a]/95 via-[#0b1f3a]/75 to-[#0b1f3a]/45"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
            {badge}
          </span>
        )}
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
