import type { Metadata } from "next";
import TestimonialsPage from "@/components/site/reviews/TestimonialsPage";

export const metadata: Metadata = {
  title: "Patient Reviews | Safi Eye Care",
  description: "Read what patients say about their eye tests, laser treatment and eye surgery at Safi Eye Care, and find answers to common questions.",
};

export default function Page() {
  return <TestimonialsPage />;
}
