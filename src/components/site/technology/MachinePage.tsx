import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { booking } from "@/lib/clinic";
import AppointmentSection from "../AppointmentSection";
import { getTreatmentPage } from "../treatments/treatmentPages";
import { treatments } from "../treatments/treatmentsData";
import { machinePages } from "./machinePages";
import TechnologyIcon from "./TechnologyIcon";
import { technologies, type Technology } from "./technologyData";
import { technologyConcerns, technologyDetails } from "./technologyDetails";

const icons = {
  check: "m5 13 4 4L19 7",
  chevron: "m6 9 6 6 6-6",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  info: "M12 11v6M12 7h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const focusRingLight = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/* The layout shared by all machine pages. A section is left out when it has no content. */
export default function MachinePage({ technology }: { technology: Technology }) {
  const details = technologyDetails[technology.slug];
  const page = machinePages[technology.slug];
  const urgent = technologyConcerns.some((item) => item.urgent && item.options.includes(technology.slug));
  const related = treatments.filter((treatment) => page?.treatments.includes(treatment.slug));

  /* The next three machines in the list, starting again at the top after the last one. */
  const position = technologies.findIndex((item) => item.slug === technology.slug);
  const others = [...technologies.slice(position + 1), ...technologies.slice(0, position)].slice(0, 3);

  return (
    <main>
      <Hero technology={technology} />
      {page && <Facts facts={page.facts} />}

      {details && (
        <Band>
          <div className="mx-auto max-w-3xl text-center">
            <Heading>What It Does</Heading>
            <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">{details.text}</p>
          </div>
          <h3 className="mt-10 text-center text-xl font-bold text-slate-900 md:mt-12 md:text-2xl">When the Doctor May Use It</h3>
          <ul className="mt-6 grid gap-5 md:auto-cols-fr md:grid-flow-col md:gap-6">
            {details.usedFor.map((use) => (
              <li key={use.title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/50">
                <h4 className="text-lg font-bold text-slate-900">{use.title}</h4>
                <p className="mt-1.5 leading-relaxed text-slate-600">{use.text}</p>
              </li>
            ))}
          </ul>
          {urgent && (
            <p className="mx-auto mt-8 max-w-3xl rounded-2xl border-l-4 border-primary bg-primary/5 px-5 py-4 leading-relaxed text-slate-800">
              <strong className="text-primary-dark">Urgent:</strong> if you have sudden flashes, new floaters or a dark shadow in your vision, get your eyes checked the same day.
            </p>
          )}
        </Band>
      )}

      {page && (
        <>
          <Band tint>
            <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <div>
                <Heading>{page.stepsHeading}</Heading>
                <Steps steps={page.steps} />
              </div>
              <div className="self-start rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 md:p-8">
                <h2 className="text-2xl font-bold text-accent">Good to Know</h2>
                <ul className="mt-6 space-y-5">
                  {page.goodToKnow.map((item) => (
                    <li key={item} className="flex gap-3.5 leading-relaxed text-slate-700">
                      <Icon d={icons.info} className="mt-1 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Band>

          <Band>
            <div className="mx-auto max-w-3xl">
              <Heading center>Questions Patients Ask</Heading>
              <div className="mt-8 space-y-3">
                {page.questions.map((item) => (
                  <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white open:border-primary/40 open:shadow-md">
                    <summary
                      className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-base font-bold text-slate-900 hover:text-primary md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
                    >
                      {item.question}
                      <Icon d={icons.chevron} className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="px-5 pb-5 leading-relaxed text-slate-600">{item.answer}</p>
                  </details>
                ))}
              </div>

              {related.length > 0 && (
                <div className="mt-12 text-center">
                  <h2 className="text-xl font-bold text-slate-900 md:text-2xl">Related Treatments</h2>
                  <ul className="mt-5 flex flex-wrap justify-center gap-3">
                    {related.map((treatment) => (
                      <li key={treatment.slug}>
                        {/* Opens the treatment's own page, or its card on the Treatments page until that page exists. */}
                        <Link
                          href={getTreatmentPage(treatment.slug) ? `/treatments/${treatment.slug}` : `/treatments#${treatment.slug}`}
                          className={`inline-block rounded-full border border-primary/30 bg-white px-5 py-2.5 text-[15px] font-bold text-primary transition-colors hover:bg-primary hover:text-white ${focusRing}`}
                        >
                          {treatment.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Band>
        </>
      )}

      <Band tint>
        <Heading center>More of Our Technology</Heading>
        <ul className="mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/technology/${other.slug}`}
                className={`group flex h-full items-center gap-4 rounded-3xl border border-slate-100 bg-white p-4 shadow-lg shadow-slate-200/50 transition duration-300 motion-safe:hover:-translate-y-1 md:flex-col md:items-stretch md:p-5 ${focusRing}`}
              >
                <Picture
                  technology={other}
                  sizes="(min-width: 768px) 33vw, 96px"
                  className="h-24 w-24 shrink-0 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/20 text-primary [&_svg]:w-14 md:h-44 md:w-full md:[&_svg]:w-24"
                />
                <span className="font-bold leading-snug text-slate-900 group-hover:text-primary md:text-lg">{other.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link
            href="/technology"
            className={`inline-flex w-full items-center justify-center rounded-xl border-2 border-primary px-8 py-3.5 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-white sm:w-auto ${focusRing}`}
          >
            See All Technology
          </Link>
        </div>
      </Band>

      <AppointmentSection />
    </main>
  );
}

function Hero({ technology }: { technology: Technology }) {
  return (
    <section className="bg-accent text-white">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 md:px-6 md:pb-16 md:pt-8 xl:px-0">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-white/80">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/technology" className={`inline-block rounded py-1 underline-offset-4 hover:text-white hover:underline ${focusRingLight}`}>
                Technology
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{technology.name}</li>
          </ol>
        </nav>

        <div className="mt-6 grid items-center gap-8 md:mt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.12] tracking-tight md:text-5xl md:leading-[1.12]">{technology.name}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">{technology.text}</p>
            <ul className="mt-6 grid gap-3 text-[15px] font-semibold sm:grid-cols-2">
              {technology.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <Icon d={icons.check} className="mt-0.5 shrink-0 text-[#FFB3B5]" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href={booking.href}
              className={`mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-base font-bold text-white shadow-lg transition duration-200 hover:bg-primary-dark motion-safe:hover:-translate-y-0.5 sm:w-auto ${focusRingLight}`}
            >
              {booking.label}
              <Icon d={icons.arrow} />
            </Link>
          </div>

          <Picture
            technology={technology}
            sizes="(min-width: 1024px) 560px, 100vw"
            eager
            className="aspect-[4/3] w-full rounded-3xl bg-white/10 text-white ring-1 ring-white/20 [&_svg]:w-2/5 [&_svg]:max-w-52"
          />
        </div>
      </div>
    </section>
  );
}

/* Shows the machine's photo, or its drawing while `image` is null in technologyData.ts. */
function Picture({ technology, sizes, eager, className }: { technology: Technology; sizes: string; eager?: boolean; className: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden [&_svg]:h-auto ${className}`}>
      {technology.image ? (
        <Image src={technology.image} alt={technology.name} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
      ) : (
        <TechnologyIcon name={technology.icon} />
      )}
    </div>
  );
}

function Facts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <section aria-label="Quick facts" className="border-b border-slate-200 bg-white px-4 md:px-6">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4 lg:py-8">
        {facts.map((fact) => (
          <div key={fact.label} className="border-l-4 border-primary pl-4">
            <dt className="text-sm text-slate-600">{fact.label}</dt>
            <dd className="mt-0.5 font-bold leading-snug text-slate-900 md:text-lg md:leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-8">
      {steps.map((step, i) => (
        <li key={step.title} className="group relative flex gap-5 pb-8 last:pb-0">
          <span aria-hidden="true" className="absolute bottom-0 left-6 top-12 w-0.5 -translate-x-1/2 bg-primary/20 group-last:hidden" />
          <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
            {i + 1}
          </span>
          <div className="pt-2">
            <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
            <p className="mt-1.5 leading-relaxed text-slate-600">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Band({ tint, children }: { tint?: boolean; children: ReactNode }) {
  return (
    <section className={`px-4 py-12 md:px-6 md:py-16 ${tint ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function Heading({ center, children }: { center?: boolean; children: ReactNode }) {
  return <h2 className={`text-balance text-3xl font-bold text-accent md:text-4xl md:leading-tight ${center ? "text-center" : ""}`}>{children}</h2>;
}

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}
