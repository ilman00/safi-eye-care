export type PartId = "cornea" | "iris" | "lens" | "vitreous" | "retina" | "nerve" | "muscles" | "sclera";

export type EyePart = {
  id: PartId;
  name: string;
  text: string;
  linksTitle: string;
  links: { label: string; href: string }[];
};

/* Placeholder content: the clinic must confirm the wording, the treatments and the links. */
export const eyeParts: EyePart[] = [
  {
    id: "cornea",
    name: "Cornea",
    text: "The clear front window of the eye. It does most of the focusing, so laser vision correction works by reshaping it.",
    linksTitle: "Related treatments",
    links: [
      { label: "SMILE Pro", href: "/treatments/smile-pro" },
      { label: "Femto LASIK", href: "/treatments/femto-lasik" },
      { label: "PRK", href: "/treatments/prk" },
      { label: "CXL", href: "/treatments/cxl" },
    ],
  },
  {
    id: "iris",
    name: "Iris & Pupil",
    text: "The coloured ring opens and closes the pupil to control how much light enters. An implantable lens (ICL) sits just behind it.",
    linksTitle: "Related treatments",
    links: [{ label: "ICL", href: "/treatments/icl" }],
  },
  {
    id: "lens",
    name: "Lens",
    text: "It fine-tunes focus between near and far. With age it can turn cloudy, which is called a cataract, and it can be replaced with a new clear lens.",
    linksTitle: "Related treatments",
    links: [
      { label: "Cataract & Phaco", href: "/treatments/cataract-surgery" },
      { label: "Trifocal Lenses", href: "/treatments/trifocal-lenses" },
      { label: "Refractive Lens Exchange", href: "/treatments/refractive-lens-exchange" },
    ],
  },
  {
    id: "vitreous",
    name: "Vitreous",
    text: "The clear gel that fills the eye and helps it keep its shape. Bleeding into it, or gel pulling on the retina, may need surgery.",
    linksTitle: "Related treatments",
    links: [{ label: "Vitreo-Retinal Surgery", href: "/treatments/vitreo-retinal-surgery" }],
  },
  {
    id: "retina",
    name: "Retina",
    text: "The light-sensitive layer at the back of the eye. It turns light into signals for the brain. Diabetes can damage its small blood vessels.",
    linksTitle: "Related treatments",
    links: [
      { label: "Diabetic Eye Care", href: "/treatments/diabetic-eye-care" },
      { label: "Pascal Laser", href: "/treatments/pascal-laser" },
      { label: "Vitreo-Retinal Surgery", href: "/treatments/vitreo-retinal-surgery" },
    ],
  },
  {
    id: "nerve",
    name: "Optic Nerve",
    text: "The cable that carries signals from the retina to the brain. Glaucoma damages it, often without early symptoms.",
    linksTitle: "Related treatments",
    links: [{ label: "Glaucoma", href: "/treatments/glaucoma" }],
  },
  {
    id: "muscles",
    name: "Eye Muscles",
    text: "Six muscles turn each eye; the four straight ones are shown here. When they do not work together, the eyes can point in different directions.",
    linksTitle: "Related treatments",
    links: [{ label: "Squint", href: "/treatments/squint" }],
  },
  {
    id: "sclera",
    name: "Sclera",
    text: "The tough white wall that protects the eye and holds its shape. Lasting redness or pain here should be checked.",
    linksTitle: "Next step",
    links: [{ label: "Book an eye check-up", href: "/contact" }],
  },
];
