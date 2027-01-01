import Image from "next/image";
import Link from "next/link";
import { booking, clinic } from "@/lib/clinic";
import { googleReviewsUrl, reviews, type Review } from "./reviewData";

/* Draft content: replace when the client sends theirs.
   The reviews come from reviewsData.ts, the same list the home page uses. */
const content = {
  heading: { before: "Our Patients'", highlight: "Reviews", after: "and Experiences" },
  text: "Choosing where to have your eyes treated is a big decision. Read how patients describe their visits to Safi Eye Care, from a first eye test to laser treatment and surgery.",
  chips: [
    { icon: "star", label: "Reviews from our own patients" },
    { icon: "shield", label: "Shared with their permission" },
    { icon: "eye", label: "Laser, cataract and retina care" },
  ] satisfies IconLabel[],
  note: "Every eye is different, so one patient's result does not predict another's. The doctor will tell you what you can expect after examining your eyes.",
  googleButton: "View All Google Reviews",
  valuesText: "At Safi Eye Care, every treatment starts with a full eye examination and a clear explanation of your options.",
  values: [
    { icon: "technology", label: "Advanced Technology" },
    { icon: "doctor", label: "Experienced Doctors" },
    { icon: "heart", label: "Patient-Focused Care" },
    { icon: "person", label: "Personalized Care" },
  ] satisfies IconLabel[],
  faqHeading: "Frequently Asked Questions",
  faqText: "Short answers about our patient reviews, recovery and choosing where to have your eyes treated.",
  faqs: [
    {
      question: "Are these reviews from real patients?",
      answer: "Yes. We only publish reviews from people who were treated at Safi Eye Care, and only with their permission.",
    },
    {
      question: "Will my result be the same as another patient's?",
      answer: "Not always. Your result depends on your eye health, your prescription, your age and the treatment you have. The doctor will explain what is realistic for you after an examination.",
    },
    {
      question: "How soon do patients recover after laser eye surgery?",
      answer: "It depends on the procedure. After SMILE or LASIK, many people see well within a day or two. PRK takes longer, often a week or more. Vision can keep changing for some weeks, and the doctor will tell you when you can drive and work again.",
    },
    {
      question: "What should I consider when choosing an eye clinic?",
      answer: "Look at the doctor's qualifications and experience, how thorough the examination is, which equipment is used, how clearly the risks are explained, and what follow-up care you get.",
    },
    {
      question: "How can I share my own experience?",
      answer: "Tell our staff at your next visit or send us a WhatsApp message. We will ask for your permission before we publish your words or your photo.",
    },
  ],
  bookingHeading: "Thinking About an Eye Treatment?",
  bookingText: "Talk to our eye specialists and find out which treatment may be right for your eyes and vision needs.",
  bookingButton: "Book a Consultation",
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function TestimonialsPage() {
  const { heading } = content;
  return (
    <main className="bg-white">
      <section className="px-4 py-12 text-center md:px-6 md:pb-8 md:pt-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-6xl md:leading-tight">
            {heading.before} <span className="text-primary">{heading.highlight}</span> {heading.after}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-700 md:text-xl md:leading-relaxed">{content.text}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {content.chips.map((chip) => (
              <li key={chip.label} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-[13px] font-semibold text-slate-700">
                <Icon name={chip.icon} size={16} className="shrink-0 text-primary" />
                {chip.label}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">{content.note}</p>
        </div>
      </section>

      {reviews.length > 0 && (
        <section aria-label="Patient reviews" className="px-4 pb-12 md:px-6 md:pt-6">
          <ul className="mx-auto flex max-w-6xl flex-col gap-6 md:gap-8">
            {reviews.map((review, i) => (
              <li key={i}>
                <ReviewRow review={review} pictureRight={i % 2 === 1} />
              </li>
            ))}
          </ul>
          {googleReviewsUrl && (
            <div className="mt-10 text-center">
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center rounded-full border-2 border-primary px-8 py-3.5 text-[15px] font-bold text-primary transition-colors hover:bg-primary hover:text-white sm:w-auto ${focusRing}`}
              >
                {content.googleButton}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          )}
        </section>
      )}

      <Values />
      <Faqs />
      <BookingBand />
    </main>
  );
}

/* Picture on one side and the review on the other. The sides swap on every second row. */
function ReviewRow({ review, pictureRight }: { review: Review; pictureRight: boolean }) {
  return (
    <article className={`group flex flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-md shadow-slate-200/60 ${pictureRight ? "md:flex-row-reverse" : "md:flex-row"}`}>
      <Picture review={review} />

      <div className="flex min-w-0 flex-col justify-center p-6 md:min-h-[310px] md:w-[55%] md:p-10">
        <h2 className="text-lg font-extrabold text-slate-900 [overflow-wrap:anywhere] md:text-xl">
          {review.name}
          {review.age && <span className="font-normal text-slate-500">, {review.age}</span>}
        </h2>
        {review.treatment && (
          <p className="mt-2 w-fit rounded-full bg-primary/5 px-3 py-1 text-xs font-bold text-primary-dark">{review.treatment}</p>
        )}
        <Stars rating={review.rating} />
        <blockquote className="mt-3 text-[15px] font-medium leading-relaxed text-slate-700 md:text-base md:leading-relaxed">&ldquo;{review.text}&rdquo;</blockquote>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
          {review.sample ? (
            <span className="rounded-md border border-dashed border-amber-500 bg-amber-50 px-2 py-1 font-bold text-amber-900">Sample review</span>
          ) : (
            <span className="flex items-center gap-2 font-bold text-emerald-700">
              <Icon name="check" size={16} />
              {clinic.name} patient
            </span>
          )}
          {review.date && (
            <time dateTime={review.date} className="text-slate-500">
              {new Date(review.date).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}
            </time>
          )}
        </div>
      </div>
    </article>
  );
}

/* Shows the patient's photo. Without one: a drawing for a sample, or the initials for a real patient. */
function Picture({ review }: { review: Review }) {
  const initials = review.name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  return (
    <div className={`relative flex h-64 shrink-0 items-center justify-center overflow-hidden md:h-auto md:w-[45%] ${review.sample ? "bg-slate-200" : "bg-accent"}`}>
      {review.photo ? (
        <Image
          src={review.photo}
          alt={`Photo of ${review.name}`}
          fill
          sizes="(min-width: 1152px) 518px, (min-width: 768px) 45vw, 100vw"
          className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
        />
      ) : review.sample ? (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full bg-gradient-to-b from-slate-100 to-slate-300 text-accent/25">
          <circle cx="200" cy="105" r="48" fill="currentColor" />
          <path d="M92 260c0-55 45-92 108-92s108 37 108 92Z" fill="currentColor" />
        </svg>
      ) : (
        <span aria-hidden="true" className="flex h-32 w-32 items-center justify-center rounded-full border border-white/30 bg-white/10 text-5xl font-bold text-white">
          {initials}
        </span>
      )}
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="mt-3 flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={star <= rating ? "text-amber-400" : "text-slate-200"}>
          <path d={iconPaths.star} />
        </svg>
      ))}
    </div>
  );
}

function Values() {
  return (
    <section aria-label={`Why patients choose ${clinic.name}`} className="px-4 pb-12 md:px-6">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-slate-50 px-5 py-10 shadow-lg shadow-slate-200/60 md:p-16">
        <p className="mx-auto max-w-3xl text-balance text-center text-lg font-semibold leading-relaxed text-slate-800 md:text-xl md:leading-relaxed">{content.valuesText}</p>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-12">
          {content.values.map((value) => (
            <li key={value.label} className="group flex flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-primary shadow-lg shadow-slate-200 transition duration-300 group-hover:shadow-xl motion-safe:group-hover:scale-110">
                <Icon name={value.icon} size={28} />
              </span>
              <span className="mt-4 text-sm font-semibold text-slate-800 md:text-base">{value.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faqs() {
  return (
    <section aria-labelledby="testimonials-faq-title" className="px-4 pb-12 md:px-6">
      <div className="mx-auto max-w-4xl">
        <h2 id="testimonials-faq-title" className="text-balance text-center text-3xl font-extrabold tracking-tight text-accent md:text-5xl">
          {content.faqHeading}
        </h2>
        <p className="mx-auto mb-8 mt-4 max-w-2xl text-center text-base leading-relaxed text-slate-700 md:text-lg">{content.faqText}</p>
        <div className="space-y-4">
          {content.faqs.map((item) => (
            <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md open:shadow-md">
              <summary
                className={`flex cursor-pointer list-none items-center gap-4 rounded-2xl p-4 font-bold leading-snug text-slate-900 hover:text-primary md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Icon name="shield" size={20} />
                </span>
                <span className="flex-1">{item.question}</span>
                <Icon name="chevron" size={20} className="shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-5 leading-relaxed text-slate-600 md:pl-[4.5rem] md:pr-12">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingBand() {
  return (
    <section aria-labelledby="testimonials-booking-title" className="px-4 pb-16 md:px-6 md:pb-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl bg-accent px-6 py-8 text-center md:flex-row md:p-10 md:text-left">
        <div>
          <h2 id="testimonials-booking-title" className="text-balance text-2xl font-extrabold text-white md:text-3xl">
            {content.bookingHeading}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/90 md:text-base">{content.bookingText}</p>
        </div>
        <Link
          href={booking.href}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-bold text-accent transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {content.bookingButton}
          <Icon name="arrow" size={18} />
        </Link>
      </div>
    </section>
  );
}

const iconPaths = {
  star: "m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2l-5-4.9 6.9-1L12 2Z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  technology: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM10 10h4v4h-4ZM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  doctor: "M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v2a5 5 0 0 0 10 0v-2M21 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  heart: "M12 21S3 15 3 8.5A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 9 1.9C21 15 12 21 12 21Z",
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 12l3 3 5-6",
  chevron: "m6 9 6 6 6-6",
  arrow: "M7 17 17 7M7 7h10v10",
};

type IconLabel = { icon: keyof typeof iconPaths; label: string };

/* Decorative: always put text next to an icon. */
function Icon({ name, size, className }: { name: keyof typeof iconPaths; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={iconPaths[name]} />
    </svg>
  );
}
