import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { booking } from "@/lib/clinic";
import TechnologyIcon from "./TechnologyIcon";
import { technologies, type Technology } from "./technologyData";
import { technologyConcerns, technologyDetails, technologyQuestions, type TechnologyDetails } from "./technologyDetails";

/* Draft content: replace when the client sends theirs. */
const content = {
  heading: "Eye Surgery & Diagnostic Technology at Safi Eye Care",
  text: "See the machines used for eye scans, laser treatment and surgery, what each one does and when the doctor may use it.",
  concernsHeading: "Which Technology Is Used for Your Condition?",
  concernsText: "Find your concern below and see which machines the doctor may use.",
  questionsHeading: "Frequently Asked Questions About Our Technology",
  unsureHeading: "Not Sure Which Eye Test or Treatment You Need?",
  unsureText: "The doctor can examine your eyes, explain what your symptoms may mean and recommend the tests or treatment that fit your needs.",
};

const icons = {
  check: "m5 13 4 4L19 7",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  chevron: "m6 9 6 6 6-6",
  arrow: "M7 17 17 7M7 7h10v10",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function TechnologyOverview() {
  return (
    <main className="bg-slate-50 px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="mx-auto max-w-4xl text-balance text-center text-[32px] font-extrabold leading-tight tracking-tight text-accent md:text-5xl md:leading-tight">{content.heading}</h1>
        <p className="mx-auto mb-10 mt-4 max-w-3xl text-center text-base leading-relaxed text-slate-700 md:mb-14 md:text-lg">{content.text}</p>

        <ul className="flex flex-col gap-8 md:gap-14">
          {technologies.map((technology) => (
            <TechnologyRow key={technology.slug} technology={technology} details={technologyDetails[technology.slug]} />
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-14 max-w-4xl md:mt-20">
        <Concerns />
        <Questions />
        <BookBox />
      </div>
    </main>
  );
}

/* The id lets other pages link straight to a machine, such as /technology#oct. */
function TechnologyRow({ technology, details }: { technology: Technology; details?: TechnologyDetails }) {
  return (
    <li
      id={technology.slug}
      className="group/card flex scroll-mt-24 flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] transition-shadow duration-500 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.14)] md:scroll-mt-32 md:flex-row-reverse"
    >
      <Picture technology={technology} />

      <div className="flex-1 p-6 md:p-8 lg:p-11">
        <h2 className="text-balance text-2xl font-extrabold leading-tight text-slate-900 transition-colors group-hover/card:text-primary md:text-[30px]">
          <Link href={`/technology/${technology.slug}`} className={`rounded hover:underline ${focusRing}`}>
            {technology.name}
          </Link>
        </h2>
        <p className="mt-4 leading-relaxed text-slate-700">{details?.text ?? technology.text}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <ListHeading icon={icons.check}>Key Benefits</ListHeading>
            <ul className="space-y-3">
              {technology.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-[15px] leading-snug text-slate-700">
                  <Icon d={icons.check} size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {details && (
            <div className="lg:border-l lg:border-slate-100 lg:pl-8">
              <ListHeading icon={icons.eye}>Used For</ListHeading>
              <ul className="space-y-4">
                {details.usedFor.map((use) => (
                  <li key={use.title} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/50" />
                    <div>
                      <h4 className="text-[15px] font-bold leading-snug text-slate-900">{use.title}</h4>
                      <p className="mt-0.5 text-sm leading-snug text-slate-600">{use.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

/* Shows the machine's photo, or its drawing while `image` is null in technologyData.ts. */
function Picture({ technology }: { technology: Technology }) {
  return (
    <div className="relative flex h-56 shrink-0 items-center justify-center overflow-hidden bg-accent text-white md:h-auto md:w-[38%]">
      {technology.image ? (
        <Image
          src={technology.image}
          alt={technology.name}
          fill
          sizes="(min-width: 1152px) 438px, (min-width: 768px) 38vw, 100vw"
          className="object-cover transition-transform duration-700 motion-safe:group-hover/card:scale-105"
        />
      ) : (
        <>
          <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <circle cx="200" cy="200" r="105" fill="#fff" fillOpacity=".06" strokeOpacity=".3" />
            <circle cx="200" cy="200" r="150" strokeOpacity=".18" />
            <circle cx="200" cy="200" r="200" strokeOpacity=".1" />
          </svg>
          <span className="relative transition-transform duration-700 motion-safe:group-hover/card:scale-110">
            <TechnologyIcon name={technology.icon} />
          </span>
        </>
      )}
    </div>
  );
}

function ListHeading({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2.5 font-bold text-slate-900">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
        <Icon d={icon} size={16} />
      </span>
      {children}
    </h3>
  );
}

function Concerns() {
  return (
    <section aria-labelledby="technology-concerns-title">
      <h2 id="technology-concerns-title" className="text-balance text-2xl font-extrabold leading-tight text-accent md:text-4xl">
        {content.concernsHeading}
      </h2>
      <p className="mt-2 leading-relaxed text-slate-700">{content.concernsText}</p>

      <ul className="mt-6 border-t-2 border-slate-200">
        {technologyConcerns.map(({ concern, options, urgent }) => (
          <li key={concern} className={`grid gap-1 border-b border-slate-200 py-4 md:grid-cols-2 md:gap-8 ${urgent ? "border-l-4 border-l-primary bg-primary/5 px-4" : ""}`}>
            <div className="font-medium leading-snug text-slate-900 md:py-1">
              {concern}
              {urgent && <p className="mt-1 text-sm font-bold text-primary-dark">Urgent: get your eyes checked the same day.</p>}
            </div>
            <ul className="flex flex-wrap gap-x-5">
              {technologies
                .filter((technology) => options.includes(technology.slug))
                .map((technology) => (
                  <li key={technology.slug}>
                    <a href={`#${technology.slug}`} className={`inline-block rounded py-1 text-[15px] font-bold text-primary hover:underline ${focusRing}`}>
                      {technology.name}
                    </a>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Questions() {
  return (
    <section aria-labelledby="technology-questions-title" className="mt-14 md:mt-16">
      <h2 id="technology-questions-title" className="text-balance text-2xl font-extrabold leading-tight text-accent md:text-3xl">
        {content.questionsHeading}
      </h2>
      <div className="mt-6 space-y-4">
        {technologyQuestions.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-bold leading-snug text-slate-900 transition-colors hover:text-primary md:px-6 md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
            >
              {item.question}
              <Icon d={icons.chevron} size={18} className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-slate-600 md:px-6 md:pb-6">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function BookBox() {
  return (
    <section aria-labelledby="technology-book-title" className="mt-10 flex flex-col gap-6 rounded-3xl bg-accent p-6 text-white md:mt-12 md:flex-row md:items-center md:justify-between md:gap-10 md:p-8">
      <div>
        <h2 id="technology-book-title" className="text-balance text-xl font-bold leading-tight md:text-2xl">
          {content.unsureHeading}
        </h2>
        <p className="mt-2 leading-relaxed text-white/85">{content.unsureText}</p>
      </div>
      <Link
        href={booking.href}
        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {booking.label}
        <Icon d={icons.arrow} size={18} />
      </Link>
    </section>
  );
}

function Icon({ d, size, className }: { d: string; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}
