import Image from "next/image";
import Link from "next/link";
import TreatmentArt from "@/components/site/treatments/TreatmentArt";
import { formatDate, readingMinutes, type BlogPost } from "./blogData";

export default function BlogCard({ post, headingLevel: Heading = "h2" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1">
      <div className="flex-1 p-6">
        <PostLabels post={post} />
        <Heading className="mt-4 text-balance text-xl font-bold leading-snug text-slate-900 group-hover:text-primary">
          {/* The link covers the whole card. */}
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
          >
            {post.title}
          </Link>
        </Heading>
      </div>
      <BlogPicture post={post} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[16/10]" />
      <div className="p-6">
        <p className="leading-relaxed text-slate-600 md:min-h-[4.9rem]">{post.excerpt}</p>
        <PostMeta post={post} className="mt-5 text-slate-500" />
      </div>
    </article>
  );
}

/* Shows the post's photo, or its drawing while `image` is null in blogData.ts. */
export function BlogPicture({ post, sizes, eager, className }: { post: BlogPost; sizes: string; eager?: boolean; className: string }) {
  return (
    <div className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-[#E9EBF7] ${className}`}>
      {post.image ? (
        <Image src={post.image.src} alt={post.image.alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
      ) : (
        <TreatmentArt name={post.art} />
      )}
    </div>
  );
}

export function PostLabels({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
      <span className="rounded-full bg-primary/5 px-3 py-1 text-primary-dark">{post.category}</span>
      {post.sample && <span className="rounded-md border border-dashed border-amber-500 bg-amber-50 px-2 py-1 text-amber-900">Sample post</span>}
    </div>
  );
}

export function PostMeta({ post, className }: { post: BlogPost; className: string }) {
  return (
    <p className={`text-sm ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true"> · </span>
      <span>{readingMinutes(post)} min read</span>
    </p>
  );
}
