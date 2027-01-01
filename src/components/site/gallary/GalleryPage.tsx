import AppointmentSection from "../AppointmentSection";
import GalleryGrid from "./GalleryGrid";
import { galleryPhotos } from "./galleryData";

/* Draft content: replace when the client sends theirs. The photos are in galleryData.ts. */
const content = {
  heading: { before: "Our", highlight: "Gallery" },
  text: "Take a look around Safi Eye Care: our equipment, our doctors with their patients, and everyday eye checkups.",
  empty: "Our photos are on their way. Please check back soon.",
};

export default function GalleryPage() {
  return (
    <main className="bg-white">
      <section className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-accent md:text-6xl md:leading-tight">
              {content.heading.before} <span className="text-primary">{content.heading.highlight}</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700 md:text-xl md:leading-relaxed">{content.text}</p>
          </div>

          {galleryPhotos.length > 0 ? <GalleryGrid photos={galleryPhotos} /> : <p className="text-center text-slate-600">{content.empty}</p>}
        </div>
      </section>

      <AppointmentSection />
    </main>
  );
}
