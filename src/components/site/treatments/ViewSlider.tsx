"use client";

import { useState } from "react";
import TreatmentArt from "./TreatmentArt";

/* Two copies of the same drawing: a blurred one below and a sharp one on top. The handle moves the edge between them. */
export default function ViewSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-3xl bg-slate-200 shadow-xl shadow-slate-300/50 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary">
      <div className="absolute inset-0 scale-105 blur-[7px]">
        <TreatmentArt name="view" />
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <TreatmentArt name="view" />
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">Short-sighted</span>
      <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">In focus</span>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Compare the blurred view with the view in focus"
        aria-valuetext={`${100 - position}% of the picture is in focus`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
