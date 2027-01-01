import type { Metadata } from "next";
import PolicyPage from "@/components/site/policies/PolicyPage";
import { privacyPolicy } from "@/components/site/policies/policiesData";

export const metadata: Metadata = {
  title: `${privacyPolicy.title} | Safi Eye Care`,
  description: privacyPolicy.description,
};

export default function Page() {
  return <PolicyPage policy={privacyPolicy} />;
}
