import type { Metadata } from "next";
import ContactPage from "@/components/site/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | Safi Eye Care",
  description: "Phone, WhatsApp, address and OPD timings of Safi Eye Care. Send the clinic a question or get directions.",
};

export default function Page() {
  return <ContactPage />;
}
