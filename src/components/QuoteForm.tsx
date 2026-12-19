"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Upload,
} from "lucide-react";
import { companyProfile } from "@/data/company";
import { ALLOWED_EXTENSIONS, MAX_FILE_SIZE_BYTES } from "@/lib/quote-schema";

interface QuoteFormProps {
  defaultService?: string;
}

interface SubmitSuccess {
  referenceNumber: string;
  createdAt: string;
}

export function QuoteForm({ defaultService = "" }: QuoteFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(defaultService);
  const [quantity, setQuantity] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [city, setCity] = useState("");
  const [contactMethod, setContactMethod] = useState<"whatsapp" | "phone">(
    "whatsapp"
  );
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [file, setFile] = useState<File | null>(null);
  const [invalidFile, setInvalidFile] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmitSuccess | null>(null);

  function buildWhatsAppUrl(referenceNumber?: string) {
    const lines = [
      "مرحباً مطابع الشروق العالمية، أرغب في طلب عرض سعر:",
      referenceNumber && `رقم الطلب المرجعي: ${referenceNumber}`,
      name && `الاسم: ${name}`,
      phone && `الهاتف: ${phone}`,
      company && `الشركة: ${company}`,
      service && `نوع الخدمة: ${service}`,
      quantity && `الكمية: ${quantity}`,
      dimensions && `المقاسات: ${dimensions}`,
      city && `المدينة: ${city}`,
      `طريقة التواصل المفضلة: ${
        contactMethod === "whatsapp" ? "واتساب" : "اتصال هاتفي"
      }`,
      details && `تفاصيل الطلب: ${details}`,
      file && `ملف مرجعي: ${file.name}`,
    ].filter(Boolean);

    return `${companyProfile.whatsappUrl}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }

  function handleFileChange(selected: File | null) {
    setError(null);
    setInvalidFile(false);
    if (!selected) {
      setFile(null);
      return;
    }
    if (selected.size > MAX_FILE_SIZE_BYTES) {
      setInvalidFile(true);
      setError("حجم الملف يتجاوز الحد الأقصى المسموح به (10 ميجابايت).");
      setFile(null);
      return;
    }
    const extension = `.${selected.name.split(".").pop()?.toLowerCase()}`;
    if (!ALLOWED_EXTENSIONS.some((allowed) => allowed === extension)) {
      setInvalidFile(true);
      setFile(null);
      setError("نوع الملف غير مدعوم. الصيغ المقبولة: PDF, AI, PSD, PNG, JPG, ZIP.");
      return;
    }
    setFile(selected);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (invalidFile) {
      setError("يرجى اختيار ملف صالح أو إزالة الملف قبل الإرسال.");
      return;
    }
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("company", company);
      formData.append("service", service);
      formData.append("quantity", quantity);
      formData.append("dimensions", dimensions);
      formData.append("city", city);
      formData.append("contactMethod", contactMethod);
      formData.append("description", details);
      formData.append("website", website);
      if (file) {
        formData.append("file", file);
      }

      const res = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        setError(
          data?.error ??
            "تعذر حفظ الطلب. يرجى التأكد من البيانات والمحاولة مرة أخرى."
        );
        return;
      }

      setSuccess({
        referenceNumber: data.referenceNumber,
        createdAt: data.createdAt,
      });
    } catch {
      setError(
        "حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-green-200 bg-white p-8 text-center shadow-sm sm:p-10"
      >
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl font-bold text-[#0b1f3a]">
          تم استلام وحفظ طلبك بنجاح
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          تم تسجيل طلب عرض السعر في النظام بتاريخ{" "}
          {new Date(success.createdAt).toLocaleString("ar-SA")}.
        </p>

        <div className="mx-auto mt-5 max-w-xs rounded-2xl border border-[#e2e5e9] bg-[#faf9f6] px-5 py-4">
          <p className="text-xs font-medium text-slate-500">رقم الطلب المرجعي</p>
          <p
            dir="ltr"
            className="mt-1 font-mono text-lg font-bold text-[#0b1f3a]"
          >
            {success.referenceNumber}
          </p>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(success.referenceNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803d]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>متابعة الطلب عبر واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setName("");
              setPhone("");
              setCompany("");
              setQuantity("");
              setDimensions("");
              setCity("");
              setDetails("");
              setFile(null);
            }}
            className="inline-flex items-center justify-center rounded-xl border border-[#e2e5e9] bg-white px-6 py-3 text-sm font-semibold text-[#0b1f3a] hover:bg-slate-50"
          >
            إرسال طلب جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#e2e5e9] bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            الاسم الكامل <span className="text-[#c26d1f]">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="أدخل اسمك"
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            رقم الهاتف <span className="text-[#c26d1f]">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+9665XXXXXXXX"
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-right text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-company"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            اسم الشركة / المؤسسة (اختياري)
          </label>
          <input
            id="quote-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="اسم الشركة أو النشاط"
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-service"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            نوع الخدمة <span className="text-[#c26d1f]">*</span>
          </label>
          <select
            id="quote-service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          >
            <option value="">اختر نوع الخدمة</option>
            {companyProfile.serviceCategories.map((cat) => (
              <option key={cat.id} value={cat.title}>
                {cat.title}
              </option>
            ))}
            <option value="التصميم والتنفيذ والتوريد والتركيب">
              التصميم والتنفيذ والتوريد والتركيب
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-quantity"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            الكمية التقريبية
          </label>
          <input
            id="quote-quantity"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="مثال: 1000 علبة / 5 لوحات"
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-dimensions"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            المقاسات المطلوبة
          </label>
          <input
            id="quote-dimensions"
            type="text"
            value={dimensions}
            onChange={(e) => setDimensions(e.target.value)}
            placeholder="مثال: 20×30 سم"
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-city"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            المدينة / الدولة <span className="text-[#c26d1f]">*</span>
          </label>
          <input
            id="quote-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="مثال: الرياض / جدة / الدمام / الخليج"
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-method"
            className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
          >
            طريقة التواصل المفضلة
          </label>
          <select
            id="quote-method"
            value={contactMethod}
            onChange={(e) =>
              setContactMethod(e.target.value as "whatsapp" | "phone")
            }
            className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
          >
            <option value="whatsapp">واتساب</option>
            <option value="phone">اتصال هاتفي</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="quote-details"
          className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
        >
          وصف الطلب والملاحظات <span className="text-[#c26d1f]">*</span>
        </label>
        <textarea
          id="quote-details"
          required
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="اكتب تفاصيل المنتج أو المشروع، الخامات المفضلة، أو موعد التسليم المطلوب..."
          className="w-full rounded-xl border border-[#e2e5e9] bg-[#faf9f6] px-4 py-3 text-sm text-[#0f172a] focus:border-[#c26d1f] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="quote-file"
          className="mb-1.5 block text-sm font-semibold text-[#0b1f3a]"
        >
          إرفاق صورة أو ملف مرجعي (اختياري، حد أقصى 10 ميجابايت)
        </label>
        <label
          htmlFor="quote-file"
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#0b1f3a]/25 bg-[#faf9f6] px-4 py-6 text-center transition-colors hover:border-[#c26d1f]"
        >
          <Upload className="h-6 w-6 text-[#c26d1f]" aria-hidden="true" />
          <span className="mt-2 text-sm font-medium text-[#0b1f3a]">
            {file ? file.name : "اضغط لاختيار ملف التصميم أو صورة مرجعية"}
          </span>
          <span className="mt-1 text-xs text-slate-500">
            الصيغ المقبولة: PDF, AI, PSD, PNG, JPG, ZIP
          </span>
          <input
            id="quote-file"
            type="file"
            accept=".pdf,.ai,.psd,.png,.jpg,.jpeg,.zip"
            className="sr-only"
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0b1f3a] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#132d52] disabled:opacity-60"
        >
          {submitting && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          <span>{submitting ? "جارٍ إرسال الطلب..." : "إرسال طلب عرض السعر"}</span>
        </button>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803d]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>مراسلة مباشرة عبر واتساب</span>
        </a>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        ملاحظة: فتح واتساب يبدأ محادثة مباشرة ولا يُعد تسجيلاً آلياً للطلب في
        النظام.
      </p>
    </form>
  );
}
