"use client";

import { useState, type ReactNode } from "react";

type Props = {
  categories: string[];
  cards: { slug: string; category: string; searchText: string; card: ReactNode }[]; // every post, newest first
  latest: ReactNode; // the list of latest posts in the side column
};

const sideHeading = "text-lg font-bold text-slate-900";

/* The post cards, with search, latest posts and topics beside them. On phones, search and topics come first. */
export default function BlogFilter({ categories, cards, latest }: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = cards.filter((item) => (!category || item.category === category) && words.every((word) => item.searchText.toLowerCase().includes(word)));

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_19rem] lg:gap-12">
      <aside aria-label="Find a post" className="space-y-6 lg:order-last lg:space-y-10">
        <div>
          <label htmlFor="blog-search" className={sideHeading}>
            Search
          </label>
          <div className="relative mt-3">
            <input
              id="blog-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search the blog"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-4 pr-11 text-base text-slate-900 placeholder:text-slate-500 focus:border-primary focus:outline-2 focus:outline-primary/30"
            />
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 [input:not(:placeholder-shown)+&]:hidden">
              <path d="M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM16 16l5 5" />
            </svg>
          </div>
        </div>

        <div className="hidden lg:block">
          <h2 className={sideHeading}>Latest Posts</h2>
          {latest}
        </div>

        <div role="group" aria-labelledby="blog-topics">
          <h2 id="blog-topics" className={sideHeading}>
            Topics
          </h2>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {[null, ...categories].map((item) => (
              <button
                key={item ?? "all"}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  category === item ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary"
                }`}
              >
                {item ?? "All Posts"}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div>
        <p role="status" className={shown.length > 0 ? "sr-only" : "rounded-3xl bg-slate-50 px-6 py-12 text-center text-slate-700"}>
          {shown.length > 0 ? `${shown.length} posts shown` : "No posts found. Try another word or topic."}
        </p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {shown.map((item) => (
            <li key={item.slug}>{item.card}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
    