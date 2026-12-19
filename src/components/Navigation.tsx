"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { QuoteButton, WhatsAppButton } from "@/components/ContactButtons";
import { navLinks } from "@/data/navigation";

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        aria-label="التنقل الرئيسي"
        className="hidden items-center gap-6 lg:flex"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-slate-700 transition-colors hover:text-[#c26d1f]"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile Menu Toggle */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e5e9] bg-white text-[#0b1f3a] transition-colors hover:bg-slate-50 lg:hidden"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Mobile Drawer */}
      {open && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-[#e2e5e9] bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav
            aria-label="تنقل الجوال"
            className="flex flex-col divide-y divide-slate-100"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-[#0b1f3a] transition-colors hover:text-[#c26d1f]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <QuoteButton className="w-full" />
            <WhatsAppButton className="w-full" variant="light" />
          </div>
        </div>
      )}
    </>
  );
}
