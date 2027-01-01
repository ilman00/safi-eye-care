import type { Metadata } from "next";
import TreatmentsOverview from "@/components/site/treatments/TreatmentsOverview";

export const metadata: Metadata = {
  title: "Eye Treatments | Safi Eye Care",
  description: "All eye treatments at Safi Eye Care: laser vision correction, cataract, lens implants, cornea, retina, glaucoma, diabetic eye care and squint.",
};

export default function Page() {
  return <TreatmentsOverview />;
}
