import Image from "next/image";
import { clinic } from "@/lib/clinic";
import { careersEmail, jobs, openApplication, type Job } from "./careersData";

/* Draft content: replace when the client sends theirs. The jobs and the email address are in careersData.ts. */
const content = {
  heading: { before: "Eye Care Careers &", highlight: `Medical Jobs at ${clinic.name}` },
  text: `Join ${clinic.name} and build your career in modern eye care. Work with experienced professionals and learn to use advanced diagnostic, laser and surgical technology.`,
  heroButton: "View Open Positions",
  /* Stock photo from Pexels, until the clinic sends its own. */
  heroPhoto: "/careers/careers-hero.jpg",

  reasonsHeading: "Why Build Your Career With Us?",
  reasons: [
    { icon: "person", title: "Professional Growth", text: "Learn from experienced eye care professionals and build practical skills every day." },
    { icon: "microscope", title: "Modern Technology", text: "Work with the diagnostic, laser and surgical equipment used in modern eye care." },
    { icon: "team", title: "Supportive Team", text: "Join a respectful workplace where people help each other and good work is noticed." },
    { icon: "growth", title: "Career Development", text: "Take on more responsibility as your experience and your training grow." },
  ] satisfies { icon: IconName; title: string; text: string }[],

  openingsHeading: "Current Openings",
  openingsText: "We are looking for people who care about patients and take pride in their work.",
  applyButton: "Apply Now",

  cultureHeading: "Our Work Culture",
  cultureText: `At ${clinic.name}, we work as one team, keep learning, and put the patient first in every decision.`,
  /* Stock photo from Pexels, until the clinic sends its own. */
  culturePhoto: { src: "/careers/work-culture.jpg", alt: "A doctor talking with a patient at a desk" },
  culture: [
    { icon: "heart", title: "Ethical Medical Practice", text: "We are honest with patients and recommend only the treatment they need." },
    { icon: "person", title: "Patient-Centered Care", text: "Everyone, from reception to the operation theatre, treats patients with kindness and respect." },
    { icon: "team", title: "Respectful Teamwork", text: "Doctors, technicians and office staff listen to and support each other." },
    { icon: "spark", title: "Continuous Improvement", text: "We keep learning new skills and look for better ways to care for our patients." },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function CareersPage() {
  return (
    <main className="bg-slate-50">
      <Hero />
      <Reasons />
      <Openings />
      <Culture />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0d1030] px-4 py-16 md:px-6 md:py-24">
      <Image src={content.heroPhoto} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[70%_top]" />
      <div className="absolute inset-0 -z-10 bg-[#0d1030]/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0d1030]/95 lg:via-[#0d1030]/75 lg:to-[#0d1030]/10" />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl md:leading-[1.1]">
            {content.heading.before} <span className="text-red-400">{content.heading.highlight}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-100 md:text-xl md:leading-relaxed lg:mx-0">{content.text}</p>
          <a
            href="#openings"
            className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 font-bold text-white shadow-xl shadow-black/20 transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {content.heroButton}
            <Icon name="down" size={20} className="transition-transform motion-safe:group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section aria-labelledby="reasons-title" className="px-4 pt-12 md:px-6 md:pt-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="reasons-title" className="text-balance text-center text-3xl font-extrabold tracking-tight text-accent md:text-4xl">
          {content.reasonsHeading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-4">
          {content.reasons.map((reason) => (
            <li
              key={reason.title}
              className="flex flex-col items-center rounded-3xl border border-slate-100 bg-white p-6 text-center shadow-xl shadow-slate-200/70 transition-transform duration-300 motion-safe:hover:-translate-y-1"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon name={reason.icon} size={28} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{reason.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Openings() {
  return (
    <section id="openings" aria-labelledby="openings-title" className="scroll-mt-20 px-4 pt-14 md:px-6 md:pt-20 lg:scroll-mt-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="openings-title" className="text-center text-3xl font-extrabold tracking-tight text-accent md:text-4xl">
          {content.openingsHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-center leading-relaxed text-slate-700">{content.openingsText}</p>
        <ul className="mt-8 space-y-5 md:mt-12 md:space-y-6">
          {[...jobs, openApplication].map((job) => (
            <JobCard key={job.title} job={job} />
          ))}
        </ul>
        {/* For visitors whose device has no email app, where the Apply button does nothing. */}
        <p className="mt-8 text-center leading-relaxed text-slate-700">
          You can also send your CV to{" "}
          <a href={`mailto:${careersEmail}`} className={`rounded font-semibold text-accent underline underline-offset-2 [overflow-wrap:anywhere] hover:text-primary ${focusRing}`}>
            {careersEmail}
          </a>
          . Please write the job title in the subject.
        </p>
      </div>
    </section>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <li className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/50 transition-shadow hover:shadow-xl md:flex-row md:items-center md:p-8">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-extrabold leading-tight text-slate-900">{job.title}</h3>
          <span className="rounded-full bg-accent/10 px-4 py-1.5 text-xs font-bold text-accent">{job.type}</span>
          {job.sample && <span className="rounded-md border border-dashed border-amber-500 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-900">Sample job</span>}
        </div>
        <ul className="mt-4 flex flex-col gap-x-8 gap-y-2 text-[15px] font-medium text-slate-700 md:flex-row md:flex-wrap">
          <li className="flex items-center gap-3">
            <Icon name="location" size={18} className="shrink-0 text-primary" />
            <span className="sr-only">Location:</span>
            {job.location}
          </li>
          <li className="flex items-center gap-3">
            <Icon name="education" size={20} className="shrink-0 text-primary" />
            <span className="sr-only">Requirements:</span>
            {job.requirements}
          </li>
        </ul>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-slate-700">{job.description}</p>
      </div>
      <a
        href={applyLink(job)}
        className={`inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-primary px-7 py-3.5 font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-primary-dark ${focusRing}`}
      >
        {content.applyButton}
        <span className="sr-only"> by email: {job.title}</span>
        <Icon name="send" size={18} />
      </a>
    </li>
  );
}

/* Opens the visitor's email app with the subject and a short message filled in. The visitor attaches the CV there. */
function applyLink(job: Job) {
  const open = job === openApplication;
  const subject = open ? "Job Application" : `Job Application - ${job.title}`;
  const message = [
    `Hello ${clinic.name},`,
    "",
    open ? "I would like to work with you. My CV is attached." : `I would like to apply for this position: ${job.title}. My CV is attached.`,
    "",
    "Name:",
    "Phone:",
  ].join("\r\n");
  return `mailto:${careersEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

function Culture() {
  return (
    <section aria-labelledby="culture-title" className="px-4 py-14 md:px-6 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="group relative h-80 overflow-hidden rounded-[2rem] bg-slate-200 shadow-2xl shadow-slate-300/70 md:h-[550px] md:rounded-[2.5rem]">
          <Image
            src={content.culturePhoto.src}
            alt={content.culturePhoto.alt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        </div>
        <div>
          <h2 id="culture-title" className="text-3xl font-extrabold tracking-tight text-accent md:text-5xl">
            {content.cultureHeading}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">{content.cultureText}</p>
          <ul className="mt-8 space-y-7">
            {content.culture.map((value) => (
              <li key={value.title} className="flex gap-4">
                <Icon name={value.icon} size={24} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{value.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{value.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const iconPaths = {
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  microscope: "M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",
  team: "M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9",
  growth: "m22 7-8.5 8.5-5-5L2 17M16 7h6v6",
  heart: "M12 21S3 15 3 8.5A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 9 1.9C21 15 12 21 12 21Z",
  spark: "m11 3 2.2 5.8L19 11l-5.8 2.2L11 19l-2.2-5.8L3 11l5.8-2.2L11 3ZM19 16v5M16.5 18.5h5",
  location: "M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  education: "m2 9 10-5 10 5-10 5L2 9ZM6 11.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z",
  down: "M12 5v14M5 12l7 7 7-7",
};

type IconName = keyof typeof iconPaths;

/* Decorative: always put text next to an icon. */
function Icon({ name, size, className }: { name: IconName; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={iconPaths[name]} />
    </svg>
  );
}
