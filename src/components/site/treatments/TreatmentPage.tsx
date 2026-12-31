import Link from "next/link";
import type { ReactNode } from "react";
import { booking, clinic } from "@/lib/clinic";
import AppointmentSection from "../AppointmentSection";
import ReviewsSection from "../reviews/reviewsSection";
import TreatmentArt from "./TreatmentArt";
import { getTreatmentPage, type TreatmentPageData } from "./treatmentPages";
import ViewSlider from "./ViewSlider";
import { presbyond } from "./presbyondData";
import { smilePro } from "./smileProData";

/* The layout shared by all treatment pages. The content comes from a data file, such as smileProData.ts. */
export default function TreatmentPage({ page }: { page: TreatmentPageData }) {
  return (
    <main>
      <Hero {...page.hero} />
      <Intro {...page.intro} />
      {page.reasons && <Reasons {...page.reasons} />}
      {page.journey && <Journey {...page.journey} />}
      {page.procedure && <Procedure {...page.procedure} />}
      {page.viewSlider && <View {...page.viewSlider} />}
      {page.comparison && <Comparison {...page.comparison} />}
      {page.suitability && <Suitability {...page.suitability} />}
      {page.lifeAfter && <LifeAfter {...page.lifeAfter} />}
      <ReviewsSection />
      {page.faq && <Faq {...page.faq} />}
      <AppointmentSection />
    </main>
  );
}

type Data<Key extends keyof TreatmentPageData> = NonNullable<TreatmentPageData[Key]>;

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-center text-base font-bold text-white shadow-lg transition duration-200 hover:bg-primary-dark motion-safe:hover:-translate-y-0.5";

function Hero({ heading, highlight, text, button, points, art }: Data<"hero">) {
  return (
    <section className="overflow-hidden bg-accent text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:px-8">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.12] tracking-tight md:text-5xl md:leading-[1.12] xl:text-6xl xl:leading-[1.1]">
            {heading} <span className="text-[#FFB3B5]">{highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">{text}</p>
          <Link href={booking.href} className={`mt-8 w-full sm:w-auto ${primaryButton} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
            {button}
            <Icon d="M5 12h14m-6-6 6 6-6 6" />
          </Link>
          <ul className="mt-8 flex flex-col gap-3 text-[15px] font-semibold sm:flex-row sm:flex-wrap sm:gap-x-7">
            {points.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Icon d={check} className="text-[#FFB3B5]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <TreatmentArt name={art} className="mx-auto max-w-[340px] md:max-w-[440px] lg:max-w-none" />
      </div>
    </section>
  );
}

function Intro({ heading, text, art, caption }: Data<"intro">) {
  return (
    <Section title={heading} text={text}>
      <Figure caption={caption} className="mx-auto max-w-2xl">
        <TreatmentArt name={art} />
      </Figure>
    </Section>
  );
}

function Reasons({ heading, items, art, caption }: Data<"reasons">) {
  return (
    <Band tint>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-balance text-3xl font-bold text-accent md:text-4xl md:leading-tight">{heading}</h2>
          <ul className="mt-8 space-y-6">
            {items.map((item) => (
              <li key={item.title} className="border-l-4 border-primary pl-5">
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <Figure caption={caption}>
          <TreatmentArt name={art} />
        </Figure>
      </div>
    </Band>
  );
}

function Journey({ heading, text, steps }: Data<"journey">) {
  return (
    <Section title={heading} text={text}>
      <ol className="mx-auto max-w-3xl">
        {steps.map((step, i) => (
          <li key={step.title} className="group relative flex gap-5 pb-8 last:pb-0 md:gap-7">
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
    </Section>
  );
}

function Procedure({ heading, text, stages }: Data<"procedure">) {
  return (
    <Section title={heading} text={text} tint>
      <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
        {stages.map((stage) => (
          <li key={stage.title} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/50 md:p-6">
            <TreatmentArt name={stage.art} />
            <h3 className="mt-5 text-lg font-bold text-slate-900">{stage.title}</h3>
            <p className="mt-1.5 leading-relaxed text-slate-600">{stage.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function View({ heading, text, note }: Data<"viewSlider">) {
  return (
    <Band>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-balance text-3xl font-bold text-accent md:text-4xl md:leading-tight">{heading}</h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">{text}</p>
          <p className="mt-4 text-sm text-slate-500">{note}</p>
        </div>
        <ViewSlider />
      </div>
    </Band>
  );
}

function Comparison({ heading, text, columns, rows, note }: Data<"comparison">) {
  return (
    <Section title={heading} text={text} tint>
      {/* A table on larger screens. */}
      <div className="hidden overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/50 md:block">
        <table className="w-full table-fixed text-left">
          <thead className="bg-accent text-white">
            <tr>
              <td className="p-5" />
              {columns.map((column) => (
                <th key={column.label} scope="col" className="p-5 text-lg font-bold">
                  <ColumnName {...column} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-slate-100 align-top">
                <th scope="row" className="p-5 font-bold text-slate-900">
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td key={columns[i].label} className={`p-5 ${i === 0 ? "bg-primary/5 font-semibold text-slate-900" : "text-slate-600"}`}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* The same content as a list on phones, so nobody has to scroll sideways. */}
      <ul className="space-y-4 md:hidden">
        {rows.map((row) => (
          <li key={row.label} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md shadow-slate-200/50">
            <h3 className="bg-accent px-4 py-2.5 font-bold text-white">{row.label}</h3>
            <dl>
              {row.values.map((value, i) => (
                <div key={columns[i].label} className={`flex gap-3 border-t border-slate-100 px-4 py-3 text-[15px] ${i === 0 ? "bg-primary/5" : ""}`}>
                  <dt className="w-24 shrink-0 font-bold text-slate-900">{columns[i].label}</dt>
                  <dd className="text-slate-700">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-slate-600">{note}</p>
    </Section>
  );
}

function ColumnName({ label, slug }: { label: string; slug?: string }) {
  if (!slug || !getTreatmentPage(slug)) return label;
  return (
    <Link href={`/treatments/${slug}`} className="rounded underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
      {label}
    </Link>
  );
}

function Suitability({ heading, text, good, notGood, button }: Data<"suitability">) {
  const lists = [
    { ...good, icon: check, color: "bg-emerald-700" },
    { ...notGood, icon: "M6 6l12 12M18 6 6 18", color: "bg-slate-500" },
  ];
  return (
    <Section title={heading} text={text}>
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 md:gap-8">
        {lists.map((list) => (
          <div key={list.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 md:p-8">
            <h3 className="text-xl font-bold text-slate-900">{list.title}</h3>
            <ul className="mt-6 space-y-5">
              {list.items.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${list.color}`}>
                    <Icon d={list.icon} size={14} />
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href={booking.href} className={`w-full sm:w-auto ${primaryButton} ${focusRing}`}>
          {button}
          <Icon d="M5 12h14m-6-6 6 6-6 6" />
        </Link>
      </div>
    </Section>
  );
}

function LifeAfter({ heading, text, cards }: Data<"lifeAfter">) {
  return (
    <Section title={heading} text={text}>
      <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
        {cards.map((card) => (
          <li key={card.title} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50">
            <TreatmentArt name={card.art} />
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
              <p className="mt-1.5 leading-relaxed text-slate-600">{card.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Faq({ heading, text, items }: Data<"faq">) {
  return (
    <Section title={heading} text={text}>
      <div className="mx-auto max-w-3xl space-y-3">
        {items.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white open:border-primary/40 open:shadow-md">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-base font-bold text-slate-900 hover:text-primary md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
            >
              {item.question}
              <Icon d="m6 9 6 6 6-6" className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a
          href={clinic.phones[0].href}
          className={`inline-flex w-full items-center justify-center rounded-xl border-2 border-primary px-8 py-3.5 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-white sm:w-auto ${focusRing}`}
        >
          Call the Clinic
        </a>
      </div>
    </Section>
  );
}

/* Shared building blocks */

function Band({ tint, children }: { tint?: boolean; children: ReactNode }) {
  return (
    <section className={`px-4 py-12 md:px-6 md:py-20 ${tint ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function Section({ title, text, tint, children }: { title: string; text: string; tint?: boolean; children: ReactNode }) {
  return (
    <Band tint={tint}>
      <div className="mx-auto mb-8 max-w-3xl text-center md:mb-12">
        <h2 className="text-balance text-3xl font-bold text-accent md:text-5xl md:leading-tight">{title}</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">{text}</p>
      </div>
      {children}
    </Band>
  );
}

function Figure({ caption, className = "", children }: { caption: string; className?: string; children: ReactNode }) {
  return (
    <figure className={className}>
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/50 md:p-8">{children}</div>
      <figcaption className="mt-4 text-center text-sm text-slate-600">{caption}</figcaption>
    </figure>
  );
}

const check = "m5 13 4 4L19 7";

function Icon({ d, size = 20, className }: { d: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

export const treatmentPages: Record<string, TreatmentPageData> = {
  "smile-pro": smilePro,
  presbyond: presbyond,
};