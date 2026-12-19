import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface ProductCardProps {
  category: string;
  title: string;
  description: string;
  image?: string;
  alt?: string;
  aspectClass?: string;
}

export function ProductCard({
  category,
  title,
  description,
  image,
  alt,
  aspectClass = "aspect-[4/3]",
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e5e9] bg-white transition-colors hover:border-[#0b1f3a]/25">
      <div
        className={`relative ${aspectClass} overflow-hidden border-b border-[#e2e5e9] bg-[#f1f3f5]`}
      >
        {image ? (
          <Image
            src={image}
            alt={alt ?? title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="media-placeholder flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0b1f3a]/10 bg-white/90 text-[#0b1f3a]/60">
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-slate-500">
              مساحة مخصصة لصورة العمل الفعلية
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold text-[#c26d1f]">{category}</span>
        <h3 className="mt-1.5 text-base font-bold text-[#0b1f3a]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </article>
  );
}
