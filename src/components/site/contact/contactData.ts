import { clinic } from "@/lib/clinic";
import { treatments } from "../treatments/treatmentsData";

/* The phone, WhatsApp, address, timings and social links come from src/lib/clinic.ts. */

/* PLACEHOLDER: write the clinic's name and address exactly as Google Maps finds it,
   e.g. "Safi Eye Care, Main Road, Peshawar". While it is null, the page shows a drawing instead of the map.
   For a second branch, add another line: the two maps then sit side by side. */
export const locations: { name: string; mapSearch: string | null }[] = [{ name: clinic.name, mapSearch: null }];

/* The choices in the form's Topic list. The treatments come from their data file, so they match the menu. */
export const generalTopics = ["General question", "Appointment help", "Fees and payment", "Feedback"];
/* The replace removes the invisible hyphen that some treatment names contain. */
export const treatmentTopics = treatments.map((t) => t.name.replace(/\u00AD/g, ""));

/* DRAFT: the clinic must check these answers. */
export const contactFaqs = [
  {
    question: "How do I book an appointment?",
    answer: "Use the Book Appointment page to choose a day and a time, or call us or message us on WhatsApp. Your appointment is booked once our team confirms it.",
  },
  {
    question: "Do I need a referral from another doctor?",
    answer: "Placeholder text. The clinic's rule about referrals goes here.",
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Bring your current glasses or their prescription, any earlier eye reports or scans, and a list of the medicines you take. If you wear contact lenses, ask our staff when to stop wearing them before the examination.",
  },
  {
    question: "How long does the first visit take?",
    answer: "Placeholder text. The usual length of a first visit goes here, including any scans.",
  },
  {
    question: "Can I drive home after the examination?",
    answer: "Plan for someone else to drive. Eye drops used in the examination can blur your vision for a few hours, and you should not drive until it is clear again.",
  },
];
