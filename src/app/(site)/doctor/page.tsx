import type { Metadata } from "next";
import DoctorPage from "@/components/site/doctor/DoctorPage";

export const metadata: Metadata = {
  title: "About the Doctor | Safi Eye Care",
  description: "Meet the eye specialist at Safi Eye Care: qualifications, experience, areas of expertise and answers to common questions.",
};

export default function Page() {
  return <DoctorPage />;
}
