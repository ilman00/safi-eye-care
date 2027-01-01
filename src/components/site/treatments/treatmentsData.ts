import type { TreatmentIconName } from "./TreatmentIcon";

export type Treatment = { name: string; slug: string; icon: TreatmentIconName };

/* Placeholder list: the clinic must confirm which treatments it offers.
   Each card links to /treatments/<slug>. Slugs match the links in eye/eyeParts.ts. */
/* \u00AD is an invisible hyphen: the long word breaks there on very small phones. */
export const treatments: Treatment[] = [
  { name: "SMILE Pro", slug: "smile-pro", icon: "smile" },
  { name: "PRESBYOND Blended Vision", slug: "presbyond", icon: "blended" },
  { name: "Femto LASIK", slug: "femto-lasik", icon: "lasik" },
  { name: "PRK", slug: "prk", icon: "prk" },
  { name: "Cataract & Phaco Surgery", slug: "cataract-surgery", icon: "cataract" },
  { name: "ICL (Implantable Lens)", slug: "icl", icon: "icl" },
  { name: "Refractive Lens Exchange", slug: "refractive-lens-exchange", icon: "exchange" },
  { name: "Trifocal & Premium Lenses", slug: "trifocal-lenses", icon: "lens" },
  { name: "Corneal Cross-Linking (CXL)", slug: "cxl", icon: "cxl" },
  { name: "YAG & Argon Laser", slug: "yag-argon-laser", icon: "yag" },
  { name: "Diabetic Eye Care", slug: "diabetic-eye-care", icon: "diabetic" },
  { name: "Retinal Diseases & Surgery", slug: "vitreo-retinal-surgery", icon: "retina" },
  { name: "Squint & Ptosis Surgery", slug: "squint", icon: "squint" },
  { name: "Boston Kerato\u00ADprosthesis", slug: "boston-keratoprosthesis", icon: "keratoprosthesis" },
  { name: "Glaucoma Management", slug: "glaucoma", icon: "glaucoma" },
  { name: "Intravitreal Injections", slug: "intravitreal-injections", icon: "injection" },
  { name: "Pascal Laser", slug: "pascal-laser", icon: "pascal" },
];
