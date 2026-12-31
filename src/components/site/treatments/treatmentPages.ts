import { presbyond } from "./presbyondData";
import { smilePro } from "./smileProData";
import type { TreatmentArtName } from "./TreatmentArt";
import { corneaPages } from "./corneaPages";
import { lensPages } from "./lensPages";
import { otherPages } from "./otherPages";
import { retinaPages } from "./retinaPages";

/* The content of one treatment page. Sections marked with ? are left out of the page when they are missing. */
export type TreatmentPageData = {
  meta: { title: string; description: string };
  hero: { heading: string; highlight: string; text: string; button: string; points: string[]; art: TreatmentArtName };
  intro: { heading: string; text: string; art: TreatmentArtName; caption: string };
  reasons?: { heading: string; items: { title: string; text: string }[]; art: TreatmentArtName; caption: string };
  journey?: { heading: string; text: string; steps: { title: string; text: string }[] };
  procedure?: { heading: string; text: string; stages: { art: TreatmentArtName; title: string; text: string }[] };
  viewSlider?: { heading: string; text: string; note: string };
  comparison?: {
    heading: string;
    text: string;
    /* The first column is this treatment. A column with a slug links to that page once the page exists. */
    columns: { label: string; slug?: string }[];
    rows: { label: string; values: string[] }[];
    note: string;
  };
  suitability?: {
    heading: string;
    text: string;
    good: { title: string; items: { title: string; text: string }[] };
    notGood: { title: string; items: { title: string; text: string }[] };
    button: string;
  };
  lifeAfter?: { heading: string; text: string; cards: { art: TreatmentArtName; title: string; text: string }[] };
  faq?: { heading: string; text: string; items: { question: string; answer: string }[] };
};

/* To add a page: copy smileProData.ts, change its content, and add a line here.
   The key is the slug from treatmentsData.ts and becomes the address: /treatments/<slug>. */
export const treatmentPages: Record<string, TreatmentPageData> = {
  "smile-pro": smilePro,
  presbyond: presbyond,
  ...corneaPages,
  ...lensPages,
  ...retinaPages,
  ...otherPages,
};

export function getTreatmentPage(slug: string): TreatmentPageData | undefined {
  return Object.hasOwn(treatmentPages, slug) ? treatmentPages[slug] : undefined;
}
