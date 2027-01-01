export type GalleryPhoto = {
  /** A file in public/gallery, e.g. "/gallery/oct-machine.jpg". Any shape works; about 1600 pixels wide is enough. */
  src: string;
  /** Describes the picture for blind visitors and Google. */
  alt: string;
  /** Shown under the picture. */
  caption: string;
  /** Any text. Each different category gets its own filter button. */
  category: string;
  /** true shows a "Sample photo" label. Remove this line for the clinic's own photo. */
  sample?: boolean;
};

/* SAMPLES ONLY: stock photos from Pexels, to show the design. The people are models, not staff or patients of the clinic.
   Replace all of these before the website goes live. The photos appear in this order.
   Only add photos of patients who gave written permission.
   Example:
   { src: "/gallery/oct-machine.jpg", alt: "OCT eye scanner in the clinic", caption: "Our OCT scanner", category: "Equipment" }, */
export const galleryPhotos: GalleryPhoto[] = [
  { src: "/gallery/slit-lamp-exam.jpg", alt: "A doctor looks at a patient's eyes through a slit lamp", caption: "Slit lamp examination", category: "Doctors & Patients", sample: true },
  { src: "/gallery/phoropter.jpg", alt: "A phoropter, the instrument used to measure glasses prescriptions", caption: "Phoropter", category: "Equipment", sample: true },
  { src: "/gallery/child-eye-test.jpg", alt: "A child rests their chin on an eye testing machine", caption: "Eye test for a child", category: "Eye Checkups", sample: true },
  { src: "/gallery/doctor-checking-eye.jpg", alt: "A doctor checks a patient's eye with a handheld light", caption: "Checking a patient's eye", category: "Doctors & Patients", sample: true },
  { src: "/gallery/vision-test.jpg", alt: "A patient looks through a phoropter while the lenses are adjusted", caption: "Vision test", category: "Eye Checkups", sample: true },
  { src: "/gallery/eye-scanner.jpg", alt: "An eye testing machine shows a close view of an eye on its screen", caption: "Computer eye testing", category: "Equipment", sample: true },
  { src: "/gallery/trial-frame.jpg", alt: "Hands hold a trial frame, used to try different lenses", caption: "Trial frame", category: "Equipment", sample: true },
  { src: "/gallery/consultation.jpg", alt: "A doctor talks with a patient across a desk", caption: "Consultation", category: "Doctors & Patients", sample: true },
  { src: "/gallery/eye-close-up.jpg", alt: "A beam of light shines on a patient's eye during an examination", caption: "Looking at the front of the eye", category: "Eye Checkups", sample: true },
];
