import type { ReactNode } from "react";

/* Shown on a card until the machine has a real photo. */
const icons = {
  laser: (
    <>
      <path d="M10 58h44M16 58V14h26a6 6 0 0 1 6 6v6H28v32" />
      <path d="M34 26h10l-2 8h-6zM39 34v10" />
      <path d="M29 48s4-4 10-4 10 4 10 4-4 4-10 4-10-4-10-4z" />
    </>
  ),
  surgery: (
    <>
      <rect x="16" y="8" width="32" height="22" rx="3" />
      <path d="M20 30h24v20H20zM16 58l4-8M48 58l-4-8M22 16h8M22 22h14" />
      <circle cx="27" cy="38" r="2.5" />
      <circle cx="37" cy="38" r="2.5" />
      <path d="M44 42c10 0 4-20 12-24l2 6" />
    </>
  ),
  cxl: (
    <>
      <path d="M14 58h20M24 58V12h18" />
      <path d="M36 12h14l-3 10h-8zM39 26l-3 14M43 26v14M47 26l3 14" />
      <path d="M30 52c2-7 7-9 13-9s11 2 13 9" />
    </>
  ),
  biometry: (
    <>
      <path d="M8 56h48M14 56V46h34v10M24 46V34M10 14h28v20H10z" />
      <circle cx="24" cy="24" r="6" />
      <path d="M38 24h8M52 10v36M46 14h6M46 36h6" />
    </>
  ),
  oct: (
    <>
      <rect x="8" y="10" width="48" height="34" rx="3" />
      <path d="M14 26c8 0 12 6 18 6s10-6 18-6M14 31c8 0 12 5 18 5s10-5 18-5M14 20c8 0 12 7 18 7s10-7 18-7M32 44v10M20 56h24" />
    </>
  ),
  yag: (
    <>
      <path d="M8 56h48M16 56V42h28v14M24 42V28M12 16h22v12H12zM34 22h6" strokeLinejoin="round" />
      <path d="M44 22h2M49 22h2M58 12c-5 6-5 14 0 20" />
    </>
  ),
  pascal: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M22 22h.01M32 22h.01M42 22h.01M22 32h.01M32 32h.01M42 32h.01M22 42h.01M32 42h.01M42 42h.01" strokeWidth="4" />
    </>
  ),
  cornea: (
    <>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="14" />
      <circle cx="33" cy="35" r="6" />
      <path d="M32 4v8M32 52v8M4 32h8M52 32h8" />
    </>
  ),
  field: (
    <>
      <path d="M42 8a24 24 0 1 0 0 44zM42 52v6M24 58h26" />
      <path d="M24 22h.01M32 18h.01M22 32h.01M32 30h.01M26 42h.01M35 40h.01" strokeWidth="3.5" />
      <path d="M50 24v14M46 24h4M46 38h4" />
    </>
  ),
  ultrasound: (
    <>
      <rect x="8" y="10" width="32" height="26" rx="3" />
      <path d="M24 36v12M14 48h20M14 28c3-12 17-12 20 0M18 28c2-7 10-7 12 0" />
      <path d="M46 20h8v14l-4 6-4-6zM50 20v-4c0-6-6-6-10-6M44 46c4 3 8 3 12 0M46 52c3 2 5 2 8 0" />
    </>
  ),
  phoropter: (
    <>
      <path d="M32 4v12M14 16h36M20 16v4M44 16v4" />
      <circle cx="19" cy="34" r="14" />
      <circle cx="45" cy="34" r="14" />
      <circle cx="19" cy="34" r="5" />
      <circle cx="45" cy="34" r="5" />
      <path d="M32 48v10" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type TechnologyIconName = keyof typeof icons;

export default function TechnologyIcon({ name }: { name: TechnologyIconName }) {
  return (
    <svg width="112" height="112" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
