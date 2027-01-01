import type { Metadata } from "next";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import NotFoundMessage from "@/components/site/NotFoundMessage";

export const metadata: Metadata = { title: "Page Not Found | Safi Eye Care" };

/* For addresses that match no page, such as /abc. No layout adds the navbar and footer here, so this file does. */
export default function NotFound() {
  return (
    <>
      <Navbar />
      <NotFoundMessage />
      <Footer />
    </>
  );
}
