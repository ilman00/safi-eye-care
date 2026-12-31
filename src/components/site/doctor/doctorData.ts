import { clinic } from "@/lib/clinic";

/* PLACEHOLDERS: replace with the doctor's real details before the website goes live.
   Everything on the About the Doctor page (/doctor) that belongs to the doctor is in this file. */

export type DoctorIcon = "education" | "certificate" | "medal" | "briefcase" | "laser" | "lens" | "retina";

export const doctor = {
  name: "Dr. Doctor Name",
  role: "Ophthalmologist & Eye Surgeon",
  intro: `Placeholder text. Two or three sentences about the doctor go here: current position, years of experience, and the kind of eye care the doctor provides at ${clinic.name}.`,
  registration: "PMDC Registration: 00000-X",
  /* The name in Urdu, or null to hide the line. */
  urduName: "ڈاکٹر کا نام" as string | null,
  speciality: "The doctor's speciality goes here",
  /* Put the photo in public/doctor (square, at least 1200 x 1200) and write e.g. "/doctor/doctor.webp". */
  photo: null as string | null,

  /* Add or remove lines freely. Delete a whole group if it does not apply. */
  credentials: [
    { icon: "education", title: "Education", lines: ["Degree, medical college", "Specialist degree, institution"] },
    { icon: "certificate", title: "Additional Qualifications", lines: ["Qualification, institution"] },
    { icon: "medal", title: "Fellowships", lines: ["Fellowship, hospital, city"] },
    { icon: "briefcase", title: "Professional Experience", lines: ["Position, hospital, city", "00 years of clinical experience"] },
  ] satisfies { icon: DoctorIcon; title: string; lines: string[] }[],

  /* Use only numbers the clinic can prove. An empty list hides this row. */
  stats: [
    { value: "00+", label: "Years Experience" },
    { value: "00+", label: "Patients Treated" },
    { value: "00+", label: "Surgeries Performed" },
    { value: "00+", label: "Laser Procedures" },
  ],
};

/* DRAFT: the doctor must confirm these areas and check the wording.
   Each title links to that treatment's card on the Treatments page. */
export const expertise: { icon: DoctorIcon; title: string; text: string; href: string }[] = [
  {
    icon: "laser",
    title: "Refractive Laser",
    text: "Laser procedures such as SMILE Pro, Femto LASIK, PRK and PRESBYOND, which can reduce the need for glasses in suitable patients.",
    href: "/treatments#smile-pro",
  },
  {
    icon: "lens",
    title: "Cataract Surgery",
    text: "Removal of the cloudy natural lens through a small opening, and help with choosing the replacement lens that fits your needs.",
    href: "/treatments#cataract-surgery",
  },
  {
    icon: "retina",
    title: "Retina Care",
    text: "Diagnosis and treatment of conditions at the back of the eye, including diabetic eye disease, macular problems and retinal detachment.",
    href: "/treatments#vitreo-retinal-surgery",
  },
];

/* DRAFT: the doctor should read this and change it to match how the clinic works. */
export const philosophy = {
  heading: "Our Philosophy",
  paragraphs: [
    `At ${clinic.name}, good eye care starts with an accurate diagnosis. We examine your eyes carefully, explain what we find in plain words, and take time to answer your questions.`,
    "We recommend a treatment only when it suits your eyes and your daily needs. If a simpler option is enough, or if no treatment is needed, we will tell you.",
  ],
};

export const doctorFaqs = [
  {
    question: "Is the doctor registered with the PMDC?",
    answer: "Placeholder text. The doctor's Pakistan Medical & Dental Council registration number and specialist qualification go here.",
  },
  {
    question: "Which treatments does the doctor specialize in?",
    answer: "Placeholder text. The doctor's main treatments and operations go here.",
  },
  {
    question: "Where and when can I see the doctor?",
    answer: "Placeholder text. The clinic's address and the doctor's consultation days and hours go here.",
  },
  {
    question: "What should I bring to my first appointment?",
    answer:
      "Bring your current glasses or their prescription, any earlier eye reports or scans, and a list of the medicines you take. If you wear contact lenses, ask our staff when to stop wearing them before the examination.",
  },
  {
    question: "Will I need someone to come with me?",
    answer:
      "It is a good idea. Eye drops used in the examination can blur your vision for a few hours, and you should not drive until it is clear again.",
  },
];
