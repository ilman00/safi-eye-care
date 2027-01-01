import type { Metadata } from "next";
import CareersPage from "@/components/site/careers/CareersPage";

export const metadata: Metadata = {
  title: "Careers | Safi Eye Care",
  description: "Work at Safi Eye Care. See the current job openings at our eye clinic and send us your CV.",
};

export default function Page() {
  return <CareersPage />;
}
