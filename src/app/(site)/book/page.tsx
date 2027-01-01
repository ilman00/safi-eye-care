import type { Metadata } from "next";
import BookingWizard from "@/components/site/booking/BookingWinzard";

export const metadata: Metadata = {
  title: "Book an Appointment | Safi Eye Care",
  description: "Choose a doctor, a day and a time for your visit to Safi Eye Care, and send your appointment request to the clinic.",
};

export default function Page() {
  return (
    <main className="bg-slate-50 px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Book an appointment</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-5xl">Schedule Your Visit</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Tell us who you would like to see and when. It only takes a couple of minutes. All times are Pakistan time (PKT).
          </p>
        </div>
        <BookingWizard />
      </div>
    </main>
  );
}
