"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import type { PortfolioItem } from "@/data/portfolio";

const highlights: Record<string, string[]> = {
  "lofty-line-box": ["بوكس مطبوع بالهوية", "مقبض وشريطة", "ورقة استكرات متناسقة"],
  "kraft-restaurant-box": ["علب كرافت للوجبات", "طباعة شعار المطعم", "تجهيز علب للطلبات"],
  "bubble-cafe-illuminated-sign": ["لوحة مضيئة", "حروف بارزة", "تركيب على واجهة المقهى"],
  "katkoot-alwadi-booth": ["خلفية بوب أب مطبوعة", "تجهيز العرض للفعالية", "تنفيذ وتركيب الخلفية"],
  "saleh-cars-card": ["تصميم كروت الأعمال", "طباعة بألوان متناسقة", "تشطيب بزوايا دائرية"],
  "embroidered-cap": ["كاب دعائي", "تطريز الشعار التجاري", "تنفيذ الهوية على الهدايا"],
};

export function FeaturedPortfolio({ items }: { items: PortfolioItem[] }) {
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);
  function close() { dialog.current?.close(); }
  return <>
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => <div key={item.id} data-reveal style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as React.CSSProperties}>
        <button type="button" onClick={(event) => { trigger.current = event.currentTarget; setSelected(item); }} aria-label={`عرض تفاصيل ${item.title}`} className="block h-full w-full rounded-2xl text-start transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c26d1f]">
          <ProductCard category={item.categoryLabel} title={item.title} description={item.description} image={item.image} alt={item.alt} />
        </button>
      </div>)}
    </div>
    <dialog ref={dialog} className="project-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl bg-white p-0 text-start shadow-2xl" aria-labelledby="project-title" onClose={() => { setSelected(null); trigger.current?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      {selected && <div className="relative grid md:grid-cols-2">
        <button type="button" onClick={close} aria-label="إغلاق تفاصيل المشروع" className="absolute left-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0b1f3a] text-white hover:bg-[#c26d1f]"><X className="h-5 w-5" /></button>
        <div className="relative min-h-64 bg-[#f1f3f5] md:min-h-[400px]"><Image src={selected.image} alt={selected.alt} fill sizes="(max-width: 768px) 100vw, 448px" className="object-cover" /></div>
        <div className="p-7 sm:p-9"><span className="text-sm font-bold text-[#c26d1f]">{selected.categoryLabel}</span><h2 id="project-title" className="mt-2 text-2xl font-bold text-[#0b1f3a]">{selected.title}</h2><p className="mt-4 leading-relaxed text-slate-600">{selected.description}</p><h3 className="mt-7 font-bold text-[#0b1f3a]">أبرز الأعمال المنفذة</h3><ul className="mt-3 space-y-2 text-sm text-slate-600">{(highlights[selected.id] ?? [selected.description]).map((highlight) => <li key={highlight} className="flex gap-2"><span className="text-[#c26d1f]" aria-hidden="true">•</span>{highlight}</li>)}</ul></div>
      </div>}
    </dialog>
  </>;
}
