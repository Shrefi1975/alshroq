import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { Navigation } from "@/components/Navigation";
import { QuoteButton } from "@/components/ContactButtons";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e2e5e9]/90 bg-[#faf9f6]/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="الرئيسية - مطابع الشروق العالمية">
          <BrandLogo />
        </Link>

        <Navigation />

        <div className="hidden items-center gap-3 lg:flex">
          <QuoteButton label="اطلب عرض سعر" className="px-4 py-2.5" />
        </div>
      </div>
    </header>
  );
}
