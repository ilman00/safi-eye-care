import type { Metadata } from "next";
import BlogOverview from "@/components/site/blog/BlogOverview";

export const metadata: Metadata = {
  title: "Eye Care Blog | Safi Eye Care",
  description: "Articles from Safi Eye Care about common eye conditions, treatments and looking after your sight.",
};

export default function Page() {
  return <BlogOverview />;
}
