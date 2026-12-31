import Image from "next/image";
import Link from "next/link";
import HeroSlider from "./HeroSlider";
import HeroVideo from "./HeroVideo";

/* Placeholder content: replace everything in this block when the client sends theirs. */
const hero = {
  clinicName: "Safi Eye Care",
  headingBold: "Complete Eye Care &",
  headingLight: "Laser Vision Correction",
  // Put a video in public/hero and set e.g. "/hero/overview.mp4". While null, banner is shown.
  video: null as string | null,
  banner: "/hero/banner.svg",

  subHeading: "Which treatment is right for your eyes?",
  text: "Placeholder text. A short introduction to Safi Eye Care goes here: who the clinic helps, and how a consultation finds the right option for each patient.",
  button: { label: "Find Your Treatment", href: "/treatments" },
  slides: [
    { src: "/hero/clinic.svg", alt: "Safi Eye Care clinic (placeholder)" },
    { src: "/hero/doctor.svg", alt: "Eye specialist (placeholder)" },
  ],
  stats: [
    { value: "00k+", label: "Patients Treated" },
    { value: "00k+", label: "Surgeries Performed" },
  ],
  rating: 0, // 0 to 5 coloured stars
};

const technologies = [
  "Laser Vision Correction",
  "Cataract Surgery",
  "Implantable Lenses",
  "Corneal Imaging",
  "Glaucoma Care",
  "Retina Imaging",
];

export default function Hero() {
  return (
    <>
      <section
        aria-label="Welcome"
        className="relative aspect-video min-h-60 w-full overflow-hidden bg-slate-900 xl:aspect-auto xl:h-[calc(100svh-7rem)] xl:min-h-[560px]"
      >
        {hero.video ? (
          <HeroVideo src={hero.video} poster={hero.banner} />
        ) : (
          <Image src={hero.banner} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-7xl items-end px-6 pb-8 md:pb-16 xl:pb-24">
          <div className="flex items-stretch gap-4 md:gap-6">
            <div className="w-1.5 shrink-0 rounded-full bg-gradient-to-b from-white to-primary" />
            <div>
              <p className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-white md:mb-4 md:text-xs">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse" />
                {hero.clinicName}
              </p>
              <h1 className="text-[clamp(1.5rem,4vw,4rem)] font-black leading-[1.1] tracking-tight text-white">
                {hero.headingBold}{" "}
                <span className="block font-light text-slate-200">{hero.headingLight}</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pb-8 pt-10 md:pt-16 xl:pt-18">
        <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-4xl font-bold uppercase leading-[1.1] text-accent lg:text-[56px] xl:text-[68px]">
              {hero.subHeading}
            </h2>
            <p className="mb-6 max-w-md text-lg leading-[29px] text-slate-600 md:text-xl">{hero.text}</p>
            <Link
              href={hero.button.href}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-3.5 font-extrabold uppercase tracking-wide text-white shadow-lg shadow-primary/25 transition hover:-translate-y-1 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex sm:w-auto md:px-10 md:py-4.5 md:text-lg"
            >
              {hero.button.label}
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>

          <HeroSlider slides={hero.slides} />

          <dl className="grid grid-cols-3 divide-x divide-slate-200 text-center md:border-t md:border-slate-200 md:pt-8 md:text-left">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end px-2 md:px-6 md:first:pl-0">
                <dt className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-600">{stat.label}</dt>
                <dd className="text-[28px] font-black leading-9 text-slate-900 md:text-3xl">{stat.value}</dd>
              </div>
            ))}
            <div className="flex flex-col-reverse items-center justify-end px-2 md:items-start md:px-6">
              <dt className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-600">Patient Rating</dt>
              <dd className="flex h-9 items-center gap-0.5">
                <span className="sr-only">{hero.rating} out of 5</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={star <= hero.rating ? "fill-orange-500" : "fill-slate-300"}>
                    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <TechnologyStrip />
    </>
  );
}

function TechnologyStrip() {
  return (
    <section aria-label="Our technologies" className="overflow-hidden bg-slate-900 py-5 text-slate-200 md:py-6">
      {/* Two identical halves; the animation moves by one half, so the loop has no jump. */}
      <div className="hero-marquee flex w-max">
        {[0, 1].map((half) => (
          <ul key={half} aria-hidden={half === 1} className="flex shrink-0">
            {[...technologies, ...technologies].map((name, i) => (
              <li
                key={i}
                aria-hidden={i >= technologies.length}
                className="flex items-center whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] md:text-sm"
              >
                <span className="px-9 md:px-20">{name}</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-slate-500" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
    