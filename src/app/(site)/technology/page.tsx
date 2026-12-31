import type { Metadata } from "next";
import TechnologyOverview from "@/components/site/technology/TechnologyOverview";

export const metadata: Metadata = {
  title: "Eye Care Technology | Safi Eye Care",
  description: "The machines used at Safi Eye Care for eye scans, laser treatment and eye surgery, what each one does and when it is used.",
};

export default function Page() {
  return <TechnologyOverview />;
}
