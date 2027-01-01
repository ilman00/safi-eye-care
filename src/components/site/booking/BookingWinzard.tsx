"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { clinic } from "@/lib/clinic";
import type { BookingDetails } from "@/lib/bookingSchema";
import ClinicIcon from "../ClinicIcon";
import BookingCalendar from "./BookingCalander";
import BookingDetailsForm from "./BookingDetailsForm";
import { bookingDoctors, formatDay, formatTime, pakistanNow, timesFor } from "./bookingData";

const steps = ["Select", "Details", "Confirm"];
const noPreference = "none";
const emptyDetails: BookingDetails = { name: "", phone: "", email: "", age: "", notes: "", consent: false };

const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const cardTitle = "text-xl font-bold text-accent md:text-[22px]";
const backLink = `min-h-11 rounded px-2 text-sm font-semibold text-accent underline underline-offset-2 hover:text-primary ${focusRing}`;

/* The time is read in the browser, and checked again every 30 seconds so that past times disappear. */
function subscribeToClock(update: () => void) {
  const timer = setInterval(update, 30_000);
  return () => clearInterval(timer);
}

export default function BookingWizard() {
  const now = useSyncExternalStore(subscribeToClock, pakistanNow, () => null);
  const [step, setStep] = useState(1);
  const [doctorId, setDoctorId] = useState("");
  const [month, setMonth] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState(emptyDetails);

  const doctor = bookingDoctors.find((item) => item.id === doctorId);
  const doctorName = doctor?.name ?? "First available doctor";
  const times = now && day && doctorId ? timesFor(day, now) : [];
  const chosenTime = time && times.includes(time) ? time : null;
  const expired = Boolean(time && doctorId) && !chosenTime;
  /* If the chosen time passes while the form is open, go back to choosing a time. */
  const current = chosenTime ? step : 1;

  /* Move to the heading of the new step, so keyboard and screen reader users do not lose their place. */
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(1);
  useEffect(() => {
    if (lastStep.current === current) return;
    lastStep.current = current;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, [current]);

  const summary: [string, string][] =
    day && chosenTime
      ? [
          ["Doctor", doctorName],
          ["Date", formatDay(day)],
          ["Time", `${formatTime(chosenTime)} (PKT)`],
        ]
      : [];

  return (
    <div className="mt-10 md:mt-14">
      <Progress current={current} />

      {current === 1 && (
        <div className="mt-8 space-y-6 md:space-y-8">
          <section aria-labelledby="booking-doctor-title" className={card}>
            <h2 ref={heading} tabIndex={-1} id="booking-doctor-title" className={`${cardTitle} outline-none`}>
              Who would you like to see?
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6">
              <div className="relative mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-slate-500">
                {doctor?.photo ? <Image src={doctor.photo} alt="" fill sizes="96px" className="object-cover object-top" /> : <Stethoscope />}
              </div>
              <div className="min-w-0">
                <label htmlFor="booking-doctor" className="text-sm font-semibold text-slate-900">
                  Doctor
                </label>
                <div className="relative mt-2">
                  <select
                    id="booking-doctor"
                    value={doctor ? doctorId : ""}
                    onChange={(event) => setDoctorId(event.target.value)}
                    className={`h-12 w-full appearance-none truncate rounded-lg border border-slate-400 bg-white pl-4 pr-11 text-base text-slate-900 ${focusRing}`}
                  >
                    <option value="">Choose a doctor</option>
                    {bookingDoctors.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}, {item.title}
                      </option>
                    ))}
                  </select>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
                <label className="mt-3 flex w-fit items-start gap-3 py-1 text-sm leading-relaxed text-slate-600">
                  <input
                    type="checkbox"
                    checked={doctorId === noPreference}
                    onChange={(event) => setDoctorId(event.target.checked ? noPreference : "")}
                    className={`mt-0.5 h-5 w-5 shrink-0 accent-accent ${focusRing}`}
                  />
                  No preference. Match me with the first available doctor.
                </label>
              </div>
            </div>
          </section>

          <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
            <section aria-labelledby="booking-day-title" className={card}>
              <h2 id="booking-day-title" className="mb-3 text-lg font-bold text-accent">
                Pick a day
              </h2>
              <BookingCalendar now={now} month={month} day={day} onMonth={setMonth} onDay={setDay} />
            </section>

            <section aria-labelledby="booking-time-title" className={`${card} flex flex-col`}>
              <h2 id="booking-time-title" className="text-lg font-bold text-accent">
                Pick a time
              </h2>
              {expired && (
                <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                  The time you chose is not open on this day. Please pick another time.
                </p>
              )}
              {!day || !doctorId ? (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {doctorId ? "Pick a day to see the times." : day ? "Choose a doctor (or “No preference”) to see the times." : "Choose a doctor (or “No preference”) and a day to see the times."}
                </p>
              ) : (
                <>
                  <p className="mt-1 text-sm text-slate-600">{formatDay(day)}</p>
                  <div role="group" aria-label="Appointment times" className="mb-6 mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {times.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={slot === chosenTime}
                        onClick={() => setTime(slot)}
                        className={`min-h-11 rounded-full border px-3 text-sm transition-colors ${focusRing} ${
                          slot === chosenTime ? "border-accent bg-accent font-bold text-white" : "border-slate-300 bg-white font-medium text-slate-900 hover:border-accent"
                        }`}
                      >
                        {formatTime(slot)}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {day && chosenTime && (
                <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-auto">
                  <p className="text-sm leading-relaxed text-slate-600">
                    <span className="block font-semibold text-slate-900">{doctorName}</span>
                    {formatDay(day)}, {formatTime(chosenTime)}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className={`min-h-12 shrink-0 rounded-xl bg-primary px-6 text-[15px] font-bold text-white transition-colors hover:bg-primary-dark ${focusRing}`}
                  >
                    Continue to details
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {current === 2 && (
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:gap-8 lg:grid-cols-[7fr_5fr] lg:items-start">
          <section aria-labelledby="booking-details-title" className={`${card} sm:p-8`}>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Patient details</p>
            <h2 ref={heading} tabIndex={-1} id="booking-details-title" className={`mt-2 ${cardTitle} outline-none`}>
              Who is this appointment for?
            </h2>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-slate-600">Use the patient&apos;s own name, and a phone number where we can reach you to confirm.</p>
            <BookingDetailsForm details={details} onChange={setDetails} onBack={() => setStep(1)} onDone={() => setStep(3)} />
          </section>
          <section aria-labelledby="booking-summary-title" className={`${card} lg:sticky lg:top-32`}>
            <h2 id="booking-summary-title" className="mb-4 font-bold text-accent">
              Your appointment
            </h2>
            <Summary rows={summary} />
            <button type="button" onClick={() => setStep(1)} className={`mt-3 ${backLink} -ml-2`}>
              ← Change date or time
            </button>
          </section>
        </div>
      )}

      {current === 3 && <Confirm heading={heading} appointment={summary} details={details} onBack={() => setStep(2)} />}
    </div>
  );
}

/* FOR NOW there is no database, so nothing is saved here: the patient sends the request to the clinic on WhatsApp.
   When the backend is ready, replace the WhatsApp button with one that saves the booking. */
function Confirm({ heading, appointment, details, onBack }: { heading: RefObject<HTMLHeadingElement | null>; appointment: [string, string][]; details: BookingDetails; onBack: () => void }) {
  const patient: [string, string][] = [
    ["Patient", details.name],
    ["Phone", details.phone],
    ["Email", details.email],
    ["Age", details.age],
    ["Notes", details.notes],
  ];
  const rows = [...appointment, ...patient.filter(([, value]) => value)];
  const message = [`Assalam o Alaikum, I would like to request an appointment at ${clinic.name}.`, "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n");

  return (
    <div className="mx-auto mt-8 max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <ClinicIcon name="calendar" size={28} />
        </span>
        <h2 ref={heading} tabIndex={-1} className="mt-5 text-3xl font-extrabold tracking-tight text-accent outline-none md:text-4xl">
          One Last Step
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600">Check your request, then send it to us on WhatsApp. Your appointment is booked only after our team confirms it.</p>
      </div>

      <div className="mt-8 grid gap-6 md:gap-8 lg:grid-cols-2 lg:items-start">
        <section aria-labelledby="booking-request-title" className={card}>
          <h3 id="booking-request-title" className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-primary">
            Your request
          </h3>
          <Summary rows={rows} />
        </section>
        <div>
          <section aria-labelledby="booking-next-title" className="rounded-2xl border-l-4 border-accent bg-accent/5 p-5 sm:p-6">
            <h3 id="booking-next-title" className="font-bold text-accent">
              What happens next
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              <li>The button below opens WhatsApp with your request already written.</li>
              <li>Press send in WhatsApp.</li>
              <li>Our team replies to confirm the time, or to offer the nearest free one.</li>
            </ol>
          </section>
          <a
            href={`${clinic.whatsapps[0].href}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 text-[15px] font-bold text-white transition-colors hover:bg-green-800 ${focusRing}`}
          >
            <ClinicIcon name="whatsapp" size={20} />
            Send request on WhatsApp
          </a>
          <p className="mt-4 text-center text-sm text-slate-600">
            No WhatsApp? Call us on{" "}
            <a href={clinic.phones[0].href} className={`whitespace-nowrap rounded font-semibold text-accent underline underline-offset-2 hover:text-primary ${focusRing}`}>
              {clinic.phones[0].label}
            </a>
          </p>
          <div className="mt-2 text-center">
            <button type="button" onClick={onBack} className={backLink}>
              ← Change my details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Progress({ current }: { current: number }) {
  return (
    <ol aria-label="Booking progress" className="flex items-start justify-center">
      {steps.map((name, index) => {
        const number = index + 1;
        const done = number < current;
        const active = number === current;
        return (
          <li key={name} aria-current={active ? "step" : undefined} className="flex items-start">
            {index > 0 && <span aria-hidden="true" className={`mx-2 mt-4 h-px w-8 sm:mx-3 sm:w-14 ${number <= current ? "bg-accent" : "bg-slate-300"}`} />}
            <span className="flex w-16 flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  active ? "bg-primary text-white ring-4 ring-primary/15" : done ? "bg-accent text-white" : "bg-white text-slate-600 ring-1 ring-slate-300"
                }`}
              >
                {done ? "✓" : number}
              </span>
              <span className={`text-sm ${active ? "font-bold text-slate-900" : "text-slate-600"}`}>
                {name}
                {done && <span className="sr-only"> (done)</span>}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Summary({ rows }: { rows: [string, string][] }): ReactNode {
  return (
    <dl className="divide-y divide-slate-200 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex gap-4 py-3 first:pt-0">
          <dt className="w-16 shrink-0 text-slate-600">{label}</dt>
          <dd className="min-w-0 whitespace-pre-line font-semibold text-slate-900 [overflow-wrap:anywhere]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Stethoscope() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 3H4a1 1 0 0 0-1 1v5a5 5 0 0 0 10 0V4a1 1 0 0 0-1-1h-1M8 14v2a5 5 0 0 0 10 0v-3M20 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
    </svg>
  );
}
