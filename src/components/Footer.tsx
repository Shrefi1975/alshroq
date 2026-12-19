import { MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { navLinks } from "@/data/navigation";
import { companyProfile } from "@/data/company";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#0b1f3a]/10 bg-[#0b1f3a] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <BrandLogo inverted />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {companyProfile.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {companyProfile.activity}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white">روابط سريعة</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h3 className="text-sm font-bold text-white">مجالات الخدمات</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyProfile.serviceCategories.map((cat) => (
                <li key={cat.id} className="text-slate-300">
                  {cat.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold text-white">بيانات التواصل</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>{companyProfile.headquarters}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>{companyProfile.serviceScope}</span>
              </li>
              <li>
                <a
                  href={`tel:${companyProfile.phone}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-amber-400"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span dir="ltr">{companyProfile.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyProfile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-green-400"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-green-400"
                    aria-hidden="true"
                  />
                  <span>واتساب مباشر</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {companyProfile.name}. جميع الحقوق محفوظة.
          </p>
          <p>{companyProfile.headquarters}</p>
        </div>
      </div>
    </footer>
  );
}
