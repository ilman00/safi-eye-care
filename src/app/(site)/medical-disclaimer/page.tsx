import type { Metadata } from "next";
import PolicyPage from "@/components/site/policies/PolicyPage";
import { medicalDisclaimer } from "@/components/site/policies/policiesData";

export const metadata: Metadata = {
  title: `${medicalDisclaimer.title} | Safi Eye Care`,
  description: medicalDisclaimer.description,
};

export default function Page() {
  return <PolicyPage policy={medicalDisclaimer} />;
}
