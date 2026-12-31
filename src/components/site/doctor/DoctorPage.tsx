import Image from "next/image";
import Link from "next/link";
import { booking, clinic } from "@/lib/clinic";
import { doctor, doctorFaqs, expertise, philosophy } from "./doctorData";

/* The doctor's own details are in doctorData.ts. */
const content = {
  expertiseHeading: "Areas of Expertise",
  faqHeading: "Frequently Asked Questions",
  faqText: "Learn more about the doctor's qualifications, areas of expertise and what to expect at your visit.",
  bookingHeading: "Looking for Expert Eye Care?",
  bookingText: `Book a consultation at ${clinic.name} and get guidance based on your eye health and vision needs.`,
  bookingButton: "Book a Consultation",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function DoctorPage() {
  return (
    <main className="bg-white">
      <section className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center md:mb-12">
            <h1 className="mx-auto max-w-5xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-6xl md:leading-tight">
              {doctor.name} <span className="block text-primary">{doctor.role}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-700 md:text-xl md:leading-relaxed">{doctor.intro}</p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <Photo />
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary">{doctor.registration}</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight text-accent md:text-[44px]">{doctor.name}</h2>
              {doctor.urduName && (
                <p lang="ur" dir="rtl" className="mt-2 w-fit text-lg leading-loose text-slate-600">
                  {doctor.urduName}
                </p>
              )}
              <p className="mt-2 text-lg font-semibold text-slate-700">{doctor.speciality}</p>

              <dl className="mt-8 space-y-6">
                {doctor.credentials.map((group) => (
                  <div key={group.title} className="relative min-h-12 pl-[4.25rem]">
                    <dt className="font-bold text-slate-900">
                      <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon name={group.icon} size={22} />
                      </span>
                      {group.title}
                    </dt>
                    {group.lines.map((line) => (
                      <dd key={line} className="mt-1 leading-relaxed text-slate-600">
                        {line}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {doctor.stats.length > 0 && (
        <section aria-label="The doctor's experience in numbers" className="bg-slate-50 px-4 py-12 md:px-6 md:py-16">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {doctor.stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-[2rem] border border-slate-100 bg-white px-3 py-8 text-center shadow-lg shadow-slate-200/50 transition-transform duration-300 motion-safe:hover:scale-105 md:p-10"
              >
                <p className="text-3xl font-black text-primary md:text-4xl">{stat.value}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-600 md:text-sm md:tracking-wider">{stat.label}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="expertise-title" className="px-4 pt-12 md:px-6 md:pt-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-100 bg-white px-4 py-10 shadow-xl shadow-slate-200/70 md:px-8">
          <h2 id="expertise-title" className="text-center text-3xl font-extrabold tracking-tight text-accent md:text-4xl">
            {content.expertiseHeading}
          </h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
            {expertise.map((area) => (
              <li key={area.title} className="flex flex-col items-center px-2 text-center md:px-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name={area.icon} size={28} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  <Link href={area.href} className={`rounded transition-colors hover:text-primary hover:underline ${focusRing}`}>
                    {area.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{area.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="philosophy-title" className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/70 md:p-16">
          <h2 id="philosophy-title" className="text-3xl font-extrabold tracking-tight text-accent md:text-4xl">
            {philosophy.heading}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 md:text-lg md:leading-relaxed">
            {philosophy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <Faqs />
      <BookingBand />
    </main>
  );
}

/* The doctor's photo, or a drawing until there is one. */
function Photo() {
  return (
    <div className="group relative mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-[2.5rem] bg-slate-200 lg:max-w-none">
      {doctor.photo ? (
        <Image
          src={doctor.photo}
          alt={`Photo of ${doctor.name}`}
          fill
          preload
          sizes="(min-width: 1280px) 616px, (min-width: 1024px) 48vw, (min-width: 640px) 576px, 100vw"
          className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      ) : (
        <>
          <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 h-full w-full bg-gradient-to-b from-slate-100 to-slate-300">
            <path d="M50 400c0-88 62-134 150-134s150 46 150 134Z" className="fill-white" />
            <path d="M168 215h64v62l-32 34-32-34Z" className="fill-slate-300" />
            <circle cx="200" cy="155" r="70" className="fill-slate-300" />
            <path d="m168 268 32 46-26 34-34-68ZM232 268l-32 46 26 34 34-68Z" className="fill-slate-100 stroke-slate-300" strokeWidth="2" />
            <path d="m200 312-9 14 5 74h8l5-74Z" className="fill-accent/70" />
          </svg>
          <span className="absolute inset-x-0 top-6 text-center text-sm font-semibold text-slate-600">Doctor&apos;s photo goes here</span>
        </>
      )}
    </div>
  );
}

function Faqs() {
  return (
    <section aria-labelledby="doctor-faq-title" className="px-4 pb-10 md:px-6">
      <div className="mx-auto max-w-4xl">
        <h2 id="doctor-faq-title" className="text-balance text-center text-3xl font-extrabold tracking-tight text-accent md:text-5xl">
          {content.faqHeading}
        </h2>
        <p className="mx-auto mb-8 mt-4 max-w-2xl text-center text-base leading-relaxed text-slate-700 md:text-lg">{content.faqText}</p>
        <div className="space-y-4">
          {doctorFaqs.map((item) => (
            <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md open:shadow-md">
              <summary
                className={`flex cursor-pointer list-none items-center gap-4 rounded-2xl p-4 font-bold leading-snug text-slate-900 hover:text-primary md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Icon name="shield" size={20} />
                </span>
                <span className="flex-1">{item.question}</span>
                <Icon name="chevron" size={20} className="shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-5 leading-relaxed text-slate-600 md:pl-[4.5rem] md:pr-12">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingBand() {
  return (
    <section aria-labelledby="doctor-booking-title" className="px-4 pb-16 md:px-6 md:pb-20">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-3xl bg-accent px-6 py-8 text-center md:flex-row md:px-8 md:text-left">
        <div>
          <h2 id="doctor-booking-title" className="text-balance text-2xl font-extrabold text-white">
            {content.bookingHeading}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-white/90 md:text-base">{content.bookingText}</p>
        </div>
        <Link
          href={booking.href}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-bold text-accent transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {content.bookingButton}
          <Icon name="arrow" size={18} />
        </Link>
      </div>
    </section>
  );
}

const iconPaths = {
  education: "m2 9 10-5 10 5-10 5L2 9ZM6 11.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6",
  certificate: "M4 3h16v12H4ZM8 7h8M8 11h4M14 15v6l2-1.5 2 1.5v-6",
  medal: "M18 15a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM8.5 10 5 2h5l2 5 2-5h5l-3.5 8M12 13v4",
  briefcase: "M4 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12h20M12 11v2",
  laser: "M12 2v7M2 17s3.5-5 10-5 10 5 10 5-3.5 5-10 5-10-5-10-5ZM14 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM5 4l2.5 4M19 4l-2.5 4",
  lens: "M12 2c4 3 6 6 6 10s-2 7-6 10c-4-3-6-6-6-10s2-7 6-10ZM12 7c1.5 1.5 2 3 2 5s-.5 3.5-2 5",
  retina: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8.5 10.5C10 7 13 6 17 6M8.5 13.5C10 17 13 18 17 18M9 12h5l3-2M14 12l3 2",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4",
  chevron: "m6 9 6 6 6-6",
  arrow: "M7 17 17 7M7 7h10v10",
};

/* Decorative: always put text next to an icon. */
function Icon({ name, size, className }: { name: keyof typeof iconPaths; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={iconPaths[name]} />
    </svg>
  );
}
