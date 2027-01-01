import type { Metadata } from "next";
import PolicyPage from "@/components/site/policies/PolicyPage";
import { termsOfService } from "@/components/site/policies/policiesData";

export const metadata: Metadata = {
  title: `${termsOfService.title} | Safi Eye Care`,
  description: termsOfService.description,
};

export default function Page() {
  return <PolicyPage policy={termsOfService} />;
}
