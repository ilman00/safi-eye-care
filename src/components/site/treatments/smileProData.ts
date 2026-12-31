import type { TreatmentPageData } from "./treatmentPages";

/* DRAFT CONTENT: the clinic must confirm that it offers SMILE Pro, and its doctor must check
   all medical wording and numbers here, before the website goes live.
   Text that starts with "Placeholder" must be replaced. */
export const smilePro: TreatmentPageData = {
  meta: {
    title: "SMILE Pro Laser Eye Surgery | Safi Eye Care",
    description: "How SMILE Pro laser vision correction works, who it may suit, how it compares with LASIK and PRK, and what to expect afterwards.",
  },
  hero: {
    heading: "SMILE Pro laser eye surgery,",
    highlight: "without a corneal flap",
    text: "A laser treatment for short-sightedness and astigmatism, done through one small opening in the cornea. The first step is an eye examination to see if it suits you.",
    button: "Book a SMILE Pro Assessment",
    points: ["No corneal flap", "One small opening", "Planned from your eye scans"],
    art: "eyeFront",
  },
  intro: {
    heading: "What Is SMILE Pro?",
    text: "SMILE stands for small incision lenticule extraction. A laser shapes a thin, lens-like piece of tissue, called a lenticule, inside the cornea. The surgeon takes it out through a small opening. This changes the curve of the cornea so that light focuses where it should, and you depend less on glasses.",
    art: "corneaLabelled",
    caption: "The cornea seen from the side. The lenticule is drawn thicker than it really is so you can see it.",
  },
  reasons: {
    heading: "Why Patients Ask About SMILE Pro",
    items: [
      { title: "A small opening", text: "The opening is usually about 2 to 3 mm long. A LASIK flap has an edge of about 20 mm." },
      { title: "A short laser step", text: "The laser part usually takes less than 10 seconds for each eye. The full visit takes longer." },
      { title: "Less effect on corneal nerves", text: "Fewer surface nerves are cut than in LASIK, so dry eye after surgery tends to be less common." },
    ],
    art: "openingCompare",
    caption: "The cornea seen from the front. The red line shows where the surface is opened.",
  },
  journey: {
    heading: "Your SMILE Pro Journey",
    text: "From the first eye test to the last check-up, this is what usually happens.",
    steps: [
      { title: "Eye examination", text: "We test your vision and scan the shape and thickness of your cornea. If you wear contact lenses, you may need to stop for some time before the scans." },
      { title: "Your plan", text: "The doctor explains whether SMILE Pro suits your eyes, what result is realistic, the risks and the other options." },
      { title: "Treatment day", text: "Drops numb your eyes, so you should feel pressure but not pain. You look at a light while the laser works." },
      { title: "Going home", text: "You rest and use the eye drops as told. Someone else should take you home, because you should not drive that day." },
      { title: "Follow-up visits", text: "The doctor checks how your eyes are healing and tells you when to go back to driving, sport and swimming." },
    ],
  },
  procedure: {
    heading: "What Happens Inside the Cornea",
    text: "The treatment has three parts, and all of them take place in the clear front layer of the eye.",
    stages: [
      { art: "corneaLaser", title: "The laser shapes the lenticule", text: "Its size and shape come from your prescription and your eye scans." },
      { art: "corneaRemove", title: "The surgeon takes it out", text: "It comes out through the small opening. No flap is lifted." },
      { art: "corneaReshaped", title: "The cornea has a new curve", text: "A flatter centre helps light focus on the retina. The dotted line shows the old curve." },
    ],
  },
  viewSlider: {
    heading: "How Short-Sightedness Changes the View",
    text: "Distant things look blurred when light focuses in front of the retina. Laser vision correction aims to move that focus back. Drag the handle to compare the two views.",
    note: "This is a drawing, not a patient's result. Results differ from person to person.",
  },
  comparison: {
    heading: "SMILE Pro, LASIK and PRK Compared",
    text: "All three reshape the cornea. The best choice depends on your eyes, not only on the method.",
    columns: [{ label: "SMILE Pro" }, { label: "LASIK", slug: "femto-lasik" }, { label: "PRK", slug: "prk" }],
    rows: [
      { label: "Corneal flap", values: ["No flap", "Flap lifted and put back", "No flap; surface layer removed"] },
      { label: "Opening", values: ["About 2 to 3 mm", "Flap edge of about 20 mm", "Surface heals over the area"] },
      { label: "Usual activities", values: ["Often within a day or two", "Often within a day or two", "Vision can stay blurry for some weeks"] },
      { label: "Risk of dry eye", values: ["Lower than LASIK", "Highest of the three", "Lower than LASIK"] },
      { label: "Can correct", values: ["Short sight and astigmatism", "Short sight, long sight and astigmatism", "Short sight, long sight and astigmatism"] },
    ],
    note: "This is general information. Your doctor will tell you what applies to your eyes.",
  },
  suitability: {
    heading: "Is SMILE Pro Right for You?",
    text: "Only a full eye examination can answer this. These lists show what the doctor looks at.",
    good: {
      title: "It may suit you if",
      items: [
        { title: "You are 18 or older", text: "Your eyes should have finished growing." },
        { title: "Your prescription is stable", text: "It has not changed for at least one year." },
        { title: "You are short-sighted", text: "With or without astigmatism, within the range the laser can treat." },
        { title: "Your corneas are healthy", text: "They are thick enough and have a regular shape." },
      ],
    },
    notGood: {
      title: "Another option may be better if",
      items: [
        { title: "You have keratoconus", text: "Laser vision correction can weaken a cornea that is already thin." },
        { title: "Your eyes are very dry", text: "Dry eye should be treated before any surgery is planned." },
        { title: "You are pregnant or breastfeeding", text: "Your prescription can change during this time." },
        { title: "You have a cataract or need reading glasses", text: "SMILE Pro does not treat either of these." },
      ],
    },
    button: "Book Your Assessment",
  },
  lifeAfter: {
    heading: "Life With Less Need for Glasses",
    text: "Many people choose laser vision correction for everyday reasons like these.",
    cards: [
      { art: "sport", title: "Sport", text: "Play without glasses that slip or break, once your doctor says it is safe." },
      { art: "glasses", title: "Daily routine", text: "Less searching for glasses in the morning and less lens cleaning." },
      { art: "travel", title: "Travel", text: "Fewer things to pack, and a clear view when you arrive." },
    ],
  },
  faq: {
    heading: "Questions About SMILE Pro",
    text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
    items: [
      { question: "Does SMILE Pro hurt?", answer: "Your eyes are numbed with drops, so you should not feel pain during the treatment. You may feel some pressure. For a few hours afterwards your eyes can sting, burn or water." },
      { question: "How long does recovery take?", answer: "Many people return to their usual routine within a day or two. Vision can keep changing for some weeks while the eye heals. Your doctor will tell you when you can drive, play sport and swim." },
      { question: "How is it different from LASIK?", answer: "In LASIK, the surgeon lifts a thin flap and a laser reshapes the tissue under it. In SMILE Pro there is no flap: a small piece of tissue comes out through a small opening. LASIK can also treat long-sightedness, which SMILE Pro usually does not." },
      { question: "Will I never need glasses again?", answer: "The change to the cornea is permanent, but no surgery can promise that you will never need glasses. Your eyes can still change, and most people need reading glasses from their forties." },
      { question: "What are the risks?", answer: "Every operation has risks. After SMILE Pro these can include dry eyes, glare or halos at night, a result that is slightly too strong or too weak, and, rarely, infection or loss of vision. Your doctor will go through them with you before you decide." },
      { question: "How much does SMILE Pro cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
    ],
  },
};
