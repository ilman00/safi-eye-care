/* DRAFT CONTENT for the Technology page (/technology). The clinic must confirm its exact machines,
   and its doctor must check all medical wording here, before the website goes live.

   The name, photo, drawing, key benefits and order of the cards come from technologyData.ts.
   The key here is the slug from that file. */

export type TechnologyDetails = {
  text: string;
  usedFor: { title: string; text: string }[];
};

export const technologyDetails: Record<string, TechnologyDetails> = {
  "smile-laser": {
    text: "The VISUMAX 800 is the ZEISS femtosecond laser used for SMILE Pro vision correction. It shapes a thin piece of tissue inside the cornea in less than 10 seconds per eye. The surgeon then takes it out through one small opening. No flap is made. An eye examination with corneal scans shows whether your eyes are suitable.",
    usedFor: [
      { title: "Short-Sightedness (Myopia)", text: "Reduces the need for glasses or contact lenses for distance" },
      { title: "Astigmatism", text: "Can be corrected in the same treatment" },
      { title: "Flap-Free Correction", text: "An option for suitable patients who prefer no corneal flap" },
    ],
  },
  "cataract-retina-system": {
    text: "The FAROS is made by Oertli in Switzerland. The surgeon uses it in the operating room for both cataract and retina surgery. It breaks up and removes the cloudy lens, and it controls the flow of fluid and the pressure inside the eye while the surgeon works through small incisions.",
    usedFor: [
      { title: "Cataract Surgery", text: "Removes the cloudy lens so that a clear lens implant can take its place" },
      { title: "Retina Surgery", text: "Used in operations for retinal detachment and advanced diabetic eye disease" },
      { title: "Vitreous Surgery", text: "Removes the gel inside the eye when blood or scar tissue affects sight" },
    ],
  },
  "cxl-system": {
    text: "Corneal cross-linking uses vitamin B2 (riboflavin) drops and a measured dose of UV light to make the cornea stiffer. The aim is to stop keratoconus from getting worse. It does not replace glasses, and most people still need them afterwards.",
    usedFor: [
      { title: "Progressive Keratoconus", text: "For a cornea that is becoming thinner and more cone-shaped" },
      { title: "Corneal Ectasia", text: "For a cornea that weakens after laser vision correction" },
    ],
  },
  "optical-biometry": {
    text: "In cataract surgery, the cloudy lens is replaced by an implant whose power must fit your eye. The ZEISS IOLMaster uses light to measure the length of the eye and the curve of the cornea, and the doctor uses these numbers to choose the implant.",
    usedFor: [
      { title: "Cataract Surgery Planning", text: "Helps the doctor choose the power of the lens implant" },
      { title: "Premium Lens Selection", text: "Gives measurements needed for toric and multifocal lenses" },
      { title: "Myopia Monitoring", text: "Tracks the growth of the eye in children with short-sightedness" },
    ],
  },
  oct: {
    text: "OCT (optical coherence tomography) uses light to take cross-section pictures of the retina. The doctor can see its layers, measure their thickness and compare the pictures from one visit to the next. You look at a small target while the scan is taken.",
    usedFor: [
      { title: "Macular Disease", text: "Shows fluid, swelling and thinning in the centre of the retina" },
      { title: "Glaucoma", text: "Measures the nerve fibre layer around the optic nerve" },
      { title: "Diabetic Eye Disease", text: "Helps find and follow swelling caused by diabetes" },
    ],
  },
  "yag-argon-laser": {
    text: "These are two different lasers. The YAG laser makes a small opening in a cloudy membrane inside the eye. The argon laser makes tiny burns that seal or treat parts of the retina. Both are usually done with numbing drops, and you normally go home the same day.",
    usedFor: [
      { title: "YAG Laser Capsulotomy", text: "Clears the cloudiness that can develop behind a lens implant" },
      { title: "Argon Laser for the Retina", text: "Seals some retinal tears and treats diabetic changes" },
      { title: "Glaucoma Laser Treatment", text: "Helps lower eye pressure or prevent a sudden rise in some patients" },
    ],
  },
  "pascal-laser": {
    text: "PASCAL stands for pattern scanning laser. Older retina lasers place one spot at a time. This one places a pattern of spots with very short pulses, so a session can be quicker and is often less painful. The aim is to protect the sight you have, not to bring back sight already lost.",
    usedFor: [
      { title: "Diabetic Retinopathy", text: "Treats the retina when abnormal blood vessels threaten sight" },
      { title: "Retinal Vein Occlusion", text: "Used in some patients after a blocked vein in the retina" },
      { title: "Retinal Tears and Holes", text: "Seals around a tear to lower the risk of a detachment" },
    ],
  },
  "corneal-mapping": {
    text: "The Pentacam has a camera that turns around the front of the eye, takes a series of pictures and builds a detailed map of the cornea. The map shows its shape and thickness, which the doctor needs before deciding whether laser vision correction is safe for you.",
    usedFor: [
      { title: "Laser Correction Screening", text: "Helps show whether the cornea is suitable for laser treatment" },
      { title: "Keratoconus", text: "Helps find it early and follow changes over time" },
      { title: "Cataract Planning", text: "Helps plan a toric lens when there is astigmatism" },
    ],
  },
  "visual-field": {
    text: "During this test you look at a fixed point and press a button each time you see a small light. The result is a map of what each eye can see, including the side vision, where glaucoma often causes loss before a person notices it.",
    usedFor: [
      { title: "Glaucoma", text: "Helps find vision loss and shows whether it is getting worse" },
      { title: "Optic Nerve and Brain Conditions", text: "Shows patterns of vision loss that point to the cause" },
      { title: "Side-Vision Checks", text: "Used when side vision needs to be measured or documented" },
    ],
  },
  "eye-ultrasound": {
    text: "Ultrasound uses sound waves to look inside the eye when the doctor cannot see through it. The A-scan measures the length of the eye. The B-scan makes a picture of the inside of the eye, including the retina.",
    usedFor: [
      { title: "Dense Cataract", text: "Checks the back of the eye before surgery when the view is blocked" },
      { title: "Bleeding Inside the Eye", text: "Shows whether the retina is detached behind the blood" },
      { title: "Eye Injury", text: "Helps assess damage inside the eye when the doctor decides it is safe" },
    ],
  },
  "digital-phoropter": {
    text: "The phoropter holds the lenses you look through during an eye test. The digital version changes them electronically, so you can compare two choices quickly and tell the examiner which one is clearer.",
    usedFor: [
      { title: "Glasses Prescription", text: "Finds the lens power that gives you the clearest sight" },
      { title: "Contact Lens Check", text: "Gives the starting prescription for a contact lens fitting" },
      { title: "How the Eyes Work Together", text: "Checks the balance between both eyes" },
    ],
  },
};

/* The options are slugs from technologyData.ts. */
export const technologyConcerns: { concern: string; options: string[]; urgent?: boolean }[] = [
  { concern: "I want to depend less on glasses for distance", options: ["smile-laser", "corneal-mapping"] },
  { concern: "I want to know if my eyes are suitable for laser correction", options: ["corneal-mapping", "digital-phoropter"] },
  { concern: "My vision is cloudy, or I was told I have a cataract", options: ["optical-biometry", "cataract-retina-system"] },
  { concern: "I have diabetes and need an eye check", options: ["oct", "pascal-laser", "yag-argon-laser"] },
  { concern: "Sudden flashes, new floaters or a dark shadow in my vision", options: ["oct", "eye-ultrasound", "pascal-laser", "yag-argon-laser"], urgent: true },
  { concern: "I have high eye pressure or glaucoma", options: ["visual-field", "oct", "yag-argon-laser"] },
  { concern: "I have a thin cornea or keratoconus", options: ["corneal-mapping", "cxl-system"] },
  { concern: "My cataract is too dense for the doctor to see the retina", options: ["eye-ultrasound"] },
  { concern: "My vision became cloudy again after cataract surgery", options: ["yag-argon-laser"] },
  { concern: "I need a routine eye check or new glasses", options: ["digital-phoropter"] },
];

export const technologyQuestions: { question: string; answer: string }[] = [
  {
    question: "What is the ZEISS VISUMAX 800 used for?",
    answer:
      "It is the laser used for SMILE Pro, a flap-free treatment for short-sightedness with or without astigmatism. The laser step takes less than 10 seconds per eye, and the whole visit takes longer. An eye examination shows whether it suits you.",
  },
  {
    question: "What is an OCT scan used for?",
    answer:
      "An OCT scan shows the layers of the retina and the area around the optic nerve. It helps the doctor find and follow macular disease, diabetic swelling and glaucoma. The scan uses light, not X-rays.",
  },
  {
    question: "Why is the eye measured before cataract surgery?",
    answer:
      "The cloudy lens is replaced with an implant, and its power has to fit your eye. Optical biometry with the ZEISS IOLMaster measures the length of the eye and the curve of the cornea so the doctor can choose the implant. If the cataract is too dense for light to pass through, ultrasound can be used instead.",
  },
  {
    question: "What does Pentacam corneal mapping show?",
    answer:
      "It shows the shape and thickness of the cornea. The doctor uses it to look for keratoconus, to check whether laser vision correction is suitable and to plan some cataract lenses.",
  },
  {
    question: "What is the difference between an A-scan and a B-scan?",
    answer:
      "Both use ultrasound. An A-scan measures distances, such as the length of the eye before cataract surgery. A B-scan makes a picture of the inside of the eye, which helps when a dense cataract or bleeding blocks the view.",
  },
  {
    question: "Which tests are used for glaucoma?",
    answer:
      "The doctor usually combines several: eye pressure, an examination of the optic nerve, a visual field test and an OCT scan. No single test is enough for everyone, and the tests are often repeated to see whether anything has changed.",
  },
  {
    question: "Do these eye tests hurt?",
    answer:
      "Most of them do not touch the eye at all. For an ultrasound, the probe rests gently on the closed eyelid or on the eye after numbing drops. Some visits also need drops that widen the pupil, which can blur your vision for a few hours, so ask whether you should drive afterwards.",
  },
];
