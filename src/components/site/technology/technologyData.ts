import type { TechnologyIconName } from "./TechnologyIcon";

export type Technology = {
  name: string;
  slug: string;
  icon: TechnologyIconName;
  image: string | null;
  text: string;
  points: string[];
};

/* The same machines as drnaeem.pk, because the client has the same technology. The client's extra machines come later:
   add each one here, and its longer text in technologyDetails.ts under the same slug.
   The clinic must confirm the exact names and models, and its doctor must check the text.
   Each card links to /technology/<slug>.
   For a real photo, put it in public/technology and set e.g. image: "/technology/oct.webp".
   While image is null, the card shows a drawing. */
export const technologies: Technology[] = [
  {
    name: "ZEISS VISUMAX 800",
    slug: "smile-laser",
    icon: "laser",
    image: null,
    text: "A femtosecond laser from ZEISS for SMILE Pro vision correction, done through a very small opening in the cornea.",
    points: ["No corneal flap", "Laser step under 10 seconds per eye", "Small opening", "Planned from your eye scans"],
  },
  {
    name: "Oertli FAROS Surgical Engine",
    slug: "cataract-retina-system",
    icon: "surgery",
    image: null,
    text: "A Swiss operating platform the surgeon uses for cataract removal and retina procedures.",
    points: ["Used for cataract surgery", "Used for retina surgery", "Fine control of fluid and pressure", "Works through small incisions"],
  },
  {
    name: "CXL (Corneal Cross-Linking)",
    slug: "cxl-system",
    icon: "cxl",
    image: null,
    text: "UV light and vitamin B2 drops that strengthen the cornea in progressive keratoconus.",
    points: ["Aims to slow keratoconus", "Uses UV light and eye drops", "Usually no overnight stay", "Followed up with corneal scans"],
  },
  {
    name: "Optical Biometry (ZEISS IOLMaster)",
    slug: "optical-biometry",
    icon: "biometry",
    image: null,
    text: "Measures the eye with light to help choose the lens implant before cataract surgery.",
    points: ["Nothing touches the eye", "Measures the length of the eye", "Helps choose the lens power", "Takes only a few minutes"],
  },
  {
    name: "OCT (Optical Coherence Tomography)",
    slug: "oct",
    icon: "oct",
    image: null,
    text: "A light scan that shows the layers of the retina and the optic nerve in fine detail.",
    points: ["Quick and painless", "Shows the retina layer by layer", "Helps find macular disease", "Tracks changes between visits"],
  },
  {
    name: "YAG & Argon Laser",
    slug: "yag-argon-laser",
    icon: "yag",
    image: null,
    text: "Lasers used for cloudy vision after cataract surgery and for some retina and glaucoma conditions.",
    points: ["Done in the clinic", "No stitches", "Clears a cloudy lens capsule", "Treats some retina problems"],
  },
  {
    name: "Pascal Laser",
    slug: "pascal-laser",
    icon: "pascal",
    image: null,
    text: "A retina laser that places a pattern of small spots in one go, often used for diabetic eye disease.",
    points: ["Many spots in one pattern", "Very short laser pulses", "Often less painful than older retina lasers", "Done in the clinic"],
  },
  {
    name: "Pentacam 3D Corneal Mapping",
    slug: "corneal-mapping",
    icon: "cornea",
    image: null,
    text: "A rotating camera scans the shape and thickness of the cornea, used before laser vision correction.",
    points: ["Maps the front and back surface", "Measures corneal thickness", "Helps find early keratoconus", "Supports laser planning"],
  },
  {
    name: "Visual Field (Perimetry)",
    slug: "visual-field",
    icon: "field",
    image: null,
    text: "Checks your side vision, which glaucoma can affect before you notice a change.",
    points: ["Painless side-vision test", "Each eye tested separately", "Helps find glaucoma", "Compares results over time"],
  },
  {
    name: "Eye Ultrasound (A-Scan / B-Scan)",
    slug: "eye-ultrasound",
    icon: "ultrasound",
    image: null,
    text: "Sound waves show the inside of the eye when a dense cataract or bleeding blocks the view.",
    points: ["Works through a dense cataract", "Helps find retinal detachment", "Measures the length of the eye", "Uses no radiation"],
  },
  {
    name: "Digital Phoropter",
    slug: "digital-phoropter",
    icon: "phoropter",
    image: null,
    text: "A computer-controlled eye test that finds your glasses prescription.",
    points: ["Quick lens changes", "Easy side-by-side comparison", "Tests both eyes", "Saves your measurements"],
  },
];
    