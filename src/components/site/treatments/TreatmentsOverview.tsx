import Image from "next/image";
import Link from "next/link";
import { booking } from "@/lib/clinic";
import AppointmentSection from "../AppointmentSection";
import TreatmentIcon from "./TreatmentIcon";
import { getTreatmentPage } from "./treatmentPages";
import { treatments, type Treatment } from "./treatmentsData";
import { concerns, treatmentSummaries, type TreatmentSummary } from "./treatmentSummaries";

/* Draft content: replace when the client sends theirs. */
const content = {
  heading: "Eye Treatments at Safi Eye Care",
  text: "From laser vision correction and cataract surgery to retina, glaucoma and cornea care. Read what each treatment does and who it may suit, then book an examination to find out what is right for your eyes.",
  concernsHeading: "Which Treatment May Be Right for You?",
  concernsText: "Find your concern below and see which treatments the doctor may discuss with you.",
  unsureHeading: "Not Sure Which Treatment You Need?",
  unsureText:
    "That is normal. The right treatment depends on your diagnosis, eye health, age, daily needs and the results of a full eye examination. The doctor first finds the cause of the problem, then explains the options that fit your eyes.",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function TreatmentsOverview() {
  return (
    <main>
      <section className="bg-slate-50 px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-balance text-center text-[32px] font-extrabold leading-tight tracking-tight text-accent md:text-5xl md:leading-tight">{content.heading}</h1>
          <p className="mx-auto mb-10 mt-4 max-w-3xl text-center text-base leading-relaxed text-slate-700 md:mb-12 md:text-lg">{content.text}</p>

          <ul className="flex flex-col gap-6 md:gap-10">
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} summary={treatmentSummaries[treatment.slug]} />
            ))}
          </ul>
        </div>
      </section>
      <Concerns />
      <AppointmentSection />
    </main>
  );
}

/* The id lets other pages link straight to a card, such as /treatments#prk. */
function TreatmentCard({ treatment, summary }: { treatment: Treatment; summary?: TreatmentSummary }) {
  const hasPage = Boolean(getTreatmentPage(treatment.slug));
  return (
    <li
      id={treatment.slug}
      className="group/card scroll-mt-24 overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] transition-shadow duration-500 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.14)] md:scroll-mt-32"
    >
      <div className="flex flex-col md:flex-row">
        <Picture treatment={treatment} image={summary?.image} />

        <div className="flex flex-1 flex-col p-6 md:p-8 lg:p-10">
          <h2 className="text-balance text-center text-2xl font-extrabold leading-tight text-slate-900 transition-colors group-hover/card:text-primary md:text-[30px]">{treatment.name}</h2>

          {summary && (
            <>
              <p className="mt-3 text-center text-[15px] leading-relaxed text-slate-700">{summary.text}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 md:gap-8">
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">Key Benefits</h3>
                  <ul className="space-y-2.5">
                    {summary.benefits.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-slate-700">
                        <Icon d="m5 13 4 4L19 7" size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">Suitable For</h3>
                  <ul className="space-y-2.5">
                    {summary.suitableFor.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-slate-700">
                        <span aria-hidden="true" className="mx-1 mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {summary.facts && (
                <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t border-slate-100 pt-4">
                  {summary.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[13px] text-slate-600">{fact.label}</dt>
                      <dd className="text-[15px] font-bold text-slate-900">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </>
          )}

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-slate-100 pt-4">
              {/* "Learn More" appears by itself once the treatment has its own page in treatmentPages.ts. */}
              {hasPage && (
                <Link
                  href={`/treatments/${treatment.slug}`}
                  aria-label={`Learn more about ${treatment.name}`}
                  className={`rounded py-2 text-[15px] font-bold text-accent hover:underline ${focusRing}`}
                >
                  Learn More
                </Link>
              )}
              <Link
                href={booking.href}
                aria-label={`Book this treatment: ${treatment.name}`}
                className={`ml-auto flex items-center gap-2 rounded py-2 text-[15px] font-bold text-primary transition-colors hover:text-primary-dark ${focusRing}`}
              >
                Book This Treatment
                <Icon d="M7 17 17 7M7 7h10v10" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {summary?.more && <More {...summary.more} />}
    </li>
  );
}

function Picture({ treatment, image }: { treatment: Treatment; image?: string }) {
  return (
    <div className="relative flex h-44 shrink-0 items-center justify-center overflow-hidden bg-accent md:h-auto md:w-[36%]">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1152px) 415px, (min-width: 768px) 36vw, 100vw"
          className="object-cover transition-transform duration-700 motion-safe:group-hover/card:scale-105"
        />
      ) : (
        <>
          <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <circle cx="200" cy="200" r="105" fill="#fff" fillOpacity=".06" strokeOpacity=".3" />
            <circle cx="200" cy="200" r="150" strokeOpacity=".18" />
            <circle cx="200" cy="200" r="200" strokeOpacity=".1" />
          </svg>
          <span className="relative text-white transition-transform duration-700 motion-safe:group-hover/card:scale-110 [&>svg]:h-20 [&>svg]:w-20 md:[&>svg]:h-28 md:[&>svg]:w-28">
            <TreatmentIcon name={treatment.icon} />
          </span>
        </>
      )}
    </div>
  );
}

function More({ questions, checklist, prompt }: NonNullable<TreatmentSummary["more"]>) {
  return (
    <div className="border-t border-slate-100 p-6 md:p-8 lg:p-10">
      {questions.map((item) => (
        <details key={item.question} className="group border-b border-slate-100">
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded py-4 font-bold text-slate-900 transition-colors hover:text-primary [&::-webkit-details-marker]:hidden ${focusRing}`}
          >
            {item.question}
            <Icon d="m6 9 6 6 6-6" size={18} className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="pb-5 leading-relaxed text-slate-600">{item.answer}</p>
        </details>
      ))}

      <h3 className="mt-7 font-bold text-slate-900">Good to Know</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700 marker:text-primary">
        {checklist.map((item) => (
          <li key={item.title}>
            <strong className="text-slate-900">{item.title}</strong> {item.text}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <div>
          <p className="font-bold text-slate-900">{prompt.title}</p>
          <p className="mt-0.5 text-[15px] text-slate-600">{prompt.text}</p>
        </div>
        <Link
          href={booking.href}
          className={`flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-primary-dark ${focusRing}`}
        >
          {prompt.button}
          <Icon d="M7 17 17 7M7 7h10v10" size={18} />
        </Link>
      </div>
    </div>
  );
}

function Concerns() {
  return (
    <section aria-labelledby="concerns-title" className="bg-white px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 id="concerns-title" className="text-balance text-2xl font-extrabold leading-tight text-accent md:text-4xl">
          {content.concernsHeading}
        </h2>
        <p className="mt-2 leading-relaxed text-slate-700">{content.concernsText}</p>

        <ul className="mt-6 border-t-2 border-slate-200">
          {concerns.map(({ concern, options, urgent }) => (
            <li key={concern} className={`grid gap-1 border-b border-slate-100 py-4 md:grid-cols-2 md:gap-8 ${urgent ? "border-l-4 border-l-primary bg-primary/5 px-4" : ""}`}>
              <div className="font-medium leading-snug text-slate-900 md:py-1">
                {concern}
                {urgent && <p className="mt-1 text-sm font-bold text-primary-dark">Urgent: get your eyes checked the same day.</p>}
              </div>
              <ul className="flex flex-wrap gap-x-5">
                {treatments
                  .filter((treatment) => options.includes(treatment.slug))
                  .map((treatment) => (
                    <li key={treatment.slug}>
                      <a href={`#${treatment.slug}`} className={`inline-block rounded py-1 text-[15px] font-bold text-primary hover:underline ${focusRing}`}>
                        {treatment.name}
                      </a>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-balance text-xl font-extrabold leading-tight text-slate-900 md:text-2xl">{content.unsureHeading}</h2>
        <p className="mt-3 leading-relaxed text-slate-700">{content.unsureText}</p>
      </div>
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
