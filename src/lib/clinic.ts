import type { ClinicIconName } from "@/components/site/ClinicIcon";

/* PLACEHOLDERS: replace every value in this file with the clinic's real details before the website goes live.
   The appointment section and the footer both read from here.
   To show a second phone or WhatsApp number, or a second branch, add another line to that list. */

export const clinic = {
  name: "Safi Eye Care",
  copyrightYear: 2026,
  about:
    "Placeholder text. A short description of Safi Eye Care goes here: what the clinic does and the kind of eye care patients can expect.",
  phones: [{ label: "+92 00 0000000", href: "tel:+92000000000" }],
  whatsapps: [{ label: "+92 000 0000000", href: "https://wa.me/920000000000" }],
  addresses: ["Clinic address goes here"],
  days: "Monday to Saturday",
  time: "00:00 AM to 00:00 PM",
  socials: [
    { icon: "facebook", label: "Facebook", href: "#" },
    { icon: "instagram", label: "Instagram", href: "#" },
    { icon: "tiktok", label: "TikTok", href: "#" },
    { icon: "youtube", label: "YouTube", href: "#" },
  ] satisfies { icon: ClinicIconName; label: string; href: string }[],
};

export const booking = { label: "Book Appointment", href: "/contact" };
