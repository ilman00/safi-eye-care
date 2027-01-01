"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { clinic } from "@/lib/clinic";
import { bookingDetailsSchema, type BookingDetails } from "@/lib/bookingSchema";

type Field = keyof BookingDetails;
type Errors = Partial<Record<Field, string>>;
type Props = {
  details: BookingDetails;
  onChange: (details: BookingDetails) => void;
  onBack: () => void;
  onDone: () => void;
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const fieldStyle = `mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-base text-slate-900 ${focusRing}`;
const textLink = `rounded font-semibold text-accent underline underline-offset-2 hover:text-primary ${focusRing}`;

export default function BookingDetailsForm({ details, onChange, onBack, onDone }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);

  const set = <Name extends Field>(name: Name, value: BookingDetails[Name]) => {
    onChange({ ...details, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = bookingDetailsSchema.safeParse(details);
    if (result.success) {
      onChange(result.data);
      onDone();
      return;
    }
    const found: Errors = {};
    for (const issue of result.error.issues) found[issue.path[0] as Field] ??= issue.message;
    setErrors(found);
    /* Take the visitor to the first field that needs fixing. */
    const first = [...(form.current?.elements ?? [])].find((element) => found[element.getAttribute("name") as Field]);
    (first as HTMLElement | undefined)?.focus();
  }

  const input = (name: Exclude<Field, "consent" | "notes">, label: string, optional: boolean, props: InputHTMLAttributes<HTMLInputElement>) => (
    <FieldBox name={name} label={label} optional={optional} error={errors[name]}>
      <input
        {...props}
        id={`booking-${name}`}
        name={name}
        value={details[name]}
        onChange={(event) => set(name, event.target.value)}
        aria-required={!optional}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `booking-${name}-error` : undefined}
        className={`${fieldStyle} ${errors[name] ? "border-red-700" : "border-slate-400"}`}
      />
    </FieldBox>
  );

  return (
    <form ref={form} noValidate onSubmit={submit} className="space-y-5">
      {input("name", "Full name", false, { type: "text", autoComplete: "name" })}
      <div className="grid gap-5 sm:grid-cols-2">
        {input("phone", "Phone number", false, { type: "tel", autoComplete: "tel", placeholder: "0300 1234567" })}
        {input("email", "Email address", true, { type: "email", autoComplete: "email" })}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">{input("age", "Patient age", true, { type: "text", inputMode: "numeric" })}</div>
      <FieldBox name="notes" label="Notes for the doctor" optional error={errors.notes}>
        <textarea
          id="booking-notes"
          name="notes"
          rows={4}
          value={details.notes}
          onChange={(event) => set("notes", event.target.value)}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "booking-notes-error" : undefined}
          className={`${fieldStyle} ${errors.notes ? "border-red-700" : "border-slate-400"}`}
        />
      </FieldBox>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="booking-consent"
            name="consent"
            type="checkbox"
            checked={details.consent}
            onChange={(event) => set("consent", event.target.checked)}
            aria-required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "booking-consent-error" : undefined}
            className={`mt-0.5 h-5 w-5 shrink-0 accent-accent ${focusRing}`}
          />
          <label htmlFor="booking-consent" className="text-sm leading-relaxed text-slate-600">
            I agree that {clinic.name} may contact me about this appointment. I have read the{" "}
            <Link href="/privacy-policy" target="_blank" className={textLink}>
              Privacy Policy
            </Link>{" "}
            and the{" "}
            <Link href="/medical-disclaimer" target="_blank" className={textLink}>
              Medical Disclaimer
            </Link>
            .
          </label>
        </div>
        <ErrorText name="consent" error={errors.consent} />
      </div>

      <div className="flex flex-col-reverse items-center gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
        <button type="button" onClick={onBack} className={`min-h-11 px-2 text-sm ${textLink}`}>
          ← Back
        </button>
        <button
          type="submit"
          className={`min-h-12 w-full rounded-xl bg-primary px-8 text-[15px] font-bold text-white transition-colors hover:bg-primary-dark sm:w-auto ${focusRing}`}
        >
          Review my request
        </button>
      </div>
    </form>
  );
}

function FieldBox({ name, label, optional, error, children }: { name: Field; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`booking-${name}`} className="text-sm font-semibold text-slate-900">
        {label} {optional && <span className="font-normal text-slate-600">(optional)</span>}
      </label>
      {children}
      <ErrorText name={name} error={error} />
    </div>
  );
}

function ErrorText({ name, error }: { name: Field; error?: string }) {
  if (!error) return null;
  return (
    <p id={`booking-${name}-error`} className="mt-2 text-sm font-medium text-red-700">
      {error}
    </p>
  );
}
