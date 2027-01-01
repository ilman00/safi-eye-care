/* DRAFT CONTENT for the Treatments page (/treatments). The clinic must confirm which treatments it offers,
   and its doctor must check all medical wording and numbers here, before the website goes live.

   The names, icons and order of the cards come from treatmentsData.ts. The key here is the slug from that file.
   For a real photo, put it in public/treatments and add e.g. image: "/treatments/smile-pro.webp".
   Without an image, the card shows the treatment's icon. */

export type TreatmentSummary = {
  text: string;
  benefits: string[];
  suitableFor: string[];
  image?: string;
  facts?: { label: string; value: string }[];
  /* The larger block under a card: questions that open, a short checklist and a button. */
  more?: {
    questions: { question: string; answer: string }[];
    checklist: { title: string; text: string }[];
    prompt: { title: string; text: string; button: string };
  };
};

export const treatmentSummaries: Record<string, TreatmentSummary> = {
  "smile-pro": {
    text: "Laser vision correction for short-sightedness and astigmatism. The laser shapes a thin piece of tissue inside the cornea, and the surgeon takes it out through one small opening.",
    benefits: ["No corneal flap", "One small opening", "Short laser step", "Dry eye tends to be less common than after LASIK"],
    suitableFor: ["Short-sightedness", "Astigmatism", "A stable prescription"],
    facts: [
      { label: "Laser time", value: "Usually under 10 sec per eye" },
      { label: "Opening", value: "About 2 to 3 mm" },
    ],
    more: {
      questions: [
        {
          question: "Is SMILE Pro the right choice for me?",
          answer:
            "It may be, if you are short-sighted, your prescription has been stable and your cornea is healthy. Because no flap is made, people who play contact sports often ask about it. An eye examination with corneal scans shows whether it suits you or whether another treatment is better.",
        },
        {
          question: "How is it different from LASIK?",
          answer:
            "In LASIK, the surgeon lifts a thin flap and a laser reshapes the cornea under it. In SMILE Pro there is no flap: the tissue comes out through a small opening. LASIK can also treat long-sightedness, so the better option depends on your eyes.",
        },
      ],
      checklist: [
        { title: "No flap:", text: "there is no corneal flap that could move after an injury." },
        { title: "Fewer nerves cut:", text: "the small opening leaves more of the surface nerves in place than a LASIK flap." },
        { title: "Planned for your eyes:", text: "the treatment is based on your prescription and your eye scans." },
      ],
      prompt: { title: "Thinking about life with less need for glasses?", text: "Start with an eye examination to see if SMILE Pro suits you.", button: "Check Eligibility" },
    },
  },
  presbyond: {
    text: "Laser vision correction for people who need reading glasses with age. One eye is set mainly for distance and the other mainly for near, with a shared range where both work together.",
    benefits: ["Less need for reading glasses", "Covers near, middle and far distances", "Both eyes work together", "Planned for each eye"],
    suitableFor: ["Age-related loss of near vision", "Usually people aged 40 to 60", "Healthy eyes without cataract"],
    more: {
      questions: [
        {
          question: "Can laser treatment help with reading glasses?",
          answer:
            "Yes, for some people. The lens inside the eye gets stiffer with age, and the laser does not change that. PRESBYOND reshapes the cornea instead, so that your two eyes together cover near and far. Many people then need reading glasses less often.",
        },
        {
          question: "Will I get used to it?",
          answer:
            "Most people need some time to adapt to the difference between the two eyes, and not everyone is comfortable with it. The doctor can test how you respond to blended vision before you decide.",
        },
      ],
      checklist: [
        { title: "Near and far:", text: "the two eyes share the work, with an overlap in the middle distances." },
        { title: "Made for you:", text: "the plan depends on your prescription, your scans and which eye is dominant." },
        { title: "An honest result:", text: "you may still want glasses for small print or for driving at night." },
      ],
      prompt: { title: "Tired of looking for your reading glasses?", text: "Find out whether PRESBYOND suits your eyes.", button: "Check Eligibility" },
    },
  },
  "femto-lasik": {
    text: "One laser makes a thin flap in the cornea without a blade. A second laser then reshapes the cornea under it, so that light focuses where it should.",
    benefits: ["Flap made by laser, not a blade", "Vision often improves within days", "Treats several types of prescription", "Usually little discomfort"],
    suitableFor: ["Short-sightedness", "Long-sightedness", "Astigmatism"],
    facts: [{ label: "Flap edge", value: "About 20 mm" }],
  },
  prk: {
    text: "Laser vision correction on the surface of the cornea, without a flap. It can be an option when the cornea is too thin for LASIK. Healing takes longer and the first days can be sore.",
    benefits: ["No corneal flap", "An option for some thinner corneas", "Long-established method", "No flap that could move later"],
    suitableFor: ["Some people who cannot have LASIK", "People in contact sports or active jobs", "Short-sightedness and astigmatism"],
  },
  "cataract-surgery": {
    text: "The surgeon removes the cloudy lens through a very small opening, usually with ultrasound (phaco), and puts a clear artificial lens in its place.",
    benefits: ["Clears the cloudy lens", "Very small opening", "Usually home the same day", "Choice of lens implants"],
    suitableFor: ["Cloudy or faded vision from cataract", "Glare and trouble driving at night", "Cataract after an eye injury"],
    more: {
      questions: [
        {
          question: "Does cataract surgery hurt, and how long is recovery?",
          answer:
            "The eye is numbed, so most people feel pressure but not pain. Many notice clearer vision within a few days. Full healing takes several weeks, and you use eye drops during that time.",
        },
        {
          question: "Will I still need glasses afterwards?",
          answer:
            "With a standard lens, most people need glasses for reading. Trifocal and other premium lenses can reduce that need. They do not suit every eye, so the doctor will explain the choices after measuring yours.",
        },
      ],
      checklist: [
        { title: "Measured first:", text: "scans of your eye help the doctor choose the power of the new lens." },
        { title: "Day surgery:", text: "you normally go home the same day, with someone to accompany you." },
        { title: "Lens options:", text: "standard, toric (for astigmatism) and trifocal lenses can be discussed." },
      ],
      prompt: { title: "Is your vision getting cloudy?", text: "An examination shows whether it is cataract and when surgery makes sense.", button: "Book Consultation" },
    },
  },
  icl: {
    text: "A thin, soft lens is placed inside the eye, in front of the natural lens. No corneal tissue is removed. It can be an option when a prescription is too high for laser treatment.",
    benefits: ["No corneal tissue removed", "Can treat high prescriptions", "The lens can be taken out if needed", "Your natural lens stays in place"],
    suitableFor: ["High short-sightedness", "Corneas too thin for laser", "Adults with a stable prescription"],
  },
  "refractive-lens-exchange": {
    text: "The natural lens is replaced with an artificial one to correct the prescription. It is the same operation as cataract surgery, but it is done before the lens turns cloudy. It is mostly considered after 50.",
    benefits: ["Can correct high prescriptions", "Choice of lens implants", "Can reduce the need for reading glasses", "No cataract in that eye later"],
    suitableFor: ["People over 50 with a high prescription", "Long-sightedness that laser cannot treat well", "The first signs of cataract"],
  },
  "trifocal-lenses": {
    text: "Artificial lenses that focus at more than one distance. They replace the natural lens during cataract surgery or lens replacement, so you depend less on glasses.",
    benefits: ["Near, middle and far focus", "Less need for glasses", "Toric versions treat astigmatism", "Can be placed during cataract surgery"],
    suitableFor: ["People having cataract surgery", "People who want fewer glasses", "Eyes without other serious disease"],
  },
  cxl: {
    text: "Vitamin B2 drops and ultraviolet light make the cornea stiffer. The aim is to slow or stop keratoconus, a condition in which the cornea gets thinner and bulges forward.",
    benefits: ["Aims to stop keratoconus getting worse", "Strengthens the cornea", "Can lower the chance of needing a transplant", "Usually an outpatient treatment"],
    suitableFor: ["Keratoconus that is getting worse", "Other thinning of the cornea", "Bulging of the cornea after LASIK"],
  },
  "yag-argon-laser": {
    text: "Two lasers for different problems. YAG laser clears the cloudy film that can form after cataract surgery and can open a drainage path in some types of glaucoma. Argon laser treats parts of the retina.",
    benefits: ["No cut in the eye", "Usually a short clinic visit", "Eye drops numb the eye", "Usually home the same day"],
    suitableFor: ["Cloudy vision after cataract surgery", "Narrow drainage angles", "Some retina problems"],
  },
  "diabetic-eye-care": {
    text: "Diabetes can damage the retina before you notice any change in your sight. Regular eye checks find problems early, when treatment can do the most to protect your vision.",
    benefits: ["Finds changes early", "Regular checks of the retina", "Laser or injections when needed", "Advice you can share with your diabetes doctor"],
    suitableFor: ["Type 1 diabetes", "Type 2 diabetes", "Diabetes with blurred or changing vision"],
  },
  "vitreo-retinal-surgery": {
    text: "Surgery for serious problems at the back of the eye, such as a detached retina, a macular hole or bleeding inside the eye. Some of these need treatment very quickly.",
    benefits: ["Treats sight-threatening problems", "Works through very small openings", "Can repair a detached retina", "Can clear blood from inside the eye"],
    suitableFor: ["Retinal detachment", "Macular hole", "Serious diabetic eye disease"],
  },
  squint: {
    text: "Squint surgery adjusts the muscles that move the eyes so that they line up better. Ptosis surgery lifts an upper eyelid that hangs too low.",
    benefits: ["Improves how the eyes line up", "May reduce double vision", "Can help the eyes work together", "Lifts a drooping eyelid"],
    suitableFor: ["Eyes that turn in or out", "Double vision from misaligned eyes", "A drooping upper eyelid"],
  },
  "boston-keratoprosthesis": {
    text: "An artificial cornea for severe corneal damage. It is considered when a normal corneal transplant has failed or is unlikely to work, and it needs lifelong follow-up.",
    benefits: ["An option after failed transplants", "Gives light a clear path into the eye", "May bring back some useful vision"],
    suitableFor: ["Repeated corneal transplant failure", "Severe scarring of the cornea", "People who can attend regular checks"],
  },
  glaucoma: {
    text: "Glaucoma damages the optic nerve, often without early symptoms. Lost sight cannot be brought back, so the aim is to find it early and lower the eye pressure to protect the sight you have.",
    benefits: ["Eye pressure and nerve checks", "Eye drops, laser or surgery", "Aims to slow further damage", "A plan for long-term follow-up"],
    suitableFor: ["Open-angle glaucoma", "Angle-closure glaucoma", "High eye pressure or a family history"],
  },
  "intravitreal-injections": {
    text: "Medicine is injected into the eye to treat swelling or leaking blood vessels in the retina. The eye is numbed first, and most people need more than one injection.",
    benefits: ["Medicine goes where it is needed", "Can slow or reduce vision loss", "The injection itself takes seconds", "Usually home the same day"],
    suitableFor: ["Wet macular degeneration", "Diabetic swelling of the retina", "Blocked veins in the retina"],
  },
  "pascal-laser": {
    text: "A retina laser that places a pattern of small spots at once instead of one at a time. It is used for diabetic retinopathy and for some other problems of the retina.",
    benefits: ["Places several spots at once", "Even spacing between spots", "Very short laser pulses", "Sessions can be shorter"],
    suitableFor: ["Diabetic retinopathy", "Blocked veins in the retina", "Retinal tears"],
  },
};

/* The table at the bottom of the page. The options are slugs from treatmentsData.ts. */
export const concerns: { concern: string; options: string[]; urgent?: boolean }[] = [
  { concern: "I want to depend less on glasses or contact lenses", options: ["smile-pro", "femto-lasik", "prk", "icl"] },
  { concern: "I am over 40 and struggle to read menus or my phone", options: ["presbyond", "refractive-lens-exchange", "trifocal-lenses"] },
  { concern: "My vision is cloudy, or I was told I have cataract", options: ["cataract-surgery", "trifocal-lenses"] },
  { concern: "My vision became cloudy again after cataract surgery", options: ["yag-argon-laser"] },
  { concern: "I have diabetes and need an eye check", options: ["diabetic-eye-care", "pascal-laser", "intravitreal-injections"] },
  { concern: "Sudden flashes, new floaters or a shadow in my vision", options: ["vitreo-retinal-surgery", "pascal-laser"], urgent: true },
  { concern: "I have high eye pressure or glaucoma", options: ["glaucoma"] },
  { concern: "My eyes turn in or out, or an eyelid droops", options: ["squint"] },
  { concern: "I was told I have keratoconus or a thin cornea", options: ["cxl"] },
];
