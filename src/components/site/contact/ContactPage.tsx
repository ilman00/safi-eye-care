import Link from "next/link";
import type { ReactNode } from "react";
import { booking, clinic } from "@/lib/clinic";
import ClinicIcon, { type ClinicIconName } from "../ClinicIcon";
import ContactForm from "./ContactForm";
import { contactFaqs, locations } from "./contactData";

const content = {
  heading: "Get in Touch With Us",
  text: `Ask ${clinic.name} about a treatment, an appointment or your visit. Call us, message us on WhatsApp, or use the form below.`,
  formHeading: "Send Us a Message",
  formText: "This form is for questions. To choose a day and time for a visit, use the",
  formLink: "Book Appointment page",
  urgent: "Sudden loss of vision, severe eye pain or an eye injury? Do not wait for a reply. Call us or go to the nearest emergency department.",
  infoHeading: "Contact Information",
  socialHeading: "Follow Us",
  socialText: `See patient stories, eye care tips and updates from ${clinic.name} on our social channels.`,
  faqHeading: "Frequently Asked Questions",
  faqText: "Helpful things to know before you contact us or visit the clinic.",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const whiteFocusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const infoLink = `block w-fit rounded py-0.5 hover:text-white hover:underline ${whiteFocusRing}`;
const card = "min-w-0 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 md:rounded-[2.5rem] md:p-10";

const socialColors: Partial<Record<ClinicIconName, string>> = {
  facebook: "bg-[#1660cf] hover:bg-[#124fab]",
  instagram: "bg-gradient-to-r from-[#833ab4] to-[#d0215f] hover:from-[#6d2f97] hover:to-[#b01b50]",
  tiktok: "bg-black hover:bg-zinc-800",
  youtube: "bg-[#cc0000] hover:bg-[#a80000]",
};

export default function ContactPage() {
  const firstMap = locations.find((location) => location.mapSearch)?.mapSearch;

  return (
    <main className="bg-slate-50 px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-14">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-6xl md:leading-tight">{content.heading}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">{content.text}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="contact-form-title" className={card}>
            <h2 id="contact-form-title" className="text-2xl font-bold text-accent">
              {content.formHeading}
            </h2>
            <p className="mb-8 mt-2 leading-relaxed text-slate-700">
              {content.formText}{" "}
              <Link href={booking.href} className={`rounded font-semibold text-primary underline underline-offset-2 hover:text-primary-dark ${focusRing}`}>
                {content.formLink}
              </Link>
              .
            </p>
            <ContactForm />
            <p className="mt-6 rounded-2xl bg-primary/5 p-4 text-[15px] leading-relaxed text-slate-800">{content.urgent}</p>
          </section>

          <div className="flex min-w-0 flex-col gap-8">
            <section
              aria-labelledby="contact-info-title"
              className="relative flex flex-1 flex-col overflow-hidden rounded-[2rem] bg-accent p-6 text-white shadow-xl shadow-accent/20 md:rounded-[2.5rem] md:p-10"
            >
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <h2 id="contact-info-title" className="relative text-2xl font-bold">
                {content.infoHeading}
              </h2>
              <ul className="relative mb-10 mt-8 space-y-7">
                <Info icon="phone" title="Call Us">
                  {clinic.phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className={infoLink}>
                      {phone.label}
                    </a>
                  ))}
                </Info>
                <Info icon="whatsapp" title="WhatsApp">
                  {clinic.whatsapps.map((whatsapp) => (
                    <a key={whatsapp.href} href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={infoLink}>
                      {whatsapp.label}
                    </a>
                  ))}
                </Info>
                <Info icon="address" title={clinic.addresses.length > 1 ? "Our Locations" : "Our Location"}>
                  {clinic.addresses.map((address) => (
                    <p key={address} className="py-0.5">
                      {address}
                    </p>
                  ))}
                </Info>
                <Info icon="clock" title="OPD Timings">
                  <p>{clinic.days}</p>
                  <p>{clinic.time}</p>
                </Info>
              </ul>
              {/* Without a real address yet, the button goes down to the map area. */}
              <a
                href={firstMap ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(firstMap)}` : "#clinic-map"}
                {...(firstMap && { target: "_blank", rel: "noopener noreferrer" })}
                className={`relative mt-auto flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-white px-6 font-bold text-accent transition-colors hover:bg-slate-100 ${whiteFocusRing}`}
              >
                <ClinicIcon name="address" size={20} />
                Get Directions
              </a>
            </section>

            <section aria-labelledby="contact-social-title" className={card}>
              <h2 id="contact-social-title" className="text-xl font-bold text-accent">
                {content.socialHeading}
              </h2>
              <p className="mb-6 mt-2 leading-relaxed text-slate-700">{content.socialText}</p>
              <ul className="grid grid-cols-2 gap-3 md:gap-4">
                {clinic.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex min-h-13 items-center justify-center gap-2 rounded-xl px-2 text-sm font-bold text-white transition-colors ${socialColors[social.icon] ?? "bg-accent"} ${focusRing}`}
                    >
                      <ClinicIcon name={social.icon} size={18} />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section id="clinic-map" aria-label="Map" className={`mt-8 grid scroll-mt-32 gap-8 md:mt-14 ${locations.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {locations.map((location) => (
            <ClinicMap key={location.name} {...location} />
          ))}
        </section>

        <Faqs />
      </div>
    </main>
  );
}

function Info({ icon, title, children }: { icon: ClinicIconName; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
        <ClinicIcon name={icon} size={18} />
      </span>
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <h3 className="mb-1 font-bold">{title}</h3>
        <div className="text-[15px] leading-relaxed text-white/90">{children}</div>
      </div>
    </li>
  );
}

/* Google's map, or a drawing until the address is known. */
function ClinicMap({ name, mapSearch }: { name: string; mapSearch: string | null }) {
  return (
    <div className="relative h-80 overflow-hidden rounded-[2rem] border-8 border-white bg-slate-100 shadow-xl shadow-slate-200 md:h-[500px] md:rounded-[2.5rem]">
      {mapSearch ? (
        <iframe
          src={`https://www.google.com/maps?q=${encodeURIComponent(mapSearch)}&z=15&output=embed`}
          title={`Map: ${name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <>
          <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
            <path d="M0 0h360v170H0ZM820 330h380v170H820Z" className="fill-green-100" />
            <path d="M0 400C250 340 330 470 560 420S900 220 1200 250" className="fill-none stroke-sky-200" strokeWidth="38" />
            <path d="M-20 200 1220 110M380-20 460 520M780-20 740 520M-20 320 1220 400M1020-20 1060 520M160-20 130 520" className="fill-none stroke-white" strokeWidth="18" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg">
              <ClinicIcon name="address" size={30} />
            </span>
            <p className="rounded-xl bg-white px-5 py-3 font-semibold text-slate-700 shadow">The clinic&apos;s map goes here</p>
          </div>
        </>
      )}
    </div>
  );
}

function Faqs() {
  return (
    <section aria-labelledby="contact-faq-title" className="mx-auto max-w-4xl pt-14 md:pt-20">
      <h2 id="contact-faq-title" className="text-balance text-center text-3xl font-extrabold tracking-tight text-accent md:text-5xl">
        {content.faqHeading}
      </h2>
      <p className="mx-auto mb-8 mt-4 max-w-2xl text-center text-base leading-relaxed text-slate-700 md:text-lg">{content.faqText}</p>
      <div className="space-y-4">
        {contactFaqs.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md open:shadow-md">
            <summary
              className={`flex cursor-pointer list-none items-center gap-4 rounded-2xl p-4 font-bold leading-snug text-slate-900 hover:text-primary md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                <Icon path="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4" />
              </span>
              <span className="flex-1">{item.question}</span>
              <Icon path="m6 9 6 6 6-6" className="shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="px-4 pb-5 leading-relaxed text-slate-600 md:pl-[4.5rem] md:pr-12">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* Decorative: always put text next to an icon. */
function Icon({ path, className }: { path: string; className?: string }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  );
}
