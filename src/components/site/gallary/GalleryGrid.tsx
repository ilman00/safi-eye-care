"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { GalleryPhoto } from "./galleryData";

const roundButton =
  "flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/* The category buttons, the photos, and the large view that opens when a photo is clicked. */
export default function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [category, setCategory] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const categories = [...new Set(photos.map((photo) => photo.category))];
  const shown = category ? photos.filter((photo) => photo.category === category) : photos;
  const isOpen = openIndex !== null;
  const current = isOpen ? shown[openIndex] : null;

  /* The cleanup also runs when the visitor leaves the page with a photo open, so the next page is not blocked. */
  useEffect(() => {
    const dialog = viewer.current;
    if (!isOpen || !dialog) return;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden"; // the page behind must not scroll
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setOpenIndex(null);

  /* After the last photo comes the first one again. */
  function move(step: 1 | -1) {
    setOpenIndex((index) => (index === null ? null : (index + step + shown.length) % shown.length));
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  }

  /* Swipe left or right on phones. Two fingers means zoom, not swipe. */
  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    if (!touchStart.current) return;
    const x = event.changedTouches[0].clientX - touchStart.current.x;
    const y = event.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
  }

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter photos by category" className="flex flex-wrap justify-center gap-2.5">
          {[null, ...categories].map((item) => (
            <button
              key={item ?? "all"}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                category === item ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary"
              }`}
            >
              {item ?? "All Photos"}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 lg:gap-8">
        {shown.map((photo, i) => (
          <li key={photo.src}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(i)}
              className="group block w-full cursor-pointer overflow-hidden rounded-3xl border border-slate-100 bg-white text-left shadow-lg shadow-slate-200/60 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-slate-200">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 395px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
                  className="object-cover object-[50%_25%] transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                {photo.sample && (
                  <span className="absolute left-3 top-3 rounded-md border border-dashed border-amber-500 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-900">Sample photo</span>
                )}
              </span>
              <span className="flex items-center justify-between gap-4 p-5">
                <span className="min-w-0">
                  <span className="block font-bold text-slate-900 transition-colors [overflow-wrap:anywhere] group-hover:text-primary">{photo.caption}</span>
                  <span className="mt-1 block text-sm text-slate-600">{photo.category}</span>
                </span>
                <Line d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" size={18} className="shrink-0 text-primary" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={viewer}
        aria-label="Photo viewer"
        onClose={close}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#0d1030] p-0 text-white"
      >
        {current && isOpen && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
              <p className="text-sm font-semibold text-white/80">
                {openIndex + 1} of {shown.length}
              </p>
              <button type="button" aria-label="Close photo" onClick={close} className={roundButton}>
                <Line d="M6 6l12 12M18 6 6 18" size={22} />
              </button>
            </div>

            {/* A click here, on the photo or beside it, closes the viewer. */}
            <div className="relative mx-4 min-h-0 flex-1 md:mx-24" onClick={close}>
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>

            <div className="flex items-center justify-between gap-4 p-4 md:px-24 md:py-6">
              {shown.length > 1 && (
                <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={roundButton}>
                  <Line d="m15 6-6 6 6 6" size={24} />
                </button>
              )}
              <div aria-live="polite" className="min-w-0 flex-1 text-center">
                <p className="font-bold [overflow-wrap:anywhere] md:text-lg">{current.caption}</p>
                <p className="mt-1 text-sm text-white/80">
                  {current.category}
                  {current.sample && " · Sample photo"}
                </p>
              </div>
              {shown.length > 1 && (
                <button type="button" aria-label="Next photo" onClick={() => move(1)} className={roundButton}>
                  <Line d="m9 6 6 6-6 6" size={24} />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

/* Decorative: always put text or a label next to an icon. */
function Line({ d, size, className }: { d: string; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}
