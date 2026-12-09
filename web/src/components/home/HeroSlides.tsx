"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/api/hero";

export default function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-white/10 shadow-xl shadow-primary-dark/20 lg:block" aria-roledescription="carousel" aria-label="VITBAA highlights">
      {slides.map((slide, index) => (
        <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${index === active ? "opacity-100" : "opacity-0"}`}>
          <Image src={slide.imageUrl} alt="VITBAA community highlight" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" priority={index === 0} />
        </div>
      ))}
    </div>
  );
}
