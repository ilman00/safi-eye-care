"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/* Shows 1 card on phones, 2 on tablets, 3 on desktops. Change slide by swipe, dots or arrows.
   It also moves by itself until the visitor uses it. */
export default function TechnologyCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [used, setUsed] = useState(false);
  const cards = Children.toArray(children);

  /* Width of one card, and the last position the track can scroll to. */
  const measure = () => {
    const el = track.current!;
    const step = el.children[0].getBoundingClientRect().width;
    return { el, step, last: Math.round((el.scrollWidth - el.clientWidth) / step) };
  };

  const goTo = (index: number) => {
    const { el, step, last } = measure();
    const target = index > last ? 0 : index < 0 ? last : index;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * step, behavior: still ? "instant" : "smooth" });
  };

  useEffect(() => {
    if (hovered || used) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const { el, step, last } = measure();
      const box = el.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const next = Math.round(el.scrollLeft / step) + 1;
      el.scrollTo({ left: next > last ? 0 : next * step, behavior: "smooth" });
    }, 5000);
    return () => clearInterval(timer);
  }, [hovered, used]);

  const choose = (index: number) => {
    setUsed(true);
    goTo(index);
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Our technology"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setUsed(true)}
      onTouchStart={() => setUsed(true)}
    >
      <ul
        ref={track}
        onScroll={() => {
          const { el, step } = measure();
          setCurrent(Math.round(el.scrollLeft / step));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto pb-10 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card, i) => (
          <li key={i} className="w-full shrink-0 snap-start px-2 md:w-1/2 md:px-3 lg:w-1/3">
            {card}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-3">
        <Arrow label="Previous technology" d="m15 18-6-6 6-6" onClick={() => choose(current - 1)} />
        <div className="flex">
          {cards.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to technology ${i + 1}`}
              aria-current={i === current}
              onClick={() => choose(i)}
              /* With 2 or 3 cards in view, the last 1 or 2 dots have nowhere to go. */
              className={`group rounded-full px-2 py-3 focus-visible:outline-2 focus-visible:outline-primary md:px-3 ${i > cards.length - 2 ? "md:hidden" : i > cards.length - 3 ? "lg:hidden" : ""}`}
            >
              <span className={`block h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-primary" : "w-2.5 bg-slate-300 group-hover:bg-slate-400"}`} />
            </button>
          ))}
        </div>
        <Arrow label="Next technology" d="m9 18 6-6-6-6" onClick={() => choose(current + 1)} />
      </div>
    </div>
  );
}

function Arrow({ label, d, onClick }: { label: string; d: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="hidden h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:flex"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  );
}
