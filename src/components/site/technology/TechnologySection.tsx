import Image from "next/image";
import Link from "next/link";
import TechnologyCarousel from "./TechnologyCarousel";
import TechnologyIcon from "./TechnologyIcon";
import { technologies, type Technology } from "./technologyData";

/* Placeholder content: replace when the client sends theirs. */
const content = {
  heading: "Modern Eye Care Technology at Safi Eye Care",
  text: "Placeholder text. A short introduction to the clinic's equipment goes here: the machines used for eye scans, laser treatment and surgery, and how they help patients.",
  link: "Explore This Technology",
};

export default function TechnologySection() {
  return (
    <section id="technology" aria-labelledby="technology-title" className="scroll-mt-28 overflow-hidden bg-slate-50 px-2 pb-8 pt-8 md:pb-10 md:pt-12 lg:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 px-2 text-center md:mb-7">
          <h2 id="technology-title" className="text-balance text-3xl font-bold text-slate-800 md:text-5xl md:leading-tight">
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-600 md:text-lg">{content.text}</p>
        </div>

        <TechnologyCarousel>
          {technologies.map((technology) => (
            <TechnologyCard key={technology.slug} technology={technology} />
          ))}
        </TechnologyCarousel>
      </div>
    </section>
  );
}

function TechnologyCard({ technology }: { technology: Technology }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[2rem] border border-slate-100 bg-white shadow-xl shadow-slate-200/50 transition-transform duration-300 motion-safe:hover:-translate-y-2">
      <div className="h-64 p-5 md:h-72 md:p-6">
        <div className="relative flex h-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 to-primary/20 text-primary md:rounded-3xl">
          {technology.image ? (
            <Image
              src={technology.image}
              alt={technology.name}
              fill
              sizes="(min-width: 1280px) 380px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />
          ) : (
            <TechnologyIcon name={technology.icon} />
          )}
        </div>
      </div>

      <div className="flex grow flex-col px-6 pb-6 md:px-8 md:pb-8">
        <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900 md:text-2xl md:leading-tight">{technology.name}</h3>
        <p className="mb-5 text-[15px] leading-relaxed text-slate-800 md:text-base md:leading-relaxed">{technology.text}</p>
        <ul className="grow space-y-3">
          {technology.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm font-medium text-slate-700 md:text-[15px]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-primary">
                <circle cx="12" cy="12" r="10" />
                <path d="m8 12 3 3 5-6" />
              </svg>
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-slate-100 pt-6">
          {/* after:inset-0 makes the whole card clickable */}
          <Link
            href={`/technology/${technology.slug}`}
            className="inline-flex items-center gap-2 rounded text-[15px] font-bold text-primary transition-all duration-300 after:absolute after:inset-0 after:rounded-[2rem] group-hover:gap-3 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary md:text-base"
          >
            {content.link}
            <span className="sr-only">: {technology.name}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
