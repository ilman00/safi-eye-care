import type { Metadata } from "next";
import GalleryPage from "@/components/site/gallary/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery | Safi Eye Care",
  description: "Photos from Safi Eye Care: our eye testing equipment, our doctors with patients, and eye checkups.",
};

export default function Page() {
  return <GalleryPage />;
}
