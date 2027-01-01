import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { clinic } from "@/lib/clinic";
import AppointmentSection from "../AppointmentSection";
import type { Policy, PolicySection } from "./policiesData";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const textLink = `rounded font-semibold text-accent underline underline-offset-2 hover:text-primary ${focusRing}`;

/* One layout for all four policy pages. The texts are in policiesData.ts. */
export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-20">
        <header className="mb-10 text-center md:mb-14">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-5xl md:leading-tight">{policy.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">{policy.intro}</p>
          <p className="mt-3 text-sm font-medium text-slate-600">Last updated: {policy.updated}</p>
          {policy.draft && (
            <p className="mx-auto mt-6 w-fit rounded-xl border border-dashed border-amber-500 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900">
              Draft: the clinic must check this text before the website goes live.
            </p>
          )}
        </header>

        <div className="space-y-10 md:space-y-12">
          {policy.sections.map((section, index) => (
            <Section key={section.heading} section={section} number={index + 1} />
          ))}
        </div>
      </div>
      <AppointmentSection />
    </main>
  );
}

function Section({ section, number }: { section: PolicySection; number: number }) {
  const { heading, paragraphs = [], points = [], after, urgent, contact } = section;
  return (
    <section className={`text-base leading-relaxed text-slate-700 md:text-lg md:leading-relaxed ${urgent ? "rounded-2xl border-l-4 border-primary bg-primary/5 p-5 md:p-8" : ""}`}>
      <h2 className="mb-4 text-2xl font-bold leading-snug text-accent">
        {number}. {heading}
      </h2>
      <div className="space-y-4">
        {paragraphs.map((text) => (
          <p key={text}>
            <LinkedText text={text} />
          </p>
        ))}
        {points.length > 0 && (
          <ul className="list-disc space-y-2.5 pl-6 marker:text-primary">
            {points.map((point) => (
              <li key={point.text} className="pl-1">
                {point.title && <strong className="font-bold text-slate-900">{point.title}: </strong>}
                <LinkedText text={point.text} />
              </li>
            ))}
          </ul>
        )}
        {after && (
          <p>
            <LinkedText text={after} />
          </p>
        )}
        {contact && <ClinicDetails />}
      </div>
    </section>
  );
}

/* Turns [words](/address) inside a text into a link. Other websites open in a new tab. */
function LinkedText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    const [, label, href] = link;
    if (href.startsWith("/")) {
      return (
        <Link key={i} href={href} className={textLink}>
          {label}
        </Link>
      );
    }
    return (
      <a key={i} href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className={`${textLink} [overflow-wrap:anywhere]`}>
        {label}
      </a>
    );
  });
}

function ClinicDetails() {
  return (
    <address className="rounded-2xl border border-slate-200 bg-slate-50 p-5 not-italic md:p-6">
      <p className="font-bold text-slate-900">{clinic.name}</p>
      <dl className="mt-3 space-y-2 text-base">
        <Detail label="Phone">
          {clinic.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className={`block w-fit ${textLink}`}>
              {phone.label}
            </a>
          ))}
        </Detail>
        <Detail label="WhatsApp">
          {clinic.whatsapps.map((whatsapp) => (
            <a key={whatsapp.href} href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={`block w-fit ${textLink}`}>
              {whatsapp.label}
            </a>
          ))}
        </Detail>
        <Detail label="Address">
          {clinic.addresses.map((address) => (
            <p key={address}>{address}</p>
          ))}
        </Detail>
      </dl>
    </address>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <dt className="w-24 shrink-0 text-slate-600">{label}</dt>
      <dd className="min-w-0 [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}
