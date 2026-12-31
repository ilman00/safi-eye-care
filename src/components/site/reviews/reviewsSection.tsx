import Image from "next/image";
import { getVisibleVideos } from "../videos/videosData";
import { googleReviewsUrl, reviews, type Review } from "./reviewData";

/* Placeholder content: replace when the client sends theirs. */
const content = {
  heading: "What Our Patients Say",
  text: "Read what patients have shared about their visits to Safi Eye Care, from eye tests to laser treatment and surgery.",
  button: "View All Google Reviews",
};

export default function ReviewsSection() {
  if (reviews.length === 0) return null;

  /* The section above is grey when the videos are hidden and white when they show. Use the other color here. */
  const background = getVisibleVideos().length > 0 ? "bg-slate-50" : "bg-white";

  return (
    <section id="reviews" aria-labelledby="reviews-title" className={`scroll-mt-28 px-4 py-10 md:px-6 md:py-16 ${background}`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center md:mb-12">
          <h2 id="reviews-title" className="text-balance text-3xl font-bold text-accent md:text-5xl md:leading-tight">
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-lg">{content.text}</p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {reviews.map((review, i) => (
            <li key={i}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>

        {googleReviewsUrl && (
          <div className="mt-10 text-center md:mt-12">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-primary bg-white px-8 py-3.5 text-[15px] font-bold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
            >
              {content.button}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const initials = review.name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 transition-shadow duration-500 hover:shadow-2xl">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-accent text-base font-bold text-white">
            {review.photo ? <Image src={review.photo} alt="" fill sizes="48px" className="object-cover" /> : <span aria-hidden="true">{initials}</span>}
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] font-bold text-slate-900 [overflow-wrap:anywhere]">{review.name}</h3>
            <Stars rating={review.rating} />
          </div>
        </div>
        {review.sample ? (
          <span className="shrink-0 rounded-md border border-dashed border-amber-500 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-900">Sample review</span>
        ) : (
          review.date && (
            <time dateTime={review.date} className="shrink-0 text-xs text-slate-500">
              {new Date(review.date).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" })}
            </time>
          )
        )}
      </div>

      {(review.treatment || review.age) && (
        <div className="mb-4 flex flex-wrap gap-2 text-xs font-medium text-slate-900">
          {review.treatment && <span className="rounded-md bg-slate-100 px-2 py-1">{review.treatment}</span>}
          {review.age && <span className="rounded-md bg-slate-100 px-2 py-1">Age: {review.age}</span>}
        </div>
      )}

      <blockquote className="text-sm leading-relaxed text-slate-600 md:text-base md:leading-relaxed">{review.text}</blockquote>
    </article>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="mt-1 flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={star <= rating ? "text-amber-400" : "text-slate-200"}>
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2l-5-4.9 6.9-1L12 2Z" />
        </svg>
      ))}
    </div>
  );
}
