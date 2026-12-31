export type Review = {
  name: string;
  /** true shows a "Sample review" label on the card. Remove it only for a real review. */
  sample?: boolean;
  /** Whole stars, 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  treatment?: string;
  age?: number;
  /** Date of the review, e.g. "2027-01-15". */
  date?: string;
  /** Optional photo in public/reviews, e.g. "/reviews/patient.webp". Without one, the card shows initials. */
  photo?: string;
  text: string;
};

/* SAMPLES ONLY. Replace all of these with real reviews before the website goes live.
   Use a patient's name, photo or treatment only with their written permission. */
export const reviews: Review[] = [
  {
    name: "Patient Name",
    sample: true,
    rating: 5,
    treatment: "Treatment name",
    age: 30,
    text: "This is sample text, not a real review. A patient's own words will go here: why they came to the clinic, what their visit was like, and how they feel now. Most reviews are about three or four sentences long, so this card shows how that length looks.",
  },
  {
    name: "Patient Name",
    sample: true,
    rating: 5,
    treatment: "Treatment name",
    age: 45,
    text: "This is sample text, not a real review. It is shorter than the first one, to show that cards in the same row keep the same height.",
  },
  {
    name: "Patient Name",
    sample: true,
    rating: 5,
    treatment: "Treatment name",
    text: "This is sample text, not a real review. The treatment, age, date and photo are all optional, so a patient can share as little as they like.",
  },
  {
    name: "Patient Name",
    sample: true,
    rating: 5,
    text: "This is sample text, not a real review. Later, the clinic will add, change and remove reviews from the admin panel.",
  },
];

/* The clinic's Google reviews link. The button stays hidden while this is null. */
export const googleReviewsUrl: string | null = null;
