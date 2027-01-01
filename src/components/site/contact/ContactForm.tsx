"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { clinic } from "@/lib/clinic";
import { contactSchema, type ContactMessage } from "@/lib/contactSchema";
import ClinicIcon from "../ClinicIcon";
import { generalTopics, treatmentTopics } from "./contactData";

type Field = keyof ContactMessage;
type Errors = Partial<Record<Field, string>>;

const empty: ContactMessage = { name: "", phone: "", email: "", topic: "", message: "" };

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const fieldStyle = `mt-2 block w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-500 ${focusRing}`;

/* FOR NOW there is no database, so nothing is saved here: the visitor sends the message to the clinic on WhatsApp.
   When the backend is ready, save the message in submit() instead of opening WhatsApp. */
function whatsappLink(data: ContactMessage) {
  const lines = [
    `Hello ${clinic.name}, I have a question.`,
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    ...(data.email ? [`Email: ${data.email}`] : []),
    `Topic: ${data.topic}`,
    "",
    data.message,
  ];
  return `${clinic.whatsapps[0].href}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function ContactForm() {
  const [values, setValues] = useState<ContactMessage>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);

  function set(name: Field, value: string) {
    setValues({ ...values, [name]: value });
    setLink(null);
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (result.success) {
      const url = whatsappLink(result.data);
      setErrors({});
      setLink(url);
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const found: Errors = {};
    for (const issue of result.error.issues) found[issue.path[0] as Field] ??= issue.message;
    setErrors(found);
    setLink(null);
    /* Take the visitor to the first field that needs fixing. */
    const first = [...(form.current?.elements ?? [])].find((element) => found[element.getAttribute("name") as Field]);
    (first as HTMLElement | undefined)?.focus();
  }

  /* The settings that every field shares. */
  const field = (name: Field, optional = false) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: (event: { target: { value: string } }) => set(name, event.target.value),
    "aria-required": !optional,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: `${fieldStyle} ${errors[name] ? "border-red-700" : "border-slate-400"}`,
  });

  return (
    <form ref={form} noValidate onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FieldBox name="name" label="Full Name" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Enter your name" {...field("name")} />
        </FieldBox>
        <FieldBox name="phone" label="Phone Number" error={errors.phone}>
          <input type="tel" autoComplete="tel" placeholder="0300 1234567" {...field("phone")} />
        </FieldBox>
        <FieldBox name="email" label="Email" optional error={errors.email}>
          <input type="email" autoComplete="email" placeholder="Enter your email" {...field("email", true)} />
        </FieldBox>
        <FieldBox name="topic" label="Topic" error={errors.topic}>
          <select {...field("topic")}>
            <option value="" disabled>
              Choose a topic
            </option>
            {generalTopics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
            <optgroup label="Treatments">
              {treatmentTopics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </optgroup>
          </select>
        </FieldBox>
      </div>
      <FieldBox name="message" label="Message" error={errors.message}>
        <textarea rows={7} placeholder="Write your question here" {...field("message")} />
      </FieldBox>

      <button
        type="submit"
        className={`flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-green-700 px-6 text-base font-bold text-white transition-colors hover:bg-green-800 ${focusRing}`}
      >
        <ClinicIcon name="whatsapp" size={20} />
        Send Message on WhatsApp
      </button>

      <div role="status">
        {link && (
          <p className="rounded-xl border border-green-700/30 bg-green-50 p-4 text-[15px] leading-relaxed text-slate-800">
            Your message is written and waiting in WhatsApp. Press send there to finish. If WhatsApp did not open,{" "}
            <a href={link} target="_blank" rel="noopener noreferrer" className={`rounded font-semibold text-accent underline underline-offset-2 ${focusRing}`}>
              open it here
            </a>
            .
          </p>
        )}
      </div>
      <p className="text-center text-sm leading-relaxed text-slate-600">By sending this message, you agree that our team may contact you about it.</p>
    </form>
  );
}

function FieldBox({ name, label, optional, error, children }: { name: Field; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="text-sm font-bold text-slate-900">
        {label} {optional ? <span className="font-normal text-slate-600">(optional)</span> : <span aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className="mt-2 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
