import Link from "next/link";
import type { ReactNode } from "react";
import { booking, clinic } from "@/lib/clinic";
import ClinicIcon, { type ClinicIconName } from "./ClinicIcon";

/* Placeholder content: replace when the client sends theirs. */
const content = {
  heading: "Ready to Take the Next Step Toward Better Eye Care?",
  text: "Book a consultation with the eye specialists at Safi Eye Care and get guidance based on your eye health and vision needs.",
  whatsappButton: "WhatsApp Us",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const contactLink = `block rounded py-1 transition-colors hover:text-white hover:underline ${focusRing}`;
const button = `inline-flex w-full items-center justify-center gap-2.5 rounded-xl py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-black/20 transition duration-200 motion-safe:hover:-translate-y-0.5 sm:w-64 ${focusRing}`;

export default function AppointmentSection() {
  return (
    <section id="appointment" aria-labelledby="appointment-title" className="scroll-mt-28 bg-accent px-4 py-12 text-white md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-12">
          <h2 id="appointment-title" className="mx-auto max-w-5xl text-balance text-3xl font-bold tracking-tight md:text-5xl md:leading-tight">
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">{content.text}</p>
        </div>

        <ul className="mb-10 grid grid-cols-2 gap-x-3 gap-y-8 md:mb-12 lg:grid-cols-4 lg:gap-6">
          <Detail icon="phone" title="Phone">
            {clinic.phones.map((phone) => (
              <a key={phone.href} href={phone.href} className={contactLink}>
                {phone.label}
              </a>
            ))}
          </Detail>
          <Detail icon="whatsapp" title="WhatsApp">
            {clinic.whatsapps.map((whatsapp) => (
              <a key={whatsapp.href} href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={contactLink}>
                {whatsapp.label}
              </a>
            ))}
          </Detail>
          <Detail icon="address" title="Clinic Address">
            {clinic.addresses.map((address) => (
              <p key={address} className="py-1">
                {address}
              </p>
            ))}
          </Detail>
          <Detail icon="clock" title="OPD Timings">
            <p className="py-1">
              {clinic.days}
              <br />
              {clinic.time}
            </p>
          </Detail>
        </ul>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href={booking.href} className={`${button} bg-primary hover:bg-primary-dark`}>
            <ClinicIcon name="calendar" size={18} />
            {booking.label}
          </Link>
          <a href={clinic.whatsapps[0].href} target="_blank" rel="noopener noreferrer" className={`${button} bg-green-700 hover:bg-green-800`}>
            <ClinicIcon name="whatsapp" size={18} />
            {content.whatsappButton}
          </a>
        </div>
      </div>
    </section>
  );
}

function Detail({ icon, title, children }: { icon: ClinicIconName; title: string; children: ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col items-center text-center">
      <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
        <ClinicIcon name={icon} size={24} />
      </span>
      <h3 className="mb-1 text-base font-semibold">{title}</h3>
      <div className="max-w-full text-[15px] text-white/80 [overflow-wrap:anywhere] md:text-base">{children}</div>
    </li>
  );
}
