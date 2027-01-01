import type { ReactNode } from "react";

const eye = <path d="M2 13s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" />;

/* Line icons drawn for this site. They take the text colour of their parent. */
const icons = {
  smile: (
    <>
      {eye}
      <circle cx="12" cy="13" r="3" />
      <path d="M12 2v2M6.5 3.5l1 1.8M17.5 3.5l-1 1.8" />
    </>
  ),
  blended: (
    <>
      <circle cx="8.5" cy="12" r="6" />
      <circle cx="15.5" cy="12" r="6" />
      <path d="M12 10v4" />
    </>
  ),
  lasik: (
    <>
      <path d="M2 15s3.6-5.5 10-5.5S22 15 22 15s-3.6 5.5-10 5.5S2 15 2 15z" />
      <circle cx="12" cy="15" r="2.5" />
      <path d="M9 2h6l-1.5 3h-3zM12 5v7" />
    </>
  ),
  prk: (
    <>
      <path d="M3 20a9 9 0 0 1 18 0M7 20a5 5 0 0 1 10 0" />
      <path d="M12 2v6M7.5 3.5 9 8M16.5 3.5 15 8" />
    </>
  ),
  cataract: (
    <>
      {eye}
      <circle cx="12" cy="13" r="3.5" />
      <path d="m10 14 3-3M11.3 15.3l3-3M14.5 8.5 20 3" />
    </>
  ),
  icl: (
    <>
      <rect x="5" y="7" width="14" height="10" rx="3" />
      <circle cx="12" cy="12" r="3" />
      <path d="M5.8 7.8 3 5M18.2 7.8 21 5M5.8 16.2 3 19M18.2 16.2 21 19" />
    </>
  ),
  exchange: (
    <>
      <path d="M12 6.5c-3.3 3.2-3.3 7.8 0 11 3.3-3.2 3.3-7.8 0-11z" />
      <path d="M4 14.5A8.5 8.5 0 0 1 16.5 5M20 9.5A8.5 8.5 0 0 1 7.5 19M13.8 3.2 16.7 5l-1.8 2.9M10.2 20.8 7.3 19l1.8-2.9" />
    </>
  ),
  lens: (
    <>
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="3.3" />
      <circle cx="12" cy="12" r=".8" />
      <path d="M6.6 9.4C5.5 6 8 3 12.5 2.5M17.4 14.6c1.1 3.4-1.4 6.4-5.9 6.9" />
    </>
  ),
  cxl: (
    <>
      <path d="M2.5 17C4 9.5 7.5 6 12 6s8 3.5 9.5 11z" />
      <path d="m7 17 6.5-10.7M12 17l5-8.5M17 17l-6.5-10.7M12 17 7 8.5" />
    </>
  ),
  yag: (
    <>
      <path d="M2 12h9" />
      <path d="M15.5 4c-3.3 4.5-3.3 11.5 0 16 5-4 5-12 0-16z" />
      <path d="m8 9 3 3-3 3" />
    </>
  ),
  diabetic: (
    <>
      <path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5z" />
      <path d="M7.8 15S9.3 12.5 12 12.5s4.2 2.5 4.2 2.5-1.5 2.5-4.2 2.5S7.8 15 7.8 15z" />
      <path d="M12 15h.01" />
    </>
  ),
  retina: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="8" cy="12" r="1.5" />
      <path d="M8.5 10.5C10 7 13 6 16 6.5M8.5 13.5c1.5 3.5 4.5 4.5 7.5 4M12 7.5l1.5 2.5M12 16.5l1.5-2.5" />
    </>
  ),
  squint: (
    <>
      <path d="M1.5 13S3 9.5 6.2 9.5 11 13 11 13s-1.5 3.5-4.8 3.5S1.5 13 1.5 13zM13 13s1.5-3.5 4.8-3.5S22.5 13 22.5 13s-1.5 3.5-4.7 3.5S13 13 13 13z" />
      <circle cx="6.2" cy="13" r="1" />
      <circle cx="16" cy="13" r="1" />
      <path d="M2.5 6.5C4.5 5 8 5 10 6.5M14 6.5c2-1.5 5.5-1.5 7.5 0" />
    </>
  ),
  keratoprosthesis: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 6h.01M12 18h.01M6 12h.01M18 12h.01M7.8 7.8h.01M16.2 16.2h.01M7.8 16.2h.01M16.2 7.8h.01" />
    </>
  ),
  glaucoma: (
    <>
      <path d="M4.5 18.5a9.5 9.5 0 1 1 15 0" />
      <path d="M12 13.5 16 9M12 3v2.5M2.8 12.5h2.5M18.7 12.5h2.5" />
      <circle cx="12" cy="13.5" r="1.3" />
      <path d="M8.5 19h7" />
    </>
  ),
  injection: (
    <>
      <path d="m17 3 4 4M19 5l-3 3M13 5l6 6M14.5 6.5 7 14v3h3l7.5-7.5M7 17l-4.5 4.5M11.5 9.5l1.5 1.5" />
    </>
  ),
  pascal: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" strokeWidth="2" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type TreatmentIconName = keyof typeof icons;

export default function TreatmentIcon({ name }: { name: TreatmentIconName }) {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
