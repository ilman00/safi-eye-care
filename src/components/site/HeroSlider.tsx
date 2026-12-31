"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

const arrow =
  "flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg transition-colors hover:bg-white";

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 5000);
    return () => clearTimeout(timer);
  }, [current, paused, slides.length]);

  const move = (step: number) => setCurrent((current + step + slides.length) % slides.length);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Clinic photos"
      className="relative h-[350px] w-full overflow-hidden rounded-2xl bg-slate-100 md:h-[500px] lg:h-[580px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== current}
          className={`absolute inset-0 transition-all duration-700 ${i === current ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            loading={i === 0 ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={arrow}>
            <Chevron d="m15 18-6-6 6-6" />
          </button>
          <div className="flex">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === current}
                onClick={() => setCurrent(i)}
                className="p-3"
              >
                <span className={`block h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-primary" : "w-1.5 bg-slate-400"}`} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className={arrow}>
            <Chevron d="m9 18 6-6-6-6" />
          </button>
        </div>
      )}
    </div>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
