import Image from "next/image";
import { companyProfile } from "@/data/company";

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full border ${
          inverted
            ? "border-white/25 bg-white"
            : "border-[#0b1f3a]/15 bg-white shadow-sm"
        }`}
      >
        <Image
          src="/images/brand/logo.jpeg"
          alt={`شعار ${companyProfile.name}`}
          fill
          sizes="44px"
          className="object-cover"
          priority
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-base font-bold tracking-tight ${
            inverted ? "text-white" : "text-[#0b1f3a]"
          }`}
        >
          {companyProfile.name}
        </span>
        <span
          className={`text-xs font-medium ${
            inverted ? "text-slate-300" : "text-slate-500"
          }`}
        >
          طباعة · تصميم · تنفيذ
        </span>
      </span>
    </span>
  );
}
