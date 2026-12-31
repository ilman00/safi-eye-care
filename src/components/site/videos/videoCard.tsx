"use client";

import Image from "next/image";
import { useState } from "react";

/* id is null for a sample card, which shows a drawing and cannot be played. */
type Props = { id: string | null; title: string; treatment?: string };

/* Shows only a picture at first. The YouTube player loads when the visitor presses play,
   so the page stays fast. */
export default function VideoCard({ id, title, treatment }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <article>
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-slate-900 shadow-xl shadow-slate-200/50">
        {id === null ? (
          <SamplePicture />
        ) : playing ? (
          <iframe
            ref={(frame) => frame?.focus()}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer rounded-2xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {/* unoptimized: the picture comes straight from YouTube, so next.config.ts needs no change */}
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              unoptimized
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <PlayIcon />
          </button>
        )}
      </div>
      <h3 className="mt-4 text-sm font-bold leading-snug text-slate-900 md:text-base">{title}</h3>
      {treatment && <p className="mt-1 text-xs font-medium text-slate-600 md:text-sm">{treatment}</p>}
    </article>
  );
}

function PlayIcon() {
  return (
    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-colors group-hover:bg-primary-dark md:h-16 md:w-16">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5.5v13a.5.5 0 0 0 .77.42l10-6.5a.5.5 0 0 0 0-.84l-10-6.5A.5.5 0 0 0 8 5.5Z" />
      </svg>
    </span>
  );
}

function SamplePicture() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-slate-200 to-slate-400">
      <svg viewBox="0 0 90 160" fill="currentColor" aria-hidden="true" className="absolute inset-0 h-full w-full text-accent/25">
        <circle cx="45" cy="62" r="19" />
        <path d="M5 160v-28c0-22 17-38 40-38s40 16 40 38v28Z" />
      </svg>
      <PlayIcon />
      <span className="absolute left-3 top-3 rounded-md border border-dashed border-amber-500 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-900">Sample video</span>
    </div>
  );
}
