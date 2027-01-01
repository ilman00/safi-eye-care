import Link from "next/link";
import AppointmentSection from "@/components/site/AppointmentSection";
import BlogCard, { BlogPicture } from "./BlogCard";
import { blogCategories, blogPosts, formatDate } from "./blogData";
import BlogFilter from "./BlogFilter";

/* Draft content: replace when the client sends theirs. */
const content = {
  heading: { before: "Eye Care", highlight: "Blog" },
  text: "Clear, practical articles about common eye conditions, treatments and looking after your sight.",
  empty: "The first articles are on their way. Please check back soon.",
};

export default function BlogOverview() {
  return (
    <main className="bg-white">
      <section className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-6xl md:leading-tight">
              {content.heading.before} <span className="text-primary">{content.heading.highlight}</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700 md:text-xl md:leading-relaxed">{content.text}</p>
          </div>

          {blogPosts.length > 0 ? (
            <BlogFilter
              categories={blogCategories}
              cards={blogPosts.map((post) => ({
                slug: post.slug,
                category: post.category,
                searchText: [post.title, post.excerpt, post.category, ...post.keyPoints, ...post.sections.map((section) => section.heading)].join(" "),
                card: <BlogCard post={post} />,
              }))}
              latest={<LatestPosts />}
            />
          ) : (
            <p className="text-center text-slate-600">{content.empty}</p>
          )}
        </div>
      </section>

      <AppointmentSection />
    </main>
  );
}

/* Small pictures and titles for the side column. */
function LatestPosts() {
  return (
    <ul className="mt-4 space-y-5">
      {blogPosts.slice(0, 3).map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group flex items-center gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <BlogPicture post={post} sizes="80px" className="h-20 w-20 rounded-xl" />
            <span>
              <span className="block text-[15px] font-semibold leading-snug text-slate-900 group-hover:text-primary">{post.title}</span>
              <time dateTime={post.date} className="mt-1 block text-[13px] text-slate-500">
                {formatDate(post.date)}
              </time>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
