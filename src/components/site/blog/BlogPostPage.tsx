import Link from "next/link";
import { booking, clinic } from "@/lib/clinic";
import AppointmentSection from "@/components/site/AppointmentSection";
import { treatments } from "@/components/site/treatments/treatmentsData";
import BlogCard, { BlogPicture, PostLabels, PostMeta } from "./BlogCard";
import { blogPosts, type BlogPost } from "./blogData";

const disclaimer = "This article gives general information. It does not replace an eye examination or advice from your doctor.";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function BlogPostPage({ post }: { post: BlogPost }) {
  const related = treatments.filter((treatment) => post.treatments.includes(treatment.slug));

  /* Three other posts: the same category first, then the newest. */
  const others = blogPosts.filter((other) => other.slug !== post.slug);
  const more = [...others.filter((other) => other.category === post.category), ...others.filter((other) => other.category !== post.category)].slice(0, 3);

  return (
    <main className="bg-white">
      <article className="px-4 pb-12 pt-6 md:px-6 md:pb-16 md:pt-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-600">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/blog" className={`inline-block rounded py-1 underline-offset-4 hover:text-primary hover:underline ${focusRing}`}>
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{post.title}</li>
            </ol>
          </nav>

          <header className="mt-6 grid items-center gap-8 md:mt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <PostLabels post={post} />
              <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.12] tracking-tight text-accent md:text-5xl md:leading-[1.12]">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">{post.excerpt}</p>
              <PostMeta post={post} className="mt-5 text-slate-600" />
            </div>
            <BlogPicture post={post} eager sizes="(min-width: 1024px) 510px, 100vw" className="aspect-[16/10] w-full rounded-3xl" />
          </header>

          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div className="max-w-3xl">
              <div className="rounded-3xl bg-slate-50 p-6 md:p-8">
                <h2 className="text-lg font-bold text-accent">In Short</h2>
                <ul className="mt-4 space-y-3">
                  {post.keyPoints.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-slate-800">
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {post.sections.map((section, i) => (
                <section key={section.heading} id={`part-${i + 1}`} className="mt-10 scroll-mt-32">
                  <h2 className="text-balance text-2xl font-bold text-accent md:text-3xl">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[17px] leading-[1.75] text-slate-700">
                      {paragraph}
                    </p>
                  ))}
                  {section.points && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-[1.75] text-slate-700 marker:text-primary">
                      {section.points.map((point) => (
                        <li key={point} className="pl-1">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {post.urgent && (
                <p className="mt-10 rounded-2xl border-l-4 border-primary bg-primary/5 px-5 py-4 leading-relaxed text-slate-800">
                  <strong className="text-primary-dark">Do not wait:</strong> {post.urgent}
                </p>
              )}

              {related.length > 0 && (
                <section aria-labelledby="related-treatments" className="mt-10">
                  <h2 id="related-treatments" className="text-xl font-bold text-slate-900">
                    Related Treatments
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {related.map((treatment) => (
                      <li key={treatment.slug}>
                        <Link
                          href={`/treatments/${treatment.slug}`}
                          className={`inline-block rounded-full border border-primary/30 bg-white px-5 py-2.5 text-[15px] font-bold text-primary transition-colors hover:bg-primary hover:text-white ${focusRing}`}
                        >
                          {treatment.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <p className="mt-10 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600">{disclaimer}</p>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-36 space-y-6">
                <nav aria-label="In this article" className="rounded-3xl border border-slate-200 p-6">
                  <p className="font-bold text-slate-900">In This Article</p>
                  <ol className="mt-3 space-y-1 text-[15px]">
                    {post.sections.map((section, i) => (
                      <li key={section.heading}>
                        <a href={`#part-${i + 1}`} className={`block rounded py-1.5 leading-snug text-slate-600 underline-offset-4 hover:text-primary hover:underline ${focusRing}`}>
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="rounded-3xl bg-accent p-6 text-white">
                  <p className="text-lg font-bold">Worried about your eyes?</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/90">Have them examined at {clinic.name}.</p>
                  <Link
                    href={booking.href}
                    className="mt-5 flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-[15px] font-bold transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {booking.label}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-posts" className="bg-slate-50 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 id="more-posts" className="text-center text-3xl font-bold text-accent md:text-4xl">
              More From the Blog
            </h2>
            <ul className="mt-8 grid gap-6 md:mt-10 md:grid-cols-3 lg:gap-8">
              {more.map((other) => (
                <li key={other.slug}>
                  <BlogCard post={other} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <AppointmentSection />
    </main>
  );
}

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1 shrink-0 text-primary">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}
