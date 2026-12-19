"use client";

import { useState, type FormEvent } from "react";
import { Lock, RefreshCw, Paperclip } from "lucide-react";
import type { QuoteRecord } from "@/lib/quote-schema";
import { BrandLogo } from "@/components/BrandLogo";

export default function AdminQuotesPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchQuotes(pass: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/quotes", {
        headers: { "x-admin-password": pass },
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthenticated(false);
        setError(data?.error ?? "تعذر التحقق من الصلاحية.");
        return;
      }
      setQuotes(Array.isArray(data?.quotes) ? data.quotes : []);
      setAuthenticated(true);
    } catch {
      setError("حدث خطأ في الاتصال بالخادم.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchQuotes(password);
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <BrandLogo />
          {authenticated && (
            <button
              type="button"
              onClick={() => fetchQuotes(password)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e2e5e9] bg-white px-4 py-2 text-sm font-semibold text-[#0b1f3a] hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              تحديث الطلبات
            </button>
          )}
        </div>

        {!authenticated ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#e2e5e9] bg-white p-8 shadow-sm">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b1f3a]/5 text-[#0b1f3a]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-[#0b1f3a]">
              لوحة استعراض طلبات عروض الأسعار
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              هذه الصفحة محمية ومخصصة لإدارة مطابع الشروق العالمية فقط.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
                >
                  كلمة المرور
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm focus:border-[#c26d1f] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#0b1f3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#132d52] disabled:opacity-60"
              >
                {loading ? "جارٍ التحقق..." : "دخول"}
              </button>
            </form>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#e2e5e9] bg-white p-6 shadow-sm">
            <h1 className="text-xl font-bold text-[#0b1f3a]">
              الطلبات الواردة ({quotes.length})
            </h1>

            {quotes.length === 0 ? (
              <p className="mt-6 text-sm text-slate-500">
                لا توجد طلبات مسجلة حتى الآن.
              </p>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-right text-sm">
                  <thead>
                    <tr className="border-b border-[#e2e5e9] text-slate-500">
                      <th className="py-3 pl-4 font-semibold">رقم الطلب</th>
                      <th className="py-3 pl-4 font-semibold">العميل</th>
                      <th className="py-3 pl-4 font-semibold">الخدمة</th>
                      <th className="py-3 pl-4 font-semibold">التفاصيل</th>
                      <th className="py-3 pl-4 font-semibold">المرفق</th>
                      <th className="py-3 pl-4 font-semibold">التاريخ</th>
                      <th className="py-3 font-semibold">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e5e9]">
                    {quotes.map((q) => (
                      <tr key={q.id} className="align-top">
                        <td className="py-4 pl-4 font-mono text-xs font-bold text-[#0b1f3a]">
                          {q.id}
                        </td>
                        <td className="py-4 pl-4">
                          <div className="font-semibold text-[#0b1f3a]">
                            {q.name}
                          </div>
                          {q.company && (
                            <div className="text-xs text-slate-500">
                              {q.company}
                            </div>
                          )}
                          <div dir="ltr" className="mt-1 text-right text-xs">
                            {q.phone}
                          </div>
                          <div className="text-xs text-slate-500">{q.city}</div>
                        </td>
                        <td className="py-4 pl-4 font-medium text-[#0b1f3a]">
                          {q.service}
                        </td>
                        <td className="max-w-xs py-4 pl-4 text-xs leading-relaxed text-slate-600">
                          <p>{q.description}</p>
                          {(q.quantity || q.dimensions) && (
                            <p className="mt-1 text-slate-500">
                              {q.quantity && `الكمية: ${q.quantity}`}{" "}
                              {q.dimensions && `| المقاسات: ${q.dimensions}`}
                            </p>
                          )}
                        </td>
                        <td className="py-4 pl-4 text-xs text-slate-600">
                          {q.attachment ? (
                            <span className="inline-flex items-center gap-1">
                              <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                              {q.attachment.originalName}
                            </span>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="py-4 pl-4 text-xs text-slate-500">
                          {new Date(q.createdAt).toLocaleString("ar-SA")}
                        </td>
                        <td className="py-4">
                          <span className="inline-block rounded-full bg-[#f7ede2] px-2.5 py-1 text-xs font-semibold text-[#c26d1f]">
                            {q.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
