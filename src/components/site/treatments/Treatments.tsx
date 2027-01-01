import Link from "next/link";
import TreatmentIcon from "./TreatmentIcon";
import { treatments } from "./treatmentsData";

/* Placeholder content: replace when the client sends theirs. */
const content = {
  heading: "Advanced Eye Care & Laser Treatments",
  text: "Placeholder text. A short introduction to the treatments at Safi Eye Care goes here: vision correction, cataract, glaucoma, retina and cornea care.",
  button: { label: "Explore All Treatments", href: "/treatments" },
};

export default function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="scroll-mt-28 bg-white px-3 pb-10 pt-3 sm:px-4 md:px-8 lg:pb-12 lg:pt-4">
      <div className="mx-auto flex max-w-7xl flex-col items-center rounded-[2.5rem] border border-slate-100 bg-slate-50 px-4 pb-8 sm:px-6 pt-6 shadow-[0_20px_80px_-15px_rgba(0,0,0,0.06)] md:px-10 md:pb-10 md:pt-10">
        <div className="mb-8 max-w-4xl text-center lg:mb-10">
          <h2 id="treatments-title" className="text-balance text-[32px] font-black leading-tight tracking-tight text-slate-900 md:text-5xl md:leading-tight">
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-700">{content.text}</p>
        </div>

        <ul className="flex w-full flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
          {treatments.map((treatment) => (
            <li key={treatment.slug} className="w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.5rem)] md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex h-full flex-col items-center rounded-[2rem] border border-slate-100 bg-white px-2 py-6 sm:px-3 text-center shadow-[0_10px_30px_-5px_rgba(0,0,0,0.03)] transition duration-500 hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:hover:-translate-y-1 md:p-8"
              >
                <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/5 bg-primary/10 text-primary shadow-sm transition-colors duration-500 group-hover:bg-primary group-hover:text-white">
                  <TreatmentIcon name={treatment.icon} />
                </span>
                <h3 className="max-w-full text-sm font-extrabold leading-tight text-slate-900 transition-colors [overflow-wrap:anywhere] group-hover:text-primary md:text-base md:leading-tight">
                  {treatment.name}
                </h3>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href={content.button.href}
          className="mt-10 inline-flex items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-4.5 text-center text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-primary/20 transition duration-300 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:hover:scale-105 md:mt-14 md:px-12"
        >
          {content.button.label}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
