"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const HERO_SLIDES = [
  {
    src: "/images/packaging/moonlight-abaya-pack.jpeg",
    alt: "نماذج أعمال التغليف والمطبوعات الفاخرة",
  },
  {
    src: "/images/packaging/lofty-line-box.jpeg",
    alt: "بوكس تغليف وهدايا مصمم ومطبوع باحترافية",
  },
  {
    src: "/images/signage/bubble-cafe-illuminated-sign.jpeg",
    alt: "تنفيذ وتركيب اللوحات الإعلانية المضيئة",
  },
  {
    src: "/images/exhibitions/kia-event-wall.jpeg",
    alt: "تجهيز المعارض والفعاليات والجداريات الإعلانية",
  },
  {
    src: "/images/commercial/saleh-cars-card.jpeg",
    alt: "المطبوعات التجارية والكروت الشخصية للشركات",
  },
] as const;

export function HeroImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!isActive}
          />
        );
      })}
    </div>
  );
}
