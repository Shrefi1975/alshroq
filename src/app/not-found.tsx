import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteButton } from "@/components/ContactButtons";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#0f172a]">
      <Header />
      <main className="mx-auto flex flex-1 max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
        <span className="text-sm font-bold text-[#c26d1f]">خطأ 404</span>
        <h1 className="mt-2 text-3xl font-bold text-[#0b1f3a] sm:text-4xl">
          الصفحة غير موجودة
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          عذراً، الرابط الذي تبحث عنه غير متوفر أو تم نقله. يمكنك العودة إلى
          الصفحة الرئيسية أو تصفح خدماتنا ومعرض الأعمال.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-[#0b1f3a] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132d52]"
          >
            العودة للرئيسية
          </Link>
          <Link
            href="/services"
            className="rounded-lg border border-[#e2e5e9] bg-white px-6 py-3 text-sm font-semibold text-[#0b1f3a] transition-colors hover:bg-slate-50"
          >
            خدماتنا
          </Link>
          <QuoteButton label="اطلب عرض سعر" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
