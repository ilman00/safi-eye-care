/* PLACEHOLDERS: replace before the website goes live.
   Everything about jobs on the Careers page (/careers) is in this file. */

/* "Apply Now" opens an email to this address, so it must be a real inbox that the clinic checks. */
export const careersEmail = "careers@example.com";

const location = "Clinic location goes here";

export type Job = {
  title: string;
  type: string;
  location: string;
  requirements: string;
  description: string;
  /* true shows a "Sample job" label. Remove this line for a real job. */
  sample?: boolean;
};

/* SAMPLES: the clinic has not confirmed any of these jobs.
   Delete the ones that are not open. With an empty list, the page only shows the "Can't Find Your Role?" card. */
export const jobs: Job[] = [
  {
    title: "Ophthalmologist",
    type: "Full Time",
    location,
    requirements: "MBBS, FCPS",
    description: "Examine and treat patients, and support the senior doctors before, during and after eye surgery.",
    sample: true,
  },
  {
    title: "Optometrist",
    type: "Full Time",
    location,
    requirements: "Doctor of Optometry or BS Vision Sciences",
    description: "Carry out eye tests, prescribe glasses and contact lenses, and prepare patients to see the doctor.",
    sample: true,
  },
  {
    title: "Operation Theatre Technician",
    type: "Full Time",
    location,
    requirements: "OT diploma and 2 years of experience",
    description: "Prepare the operation theatre, look after the surgical instruments and assist during laser and eye surgery.",
    sample: true,
  },
  {
    title: "Pharmacist",
    type: "Full Time",
    location,
    requirements: "Pharm-D",
    description: "Dispense medicines, explain to patients how to use their eye drops, and keep the pharmacy stocked.",
    sample: true,
  },
  {
    title: "Laboratory Technician",
    type: "Full Time",
    location,
    requirements: "Relevant diploma or degree",
    description: "Carry out the tests that patients need before surgery and report the results accurately.",
    sample: true,
  },
  {
    title: "HR & Administration",
    type: "Full Time",
    location,
    requirements: "BBA or MBA",
    description: "Look after staff matters, schedules and the daily running of the clinic.",
    sample: true,
  },
  {
    title: "Media & IT",
    type: "Full Time",
    location,
    requirements: "Relevant degree or skills",
    description: "Manage the clinic's social media and website, and keep its computers and systems working.",
    sample: true,
  },
  {
    title: "Finance",
    type: "Full Time",
    location,
    requirements: "B.Com or MBA Finance",
    description: "Handle billing, accounts and financial records.",
    sample: true,
  },
];

/* Always shown as the last card. */
export const openApplication: Job = {
  title: "Can't Find Your Role?",
  type: "Any role",
  location,
  requirements: "Depends on the position",
  description: "We are glad to hear from qualified people at any time. Send us your CV and tell us what kind of work you are looking for.",
};
  