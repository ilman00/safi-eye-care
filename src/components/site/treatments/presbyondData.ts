import type { TreatmentPageData } from "./treatmentPages";

/* DRAFT CONTENT: the clinic must confirm that it offers PRESBYOND, and its doctor must check
   all medical wording and numbers here, before the website goes live.
   Text that starts with "Placeholder" must be replaced. */
export const presbyond: TreatmentPageData = {
  meta: {
    title: "PRESBYOND Blended Vision | Safi Eye Care",
    description: "How PRESBYOND laser blended vision treats the need for reading glasses, who it may suit, how it compares with other options, and what to expect.",
  },
  hero: {
    heading: "PRESBYOND blended vision,",
    highlight: "for less need of reading glasses",
    text: "A laser treatment for people whose near vision has changed with age. One eye is set mainly for distance and the other mainly for near, and the two work together.",
    button: "Book a PRESBYOND Assessment",
    points: ["Made for age-related near vision loss", "Both eyes work together", "Planned from your eye scans"],
    art: "blendedView",
  },
  intro: {
    heading: "Why Does Reading Get Harder After 40?",
    text: "If you hold your phone further away to read it, you may have presbyopia. The natural lens inside the eye becomes stiffer with age, so it cannot change shape enough to focus on close things. This is a normal part of ageing, not a disease, and it happens to nearly everyone, even people who never needed glasses.",
    art: "nearFocus",
    caption: "Reading with presbyopia. The stiff lens cannot bend the light enough, so it would only come into focus behind the retina.",
  },
  reasons: {
    heading: "What Is PRESBYOND Blended Vision?",
    items: [
      { title: "Each eye has a main task", text: "A laser reshapes the cornea of each eye. The dominant eye is set for distance. The other eye is made slightly short-sighted, so it sees better up close." },
      { title: "The two ranges overlap", text: "The laser also increases the depth of focus of each eye. This creates a shared middle area, called the blend zone, which helps with things like a computer screen." },
      { title: "A smaller difference between the eyes", text: "In classic monovision, the gap between the two eyes is often larger. A smaller gap is meant to make the change easier to get used to." },
    ],
    art: "focusRanges",
    caption: "A simple picture of the distances each eye covers. The real ranges are different for each person.",
  },
  journey: {
    heading: "Your PRESBYOND Journey",
    text: "From the first eye test to getting used to your new vision, this is what usually happens.",
    steps: [
      { title: "Eye examination", text: "We test your vision, scan your corneas, check for dry eye and cataract, and find out which eye is dominant." },
      { title: "Trying it with contact lenses", text: "You may be asked to wear trial lenses, one for distance and one for near. This gives you an idea of how it feels before you decide." },
      { title: "Treatment day", text: "Drops numb your eyes and you stay awake. Both eyes are usually treated in one visit, and you go home the same day." },
      { title: "The first days", text: "Your vision may be blurred or change during the day. Use your eye drops as told, do not rub your eyes, and do not drive until the doctor says you can." },
      { title: "Getting used to it", text: "Your brain needs time to learn to use both eyes in this new way. It often takes some weeks, and sometimes longer. The doctor checks your progress at follow-up visits." },
    ],
  },
  procedure: {
    heading: "How Your Eyes Share the Work",
    text: "Each eye does one part of the job better, and your brain puts the two pictures together.",
    stages: [
      { art: "distanceEye", title: "One eye looks after distance", text: "This is usually your dominant eye. It is set to see clearly far away, such as road signs and faces across a room." },
      { art: "nearEye", title: "The other looks after near", text: "It is set to see better up close, such as a phone or a menu. On its own, it is less sharp for distance." },
      { art: "bothEyes", title: "Together they cover more", text: "With both eyes open, your brain uses the clearer picture for each distance, with no need to think about it." },
    ],
  },
  comparison: {
    heading: "PRESBYOND and Other Options Compared",
    text: "There is more than one way to treat presbyopia. Your age, your corneas and your natural lens all matter.",
    columns: [{ label: "PRESBYOND" }, { label: "Lens Exchange", slug: "refractive-lens-exchange" }, { label: "Classic Monovision" }],
    rows: [
      { label: "How it works", values: ["A laser reshapes both corneas so their focus overlaps", "The natural lens is replaced with an artificial one", "A laser sets one eye for distance and one for near"] },
      { label: "Where it is done", values: ["On the cornea, at the front of the eye", "Inside the eye, like cataract surgery", "On the cornea, at the front of the eye"] },
      { label: "Often considered", values: ["From about 40 to 60, with a clear natural lens", "Usually after 50, or when a cataract is starting", "From about 40, with a clear natural lens"] },
      { label: "Getting used to it", values: ["Often some weeks", "Depends on the lens that is used", "Can be harder, as the eyes differ more"] },
      { label: "Can it be undone?", values: ["Not fully, but more laser treatment may be possible", "No, the natural lens cannot be put back", "Not fully, but more laser treatment may be possible"] },
    ],
    note: "This is general information. Your doctor will tell you what applies to your eyes.",
  },
  suitability: {
    heading: "Is PRESBYOND Right for You?",
    text: "Only a full eye examination can answer this. These lists show what the doctor looks at.",
    good: {
      title: "It may suit you if",
      items: [
        { title: "You are about 40 to 60", text: "And you now need glasses to read or see your phone." },
        { title: "Your corneas are healthy", text: "They are thick enough and have a regular shape." },
        { title: "Your natural lens is clear", text: "There is no cataract affecting your sight." },
        { title: "The trial lenses feel comfortable", text: "You can manage well with one eye set for distance and one for near." },
      ],
    },
    notGood: {
      title: "Another option may be better if",
      items: [
        { title: "You have a cataract", text: "Cataract surgery can treat the cloudy lens and your focus at the same time." },
        { title: "You have keratoconus or very dry eyes", text: "Laser treatment can weaken a thin cornea, and dry eye needs treatment first." },
        { title: "Your work needs very sharp distance vision", text: "Pilots and professional drivers, for example, should talk about this with the doctor first." },
        { title: "The trial lenses do not feel right", text: "If you cannot get used to the lenses, the laser result may bother you too." },
      ],
    },
    button: "Book Your Assessment",
  },
  lifeAfter: {
    heading: "Where Blended Vision Can Help",
    text: "These are everyday moments when people often reach for their reading glasses.",
    cards: [
      { art: "reading", title: "Reading", text: "Messages, menus and price tags. You may still want glasses for tiny print or in poor light." },
      { art: "computer", title: "Screens", text: "A computer sits at a middle distance, where the two eyes overlap." },
      { art: "travel", title: "Out and about", text: "Look from a message on your phone to a sign across the street without changing glasses." },
    ],
  },
  faq: {
    heading: "Questions About PRESBYOND",
    text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
    items: [
      { question: "Will I still need glasses after PRESBYOND?", answer: "Many people need reading glasses much less, but no surgery can promise that you will never need them. You may still want them for very small print, for long periods of close work or in dim light. Some people also like to wear glasses for driving at night." },
      { question: "How is it different from classic monovision?", answer: "Both set one eye for distance and one for near. In classic monovision the difference between the eyes is often larger. PRESBYOND uses a smaller difference and gives each eye more depth of focus, so the two ranges overlap in the middle." },
      { question: "Is PRESBYOND the same as LASIK?", answer: "It is usually done in the same way as LASIK: the surgeon makes a thin flap in the cornea and an excimer laser reshapes the tissue under it. What is different is the plan for each eye, which is designed for presbyopia." },
      { question: "Does it hurt?", answer: "Your eyes are numbed with drops, so you should not feel pain during the treatment. You may feel some pressure. For a few hours afterwards your eyes can sting, burn or water." },
      { question: "How long does it take to get used to it?", answer: "It is different for each person. Many people get used to it over some weeks, and some take longer. A few people do not get used to it and may need more treatment or glasses." },
      { question: "What are the risks?", answer: "Every operation has risks. After PRESBYOND these can include dry eyes, glare or halos at night, less sharp distance vision in one eye, weaker depth perception, a result that needs more treatment, and, rarely, infection or loss of vision. Your doctor will go through them with you before you decide." },
      { question: "Will the result last?", answer: "The change to the cornea is permanent, but the natural lens keeps ageing. Your near vision can change again over the years, and a cataract can still develop later in life." },
      { question: "How much does PRESBYOND cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
    ],
  },
};
