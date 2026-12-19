"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Expand, X } from "lucide-react";
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategoryId,
  type PortfolioItem,
} from "@/data/portfolio";

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategoryId>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      <ScrollReveal />
      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="تصنيفات معرض الأعمال"
        className="flex flex-wrap gap-2.5"
      >
        {portfolioCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-[#0b1f3a] text-white"
                  : "border border-[#e2e5e9] bg-white text-slate-700 hover:border-[#0b1f3a]/30 hover:text-[#0b1f3a]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Items Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <article
            key={item.id}
            data-reveal
            style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as React.CSSProperties}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e5e9] bg-white transition-colors hover:border-[#0b1f3a]/30"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(item)}
              aria-label={`تكبير صورة: ${item.title}`}
              className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e2e5e9] bg-[#f1f3f5] text-right focus:outline-none focus:ring-2 focus:ring-[#c26d1f]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1f3a]/80 text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs font-semibold text-[#c26d1f]">
                {item.categoryLabel}
              </span>
              <h2 className="mt-1.5 text-base font-bold text-[#0b1f3a]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1f3a]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="إغلاق المعاينة"
              className="absolute left-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0b1f3a]/85 text-white transition-colors hover:bg-[#0b1f3a]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-[#0b1f3a]/5">
              <Image
                src={selectedItem.image}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="border-t border-[#e2e5e9] p-5">
              <span className="text-xs font-semibold text-[#c26d1f]">
                {selectedItem.categoryLabel}
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#0b1f3a]">
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
