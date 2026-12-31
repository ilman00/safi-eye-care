"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { eyeParts, type PartId } from "./eyeParts";
import type { EyeSceneApi } from "./eyeScene";

const FIRST_PART: PartId = "lens";
/* Parts that can only be seen while the eye is open */
const INSIDE: PartId[] = ["lens", "vitreous", "retina"];

export default function EyeExplorer() {
  const box = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const scene = useRef<EyeSceneApi | null>(null);
  const [status, setStatus] = useState<"waiting" | "ready" | "failed">("waiting");
  const [partId, setPartId] = useState<PartId>(FIRST_PART);
  const [open, setOpen] = useState(true);
  const part = eyeParts.find((p) => p.id === partId) ?? eyeParts[0];

  /* The 3D code is downloaded only when the visitor is close to this section. */
  useEffect(() => {
    const container = box.current;
    const pin = label.current;
    if (!container || !pin) return;
    let cancelled = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("./eyeScene")
          .then(({ createEyeScene }) => {
            if (cancelled) return;
            scene.current = createEyeScene({
              container,
              label: pin,
              initialPart: FIRST_PART,
              onPick: setPartId,
            });
            setStatus("ready");
          })
          .catch(() => {
            if (!cancelled) setStatus("failed"); // no WebGL or no connection: the still image stays
          });
      },
      { rootMargin: "400px" },
    );
    near.observe(container);
    return () => {
      cancelled = true;
      near.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  function toggleOpen(next: boolean) {
    setOpen(next);
    scene.current?.setOpen(next);
  }

  function choose(id: PartId) {
    setPartId(id);
    if (!open && INSIDE.includes(id)) toggleOpen(true);
    scene.current?.select(id);
  }

  const control =
    "min-h-11 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <section aria-labelledby="eye-explorer-title" className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          id="eye-explorer-title"
          className="mb-4 text-4xl font-bold uppercase leading-[1.1] text-accent lg:text-[56px]"
        >
          Explore the eye
        </h2>
        <p className="mb-8 max-w-2xl text-lg leading-[29px] text-slate-600 md:text-xl">
          Turn the eye, choose a part, and see which treatments are related to it.
        </p>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <div className="relative h-[380px] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 to-accent/10 sm:h-[480px] lg:h-[600px]">
            {status !== "ready" && (
              <Image
                src="/eye/eye-still.webp"
                alt="Model of the human eye, cut open to show the lens and retina"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-contain"
              />
            )}
            <div
              ref={box}
              tabIndex={status === "ready" ? 0 : -1}
              role="group"
              aria-label="3D model of the eye. Use the arrow keys to turn it."
              className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
            />
            <div ref={label} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity">
              <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-white bg-primary shadow" />
              <span className="absolute bottom-3 left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-sm font-semibold text-white shadow-md">
                {part.name}
              </span>
            </div>
            {status === "ready" && (
              <>
                <p className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-sm text-slate-600">
                  Drag to turn, tap a part
                </p>
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <button type="button" onClick={() => toggleOpen(!open)} className={control}>
                    {open ? "Close eye" : "Open eye"}
                  </button>
                  <button type="button" onClick={() => scene.current?.reset()} className={control}>
                    Reset view
                  </button>
                </div>
              </>
            )}
          </div>

          <div>
            <div role="group" aria-label="Parts of the eye" className="flex flex-wrap gap-2">
              {eyeParts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={p.id === partId}
                  onClick={() => choose(p.id)}
                  className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    p.id === partId
                      ? "border-primary bg-primary text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="mt-8 lg:min-h-80">
              <h3 className="text-3xl font-bold text-slate-900">{part.name}</h3>
              <p className="mt-3 text-lg leading-[29px] text-slate-600">{part.text}</p>
              <p className="mt-6 text-sm font-semibold text-slate-900">{part.linksTitle}</p>
              <ul className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
                {part.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-12 items-center justify-between font-semibold text-primary transition-colors hover:text-primary-dark"
                    >
                      {link.label}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
