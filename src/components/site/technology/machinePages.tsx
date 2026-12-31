/* DRAFT CONTENT for the machine pages (/technology/<slug>). The clinic's doctor must check all medical wording,
   times and advice here before the website goes live.

   The name, photo, drawing and key benefits come from technologyData.ts. The longer text and "Used For" come from
   technologyDetails.ts. This file adds the rest.
   To add a machine: one entry in each of the three files, with the same slug. A machine that is missing here still
   gets a page, without the sections below. */

export type MachinePageData = {
  /* Short facts under the top part of the page. Four fit best. */
  facts: { label: string; value: string }[];
  stepsHeading: string;
  steps: { title: string; text: string }[];
  /* Limits, risks and practical advice. */
  goodToKnow: string[];
  /* Slugs from treatmentsData.ts. */
  treatments: string[];
  questions: { question: string; answer: string }[];
};

export const machinePages: Record<string, MachinePageData> = {
  "smile-laser": {
    facts: [
      { label: "Type", value: "Laser treatment" },
      { label: "Laser time", value: "Under 10 seconds per eye" },
      { label: "Numbing", value: "Eye drops" },
      { label: "Going home", value: "Usually the same day" },
    ],
    stepsHeading: "What to Expect on Treatment Day",
    steps: [
      { title: "Final checks", text: "The team checks your eyes and your treatment plan again. Drops numb the surface of the eye." },
      { title: "The laser step", text: "You look at a light while the laser shapes a thin piece of tissue inside the cornea. You may feel light pressure." },
      { title: "Removing the tissue", text: "The surgeon takes the tissue out through one small opening. No flap is made." },
      { title: "Rest and follow-up", text: "Someone takes you home. You use the eye drops as told and come back so the doctor can check how the eye is healing." },
    ],
    goodToKnow: [
      "It does not suit everyone. A thin or irregular cornea, an unstable prescription or some eye diseases can rule it out.",
      "You may need to stop wearing contact lenses for some time before the eye scans. Ask the clinic how long.",
      "Dry eyes, glare and halos can happen afterwards. They often improve over the following weeks or months.",
      "It does not stop the need for reading glasses that comes with age.",
    ],
    treatments: ["smile-pro"],
    questions: [
      { question: "Is VISUMAX 800 the same as SMILE Pro?", answer: "No. VISUMAX 800 is the name of the laser. SMILE Pro is the name of the treatment done with it." },
      { question: "What if I move my eye during the laser?", answer: "The machine holds the eye gently in place with light suction while the laser works. If the contact is lost, the laser stops and the surgeon decides how to continue." },
      { question: "Which tests do I need first?", answer: "The doctor checks your prescription and the health of your eyes, and scans the shape and thickness of your cornea. The results show whether the treatment is suitable." },
    ],
  },
  "cataract-retina-system": {
    facts: [
      { label: "Type", value: "Surgery system" },
      { label: "Used in", value: "Operating room" },
      { label: "Used for", value: "Cataract and retina" },
      { label: "Time", value: "Depends on the operation" },
    ],
    stepsHeading: "How It Is Used in Cataract Surgery",
    steps: [
      { title: "Numbing the eye", text: "Drops or an injection near the eye stop the pain. The doctor tells you beforehand which one you will have." },
      { title: "Removing the cloudy lens", text: "Through a small incision, ultrasound from a thin tip breaks the lens into pieces, and the machine draws them out." },
      { title: "Placing the new lens", text: "The surgeon puts a clear lens implant in the same place. Its power was chosen from measurements taken before surgery." },
      { title: "Recovery", text: "You go home with eye drops and instructions. The doctor checks the eye again at your follow-up visits." },
    ],
    goodToKnow: [
      "Retina operations are different from cataract surgery. They can take longer and recovery is often slower.",
      "Every operation has risks, such as infection, bleeding or swelling. The doctor explains the ones that apply to you.",
      "Tell the team about all your medicines, especially blood thinners. Do not stop any of them on your own.",
      "How well you see afterwards also depends on the health of your retina and optic nerve.",
    ],
    treatments: ["cataract-surgery", "trifocal-lenses", "vitreo-retinal-surgery"],
    questions: [
      { question: "Is cataract surgery done with a laser on this machine?", answer: "No. The FAROS uses ultrasound to break up the cloudy lens. This method is called phaco, short for phacoemulsification." },
      { question: "Will I need stitches?", answer: "Often not after cataract surgery, because the incision is small and usually seals itself. The surgeon adds a stitch when the eye needs one." },
      { question: "Can cataract and retina surgery be done together?", answer: "Sometimes. The machine supports both, but the surgeon decides whether one combined operation or two separate ones is better for your eye." },
    ],
  },
  "cxl-system": {
    facts: [
      { label: "Type", value: "UV light treatment" },
      { label: "Time", value: "Often under an hour" },
      { label: "Numbing", value: "Eye drops" },
      { label: "Time off work", value: "About one week" },
    ],
    stepsHeading: "What to Expect During Cross-Linking",
    steps: [
      { title: "Numbing drops", text: "Drops numb the eye. In the most common method, the doctor then removes the thin surface layer of the cornea." },
      { title: "Vitamin B2 drops", text: "Riboflavin drops are placed on the cornea and given time to soak in." },
      { title: "UV light", text: "You look at a light while a measured dose of UV light reaches the cornea. This part takes minutes, depending on the method." },
      { title: "Healing", text: "A soft bandage lens usually protects the eye for several days while the surface grows back." },
    ],
    goodToKnow: [
      "The aim is to stop keratoconus from getting worse. It is not done to remove the need for glasses.",
      "Expect a gritty, watery eye that is sensitive to light for a few days. Vision is often blurred for some weeks.",
      "Stop wearing contact lenses before your corneal scans, for as long as the clinic tells you.",
      "Infection and scarring are uncommon but serious. If pain gets worse after the first days, or your vision drops, contact the doctor at once.",
    ],
    treatments: ["cxl"],
    questions: [
      { question: "Will my sight get better after cross-linking?", answer: "Some people see a little better later, but that is not the goal. The goal is to keep the sight you have by stopping the cornea from changing further." },
      { question: "Does it have to be repeated?", answer: "One treatment is enough for most people. The doctor keeps scanning the cornea, because keratoconus continues in a small number of eyes." },
      { question: "Can I wear contact lenses again?", answer: "Usually yes, once the surface has healed and the doctor agrees. The fit may need to be checked again." },
    ],
  },
  "optical-biometry": {
    facts: [
      { label: "Type", value: "Eye measurement" },
      { label: "Touches the eye", value: "No" },
      { label: "Time", value: "A few minutes" },
      { label: "Afterwards", value: "No recovery needed" },
    ],
    stepsHeading: "What to Expect During the Measurement",
    steps: [
      { title: "Sit at the machine", text: "You rest your chin and forehead on a support, so your head stays still." },
      { title: "Look at the light", text: "You look at a small light while the machine measures one eye and then the other. Blink normally between measurements." },
      { title: "Choose the lens", text: "The doctor uses the numbers to work out the lens power and talks with you about the types of lens implant." },
    ],
    goodToKnow: [
      "Contact lenses can change the shape of the cornea for a while. Ask the clinic when to stop wearing them before the test.",
      "Tell the doctor if you ever had laser vision correction, because the lens power is then calculated in a different way.",
      "A very dense cataract can block the light. The eye is then measured with ultrasound.",
      "Good measurements make the result more predictable, but some people still need glasses after surgery.",
    ],
    treatments: ["cataract-surgery", "trifocal-lenses"],
    questions: [
      { question: "Does the measurement hurt?", answer: "No. The machine uses light and nothing touches your eye." },
      { question: "Why are both eyes measured if only one has a cataract?", answer: "Comparing the two eyes helps the doctor notice a measurement that looks wrong, and helps in planning how both eyes will work together." },
      { question: "Why is it used for children with myopia?", answer: "In short-sightedness, the eye often grows too long. Measuring its length at each visit shows how fast this is happening." },
    ],
  },
  oct: {
    facts: [
      { label: "Type", value: "Eye scan" },
      { label: "Touches the eye", value: "No" },
      { label: "Time", value: "A few minutes" },
      { label: "Uses", value: "Light, not X-rays" },
    ],
    stepsHeading: "What to Expect During an OCT Scan",
    steps: [
      { title: "Getting ready", text: "You may get drops that widen the pupil if the view is not clear enough. They take some time to work." },
      { title: "The scan", text: "You rest your chin on a support and look at a small target. Each scan takes seconds, and nothing touches your eye." },
      { title: "The result", text: "The doctor looks at the layers of the retina, compares them with your earlier scans and explains what they show." },
    ],
    goodToKnow: [
      "If you get drops that widen the pupil, your vision can be blurred for a few hours. Do not drive until it is clear again.",
      "A dense cataract or bleeding inside the eye can make the pictures unclear.",
      "One scan does not always give the full answer. The doctor reads it together with your eye examination and other tests.",
      "Bring older scans or reports if you have them, so changes can be compared.",
    ],
    treatments: ["diabetic-eye-care", "glaucoma", "vitreo-retinal-surgery", "intravitreal-injections"],
    questions: [
      { question: "Is an OCT scan safe?", answer: "Yes. It uses light, not X-rays, and nothing touches the eye. It can be repeated as often as the doctor needs." },
      { question: "How often do I need a scan?", answer: "That depends on your condition. Some people need one scan, while others are scanned regularly to follow a disease or to see whether treatment is working." },
      { question: "Is it the same as a photo of the retina?", answer: "No. A photo shows the surface of the retina. OCT shows a cross-section, so the doctor can see fluid or thinning between its layers." },
    ],
  },
  "yag-argon-laser": {
    facts: [
      { label: "Type", value: "Laser treatment" },
      { label: "Laser time", value: "Usually a few minutes" },
      { label: "Numbing", value: "Eye drops" },
      { label: "Going home", value: "Usually the same day" },
    ],
    stepsHeading: "What to Expect During Laser Treatment",
    steps: [
      { title: "Drops", text: "Numbing drops are used. For most of these treatments you also get drops that change the size of the pupil." },
      { title: "The laser", text: "You sit with your chin on a support. The doctor may place a special lens on the eye to aim the laser. You may see flashes or hear clicks." },
      { title: "Checks afterwards", text: "The doctor may check your eye pressure and give you drops to use at home." },
      { title: "Follow-up", text: "You come back so the doctor can see how the treatment worked." },
    ],
    goodToKnow: [
      "Vision is usually blurred for some hours. Do not drive yourself home.",
      "New floaters are common after YAG laser and often settle.",
      "Eye pressure can rise for a short time, and inflammation can occur. A retinal detachment is a rare risk.",
      "Contact the doctor straight away if you get pain, many new floaters, flashes, a shadow or a drop in vision.",
    ],
    treatments: ["yag-argon-laser", "glaucoma", "diabetic-eye-care"],
    questions: [
      { question: "Has my cataract come back?", answer: "A cataract cannot grow back. After surgery, the thin membrane that holds the lens implant can turn cloudy. The YAG laser makes an opening in it so light can pass through again." },
      { question: "How soon will I see better after YAG laser?", answer: "Many people notice clearer sight within a day or so, once the drops wear off. How much it improves depends on the health of the rest of the eye." },
      { question: "Does argon laser bring back lost sight?", answer: "Usually not. It is used to seal or treat damaged parts of the retina, so that you do not lose more." },
    ],
  },
  "pascal-laser": {
    facts: [
      { label: "Type", value: "Retina laser" },
      { label: "Laser time", value: "Often 10 to 20 minutes" },
      { label: "Numbing", value: "Usually eye drops" },
      { label: "Going home", value: "Usually the same day" },
    ],
    stepsHeading: "What to Expect During Pascal Laser",
    steps: [
      { title: "Drops", text: "Drops widen the pupil and numb the eye. The pupil takes some time to open, so plan for a longer visit." },
      { title: "The laser", text: "You sit at the machine and the doctor places a contact lens on the eye. You see bright flashes as each pattern of spots is placed." },
      { title: "Going home", text: "Your vision stays blurred and sensitive to light for some hours. Bring sunglasses and someone to take you home." },
      { title: "Follow-up", text: "The doctor checks the retina again. Some people need more than one session." },
    ],
    goodToKnow: [
      "The aim is to protect the sight you have. It usually does not bring back sight already lost.",
      "Treating a large area can reduce side vision and night vision, which may affect driving.",
      "Some people feel a stinging or a dull ache. Tell the doctor, because the treatment can be paused or adjusted.",
      "If you have diabetes, control of blood sugar and blood pressure matters as much as the laser.",
    ],
    treatments: ["pascal-laser", "diabetic-eye-care", "vitreo-retinal-surgery"],
    questions: [
      { question: "How is it different from argon laser?", answer: "Older argon lasers usually place one spot at a time. Pascal places a pattern of spots with very short pulses, so treating a large area can be quicker and is often less painful." },
      { question: "How many sessions will I need?", answer: "It depends on how much of the retina needs treatment. The doctor can tell you after examining your eyes, and may add sessions later." },
      { question: "Can I have laser and eye injections?", answer: "Yes, some people need both. The doctor recommends a plan based on your scans and examination." },
    ],
  },
  "corneal-mapping": {
    facts: [
      { label: "Type", value: "Eye scan" },
      { label: "Touches the eye", value: "No" },
      { label: "Scan time", value: "A few seconds" },
      { label: "Afterwards", value: "No recovery needed" },
    ],
    stepsHeading: "What to Expect During the Scan",
    steps: [
      { title: "Before the visit", text: "Stop wearing your contact lenses for as long as the clinic tells you, so the cornea returns to its natural shape." },
      { title: "The scan", text: "You rest your chin on a support and look at a light with your eye wide open. The camera turns around for a few seconds." },
      { title: "Your map", text: "The doctor goes through the colour map, which shows where the cornea is steep, flat, thick or thin." },
    ],
    goodToKnow: [
      "Contact lenses are the most common reason for a misleading map. Hard lenses need a longer break than soft ones.",
      "The colours do not show a disease on their own. The doctor reads them together with your examination.",
      "Rubbing your eyes can make keratoconus worse. Tell the doctor if your eyes often itch.",
      "A normal map is only one part of the check before laser vision correction.",
    ],
    treatments: ["smile-pro", "femto-lasik", "prk", "cxl", "icl"],
    questions: [
      { question: "Why do I need this before laser vision correction?", answer: "Laser treatment removes some corneal tissue. If the cornea is too thin or has an early weakness, the laser could make it unstable, so the doctor may advise a different option." },
      { question: "Does the scan hurt?", answer: "No. It is a camera, and nothing touches your eye. You only have to keep still and not blink for a few seconds." },
      { question: "Should my family be checked if I have keratoconus?", answer: "It is worth asking. Keratoconus can run in families, and finding it early gives more options." },
    ],
  },
  "visual-field": {
    facts: [
      { label: "Type", value: "Vision test" },
      { label: "Touches the eye", value: "No" },
      { label: "Time", value: "About 5 to 10 minutes per eye" },
      { label: "Afterwards", value: "No recovery needed" },
    ],
    stepsHeading: "What to Expect During the Test",
    steps: [
      { title: "Getting comfortable", text: "One eye is covered and you rest your chin on a support. A lens may be placed in front of the eye being tested." },
      { title: "Press when you see a light", text: "Keep looking at the centre point. Press the button each time you notice a light, even a very faint one." },
      { title: "Your map", text: "The machine draws a map of what each eye can see. The doctor compares it with your earlier tests." },
    ],
    goodToKnow: [
      "You are not meant to see every light. Some are too faint on purpose, so do not worry about missing them.",
      "Blink normally, and ask for a break if you get tired.",
      "The first test is often less reliable because it is new to you. The doctor may ask you to repeat it.",
      "Bring all your glasses, including the ones you use for reading.",
    ],
    treatments: ["glaucoma"],
    questions: [
      { question: "I see well. Why do I need this test?", answer: "Glaucoma often affects side vision first, and most people do not notice it. The test can show a loss while your central sight is still good." },
      { question: "How often is it repeated?", answer: "The doctor decides from your risk and your earlier results. People with glaucoma repeat it regularly, because the change over time matters most." },
      { question: "What if I press the button by mistake?", answer: "One or two mistakes do not spoil the test. The machine checks how consistent your answers are and shows the doctor if the result is not reliable." },
    ],
  },
  "eye-ultrasound": {
    facts: [
      { label: "Type", value: "Ultrasound scan" },
      { label: "Touches the eye", value: "Yes, gently" },
      { label: "Time", value: "Usually a few minutes" },
      { label: "Uses", value: "Sound waves, no radiation" },
    ],
    stepsHeading: "What to Expect During the Ultrasound",
    steps: [
      { title: "Getting ready", text: "For a B-scan, a gel is usually put on your closed eyelid. For some A-scans, numbing drops are used and the probe touches the eye." },
      { title: "The scan", text: "The doctor moves the small probe gently and may ask you to look in different directions." },
      { title: "The result", text: "The picture or measurement appears on the screen during the scan, and the doctor explains what it means." },
    ],
    goodToKnow: [
      "You may feel light pressure, but the scan should not hurt. Tell the doctor if it does.",
      "If your eye was injured, say so before anyone touches it. The scan may have to wait.",
      "Gel can blur your sight for a short time until it is wiped away.",
      "Do not rub your eye after numbing drops, because you cannot feel a scratch until they wear off.",
    ],
    treatments: ["cataract-surgery", "vitreo-retinal-surgery"],
    questions: [
      { question: "Is it the same ultrasound used in pregnancy?", answer: "The idea is the same: sound waves make the picture. The eye probe is much smaller and made to show fine detail." },
      { question: "Why not use an OCT scan instead?", answer: "OCT uses light, which cannot pass through a dense cataract or blood. Sound waves can, so ultrasound shows the back of the eye when light cannot." },
      { question: "Do I need to prepare?", answer: "Usually not. Remove your contact lenses and eye make-up before the scan." },
    ],
  },
  "digital-phoropter": {
    facts: [
      { label: "Type", value: "Glasses test" },
      { label: "Touches the eye", value: "No" },
      { label: "Time", value: "Usually a few minutes" },
      { label: "Afterwards", value: "No recovery needed" },
    ],
    stepsHeading: "What to Expect During the Test",
    steps: [
      { title: "A starting point", text: "Your current glasses or a quick automatic measurement give the examiner a first estimate." },
      { title: "Which one is clearer?", text: "You look at letters through the machine while the lenses change. Say which choice is clearer, or that they look the same." },
      { title: "Your prescription", text: "The examiner checks both eyes together and gives you the result for glasses." },
    ],
    goodToKnow: [
      "There are no wrong answers. If two choices look the same, say so.",
      "Bring your current glasses and your last prescription.",
      "Children and some adults need drops before the test, which can blur near vision for some hours.",
      "High blood sugar can change your prescription for a while. Tell the examiner if you have diabetes.",
    ],
    /* Eye tests are not in the treatments list. */
    treatments: [],
    questions: [
      { question: "Is the digital test more accurate than the older one?", answer: "Both can give a good prescription. The digital version changes lenses faster and makes it easier to compare them, but the result still depends on your answers and the examiner." },
      { question: "Is this a full eye check?", answer: "No. It finds your prescription. It does not check for diseases such as glaucoma, so ask the doctor whether you need a full examination too." },
      { question: "How often should I have my glasses checked?", answer: "Many adults are checked every one to two years. Children, and people with diabetes or other eye problems, may need it more often. Come sooner if your sight changes." },
    ],
  },
};
