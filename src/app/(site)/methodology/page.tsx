import type { Metadata } from "next";
import PolicyPage from "@/components/site/policies/PolicyPage";
import { methodology } from "@/components/site/policies/policiesData";

export const metadata: Metadata = {
  title: `${methodology.title} | Safi Eye Care`,
  description: methodology.description,
};

export default function Page() {
  return <PolicyPage policy={methodology} />;
}
