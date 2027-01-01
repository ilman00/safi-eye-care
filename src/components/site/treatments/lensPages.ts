import type { TreatmentPageData } from "./treatmentPages";

/* DRAFT CONTENT: the clinic must confirm that it offers these treatments, and its doctor must check
   all medical wording and numbers here, before the website goes live.
   Text that starts with "Placeholder" must be replaced. */
export const lensPages: Record<string, TreatmentPageData> = {
  "cataract-surgery": {
    meta: {
      title: "Cataract and Phaco Surgery | Safi Eye Care",
      description: "What a cataract is, how phaco surgery replaces the cloudy lens, which lens implants there are, and what recovery is like.",
    },
    hero: {
      heading: "Cataract surgery,",
      highlight: "to replace a cloudy lens with a clear one",
      text: "A cataract makes sight cloudy, faded or full of glare. In phaco surgery the cloudy lens is removed through a very small opening and a clear artificial lens takes its place.",
      button: "Book a Cataract Check",
      points: ["Very small opening", "Usually home the same day", "Choice of lens implants"],
      art: "cataractHero",
    },
    intro: {
      heading: "What Is a Cataract?",
      text: "Behind the coloured part of the eye there is a natural lens. A cataract means that this lens has become cloudy. Light scatters instead of focusing on the retina. It happens to most people as they get older, but it can also follow an injury, diabetes or long use of steroid medicine.",
      art: "cataractLabelled",
      caption: "The eye seen from the side. The cloudy lens scatters the light before it reaches the retina.",
    },
    reasons: {
      heading: "Signs You May Have a Cataract",
      items: [
        { title: "Cloudy or faded sight", text: "Colours look dull or yellowish, as if you were looking through a dirty window." },
        { title: "Glare and halos", text: "Headlights and bright sun bother you, and driving at night becomes harder." },
        { title: "Glasses stop helping", text: "Your prescription changes often, or new glasses do not make things clear." },
      ],
      art: "cataractView",
      caption: "A drawing of how the same street can look with a clear lens and with a cataract.",
    },
    journey: {
      heading: "Your Cataract Surgery Journey",
      text: "From the first eye test to the last check-up, this is what usually happens.",
      steps: [
        { title: "Eye examination", text: "We check how much the cataract affects you and look at the rest of the eye, including the retina and the eye pressure." },
        { title: "Measuring your eye", text: "Scans help the doctor choose the power of the new lens. You also talk about the type of lens and about glasses afterwards." },
        { title: "Surgery day", text: "Drops, or an injection near the eye, take away the pain. You are usually awake. The operation often takes 20 to 45 minutes, and someone should take you home." },
        { title: "The first days", text: "Sight can be blurry and the eye a little sore. It usually gets clearer over several days. Use your drops and do not rub the eye." },
        { title: "Follow-up visits", text: "Most eyes settle within four to six weeks. New glasses are usually tested after that. If both eyes need surgery, they are often done on different days." },
      ],
    },
    procedure: {
      heading: "How Phaco Surgery Works",
      text: "Phaco is short for phacoemulsification. It means that ultrasound breaks up the cloudy lens.",
      stages: [
        { art: "phacoOpen", title: "A very small opening", text: "The surgeon makes it at the edge of the cornea. It usually needs no stitches." },
        { art: "phacoBreak", title: "The cloudy lens comes out", text: "A thin ultrasound tip breaks the lens into pieces and draws them out." },
        { art: "phacoImplant", title: "A clear lens goes in", text: "The artificial lens unfolds inside the eye and stays there for life." },
      ],
    },
    comparison: {
      heading: "Lens Implants Compared",
      text: "The type of lens affects how much you will need glasses. No lens is best for everyone.",
      columns: [{ label: "Standard Lens" }, { label: "Toric Lens" }, { label: "Trifocal Lens", slug: "trifocal-lenses" }],
      rows: [
        { label: "Made for", values: ["Clear sight at one distance, usually far", "The same, and it also corrects astigmatism", "Far, middle and near distances"] },
        { label: "Glasses afterwards", values: ["Usually needed for reading", "Usually needed for reading", "Often needed less"] },
        { label: "Halos at night", values: ["Less common", "Less common", "More common, often easier with time"] },
        { label: "Who it suits", values: ["Most people", "People with astigmatism", "Healthy eyes without other serious disease"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is It Time for Cataract Surgery?",
      text: "A cataract does not always need surgery at once. What matters is how much it affects your life.",
      good: {
        title: "Surgery may help if",
        items: [
          { title: "Daily tasks are harder", text: "Such as reading, driving, cooking or seeing faces." },
          { title: "New glasses do not help", text: "The blur comes from the cloudy lens and not from your prescription." },
          { title: "Glare makes driving unsafe", text: "Especially at night or in low sun." },
          { title: "The doctor cannot see your retina", text: "A dense cataract can hide other diseases, such as those caused by diabetes." },
        ],
      },
      notGood: {
        title: "The doctor may wait or treat something else first if",
        items: [
          { title: "Your sight is still good", text: "Glasses and better light may be enough for now." },
          { title: "You have an eye or eyelid infection", text: "It must clear before surgery is safe." },
          { title: "Diabetic eye disease is active", text: "The retina may need treatment before the cataract." },
          { title: "Another disease limits your sight", text: "Surgery cannot repair damage from glaucoma or macular disease." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "What Can Get Easier",
      text: "These are the everyday things people with a cataract often miss.",
      cards: [
        { art: "reading", title: "Reading", text: "Print looks sharper with more contrast. You may still need reading glasses." },
        { art: "travel", title: "Going out", text: "See signs and faces more clearly, with less trouble from glare." },
        { art: "family", title: "Time with family", text: "Colours and faces look clearer. Many people feel safer moving around too." },
      ],
    },
    faq: {
      heading: "Questions About Cataract Surgery",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Does cataract surgery hurt?", answer: "The eye is numbed, so most people feel pressure or movement but no pain. You see light but not the operation itself. Afterwards the eye can feel gritty for a few days." },
        { question: "Does a cataract have to be \"ripe\" before surgery?", answer: "No. This is an old idea. Today surgery is usually done when the cataract affects your daily life. Waiting until it is very hard can make the operation more difficult." },
        { question: "Can a cataract come back?", answer: "No. But the thin membrane behind the new lens can turn cloudy months or years later. A short YAG laser treatment can usually clear it." },
        { question: "Will I need glasses afterwards?", answer: "With a standard lens, most people need glasses for reading. Trifocal lenses can reduce that need, but they do not suit every eye. No lens can promise that you will never need glasses." },
        { question: "What are the risks?", answer: "Serious problems are uncommon. They include infection, bleeding, swelling, a retinal detachment, a problem with the position of the lens and, rarely, loss of sight. Contact the clinic at once if you get strong pain, more redness, flashes, a shadow or a drop in vision." },
        { question: "How much does cataract surgery cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here. The type of lens usually changes the price." },
      ],
    },
  },

  icl: {
    meta: {
      title: "ICL (Implantable Lens) | Safi Eye Care",
      description: "How an ICL corrects high short sight without removing corneal tissue, who it may suit, how it compares with laser, and what to expect.",
    },
    hero: {
      heading: "ICL implantable lens,",
      highlight: "for eyes that laser may not suit",
      text: "A thin, soft lens is placed inside the eye, in front of your natural lens. It can be an option when your prescription is too high, or your cornea too thin, for laser treatment.",
      button: "Book an ICL Assessment",
      points: ["No corneal tissue removed", "Can treat high short sight", "The lens can be taken out"],
      art: "iclHero",
    },
    intro: {
      heading: "What Is an ICL?",
      text: "ICL stands for implantable collamer lens. It works a little like a contact lens, but it sits inside the eye, behind the coloured iris and in front of your natural lens. Your natural lens stays in place, so the eye can still focus as before. You do not feel the ICL or take it out at night.",
      art: "iclLabelled",
      caption: "The eye seen from the side. The ICL, in red, sits between the iris and the natural lens.",
    },
    reasons: {
      heading: "Why Patients Ask About ICL",
      items: [
        { title: "It can treat high prescriptions", text: "Laser has limits, because it removes tissue. An ICL adds a lens instead." },
        { title: "The cornea keeps its thickness", text: "Only a small opening is made, so it can be an option for some thin corneas." },
        { title: "It can be removed", text: "If your eyes change or you need cataract surgery later, the surgeon can take the lens out with another operation." },
      ],
      art: "iclLens",
      caption: "The lens seen from the front. The real one is only a little larger than a shirt button and is soft enough to fold.",
    },
    journey: {
      heading: "Your ICL Journey",
      text: "From the first eye test to the last check-up, this is what usually happens.",
      steps: [
        { title: "Eye examination", text: "We test your vision and measure the space inside the front of the eye. There must be enough room for the lens. We also count the cells on the inner side of the cornea." },
        { title: "Ordering your lens", text: "The size and power are chosen for each eye. The lens may have to be ordered, so surgery is usually on a later day." },
        { title: "Surgery day", text: "The eye is numbed and the pupil widened with drops. The operation is short, and you go home the same day with someone to accompany you." },
        { title: "The first days", text: "Many people see better within a day or so. Use your drops, do not rub the eye, and keep water out of it." },
        { title: "Checks every year", text: "The doctor measures the eye pressure and the position of the lens soon after surgery, and then regularly for as long as you have it." },
      ],
    },
    procedure: {
      heading: "How the Lens Is Placed",
      text: "The lens is folded, goes in through a small opening and unfolds inside the eye.",
      stages: [
        { art: "iclFold", title: "A small opening", text: "The folded lens goes in at the edge of the cornea. Stitches are usually not needed." },
        { art: "iclOpenOut", title: "The lens unfolds", text: "It opens gently in the space in front of the iris." },
        { art: "iclPlaced", title: "It moves behind the iris", text: "The surgeon tucks the corners behind the iris, so other people cannot see the lens." },
      ],
    },
    viewSlider: {
      heading: "How Short Sight Changes the View",
      text: "With high short sight, everything beyond a short distance is blurred without glasses. The ICL aims to move the focus back onto the retina. Drag the handle to compare the two views.",
      note: "This is a drawing, not a patient's result. Results differ from person to person.",
    },
    comparison: {
      heading: "ICL and Laser Compared",
      text: "Both can reduce the need for glasses. Your prescription and the measurements of your eye decide which is safer.",
      columns: [{ label: "ICL" }, { label: "SMILE Pro", slug: "smile-pro" }, { label: "Femto LASIK", slug: "femto-lasik" }],
      rows: [
        { label: "How it works", values: ["Adds a lens inside the eye", "Reshapes the cornea without a flap", "Reshapes the cornea under a flap"] },
        { label: "Corneal tissue", values: ["None removed", "A thin piece is removed", "A thin layer is removed"] },
        { label: "High short sight", values: ["Often possible", "Up to a limit", "Up to a limit"] },
        { label: "Can it be undone?", values: ["The lens can be taken out", "No", "No"] },
        { label: "Main extra risks", values: ["Raised eye pressure and cataract", "Dry eye, glare", "Dry eye, glare, flap problems"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is ICL Right for You?",
      text: "Only a full eye examination can answer this. These lists show what the doctor looks at.",
      good: {
        title: "It may suit you if",
        items: [
          { title: "You are about 21 to 45", text: "This is the usual age range for this lens." },
          { title: "Your short sight is high", text: "With or without astigmatism, and stable for at least one year." },
          { title: "Your cornea is too thin for laser", text: "But otherwise healthy." },
          { title: "There is enough space in your eye", text: "Scans show this before surgery is planned." },
        ],
      },
      notGood: {
        title: "Another option may be better if",
        items: [
          { title: "The front of your eye is shallow", text: "The lens could block the flow of fluid and raise the eye pressure." },
          { title: "You have glaucoma or a cataract", text: "These need their own treatment." },
          { title: "Your cornea has too few inner cells", text: "Surgery inside the eye can reduce them further." },
          { title: "You are pregnant or breastfeeding", text: "Your prescription can change during this time." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "Life With Less Need for Glasses",
      text: "People with a high prescription often notice the change most in moments like these.",
      cards: [
        { art: "glasses", title: "Waking up", text: "See the room without reaching for thick glasses first." },
        { art: "sport", title: "Sport", text: "Play without glasses, once your doctor says it is safe." },
        { art: "travel", title: "Travel", text: "Fewer lenses and solutions to pack." },
      ],
    },
    faq: {
      heading: "Questions About ICL",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Can I feel or see the lens?", answer: "No. It sits behind the iris, where there is no feeling. Other people cannot see it either." },
        { question: "How long does the lens last?", answer: "It is made to stay in the eye for many years. It is usually taken out if you need cataract surgery later in life." },
        { question: "Will I still need reading glasses?", answer: "The ICL does not stop the loss of near focus that comes with age. Most people need reading glasses from their forties." },
        { question: "Are both eyes done together?", answer: "This depends on the surgeon. Some treat both eyes on the same day, and others leave some days between them." },
        { question: "What are the risks?", answer: "Every operation has risks. With an ICL these can include raised eye pressure, a cataract, halos at night, loss of cells inside the cornea, a lens that has to be exchanged and, rarely, infection or loss of vision. Contact the clinic at once if you get strong pain, redness or a drop in vision." },
        { question: "How much does ICL cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  "trifocal-lenses": {
    meta: {
      title: "Trifocal and Premium Lens Implants | Safi Eye Care",
      description: "How trifocal, extended-focus and toric lens implants can reduce the need for glasses, who they suit, and their limits.",
    },
    hero: {
      heading: "Trifocal and premium lenses,",
      highlight: "for far, middle and near",
      text: "When the natural lens is replaced, for example in cataract surgery, you can choose the type of artificial lens. Some types focus at more than one distance, so you depend less on glasses.",
      button: "Book a Lens Consultation",
      points: ["More than one distance", "Can correct astigmatism", "Placed during lens surgery"],
      art: "trifocalHero",
    },
    intro: {
      heading: "What Is a Trifocal Lens?",
      text: "A standard lens implant gives clear sight at one distance, usually far away. A trifocal lens has very fine rings that share the light between three distances: far, middle and near. Your brain learns to use the picture it needs.",
      art: "trifocalRings",
      caption: "Lens implants seen from the front. The rings are drawn larger than they really are.",
    },
    reasons: {
      heading: "What Different Lenses Cover",
      items: [
        { title: "Trifocal lenses", text: "Cover far, middle and near distances. Many people read a phone or menu without glasses." },
        { title: "Extended-focus lenses", text: "Cover far and middle distances, usually with fewer halos. You may still need glasses for small print." },
        { title: "Toric lenses", text: "Correct astigmatism. Standard, extended-focus and trifocal lenses can all have a toric version." },
      ],
      art: "lensRanges",
      caption: "A simple picture of the distances each type covers. The real ranges are different for each person.",
    },
    journey: {
      heading: "Choosing and Getting Your Lens",
      text: "The choice before surgery is as important as the surgery itself.",
      steps: [
        { title: "How do you use your eyes?", text: "Tell us about your work, your hobbies, how much you read and how often you drive at night." },
        { title: "Checking your eyes", text: "We examine the retina, the cornea and the tear film. Even a small problem there can spoil the result of a premium lens." },
        { title: "Exact measurements", text: "Scans help the doctor choose the power. They also show whether you need a toric lens." },
        { title: "Surgery day", text: "The operation is the same as cataract surgery. The eye is numbed and you usually go home the same day." },
        { title: "Getting used to it", text: "Sight often improves within days, but the brain can need weeks or months to get used to the lens. It usually works best once both eyes are done." },
      ],
    },
    procedure: {
      heading: "How the Lens Is Placed",
      text: "The steps are the same as in cataract surgery, but the measurements matter even more.",
      stages: [
        { art: "lensMeasure", title: "Measure the eye", text: "Light beams measure the length of the eye and the curve of the cornea." },
        { art: "phacoBreak", title: "Remove the natural lens", text: "It comes out through a very small opening, usually with ultrasound." },
        { art: "trifocalPlaced", title: "Place the new lens", text: "The lens unfolds in the same place and shares the light between distances." },
      ],
    },
    comparison: {
      heading: "Lens Types Compared",
      text: "Every type has strengths and limits. The right one depends on your eyes and on what matters to you.",
      columns: [{ label: "Trifocal" }, { label: "Extended Focus" }, { label: "Standard" }],
      rows: [
        { label: "Far", values: ["Good", "Good", "Good, when set for far"] },
        { label: "Middle (computer)", values: ["Good", "Good", "Glasses often needed"] },
        { label: "Near (reading)", values: ["Good for most print", "Glasses may be needed", "Glasses usually needed"] },
        { label: "Halos at night", values: ["Most common", "Less common", "Least common"] },
        { label: "Contrast in dim light", values: ["Can be lower", "Slightly lower or the same", "Best"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is a Premium Lens Right for You?",
      text: "A healthy eye and clear expectations matter most. These lists show what the doctor looks at.",
      good: {
        title: "It may suit you if",
        items: [
          { title: "You need cataract surgery", text: "The lens has to be replaced anyway." },
          { title: "You want to use glasses less", text: "And you accept that you may still need them sometimes." },
          { title: "Your retina and cornea are healthy", text: "The lens can only work well in a healthy eye." },
          { title: "You can accept some halos", text: "Especially in the first months." },
        ],
      },
      notGood: {
        title: "A standard lens may be better if",
        items: [
          { title: "You have macular disease", text: "Or advanced glaucoma or diabetic eye disease. Contrast is already lower." },
          { title: "You drive a lot at night", text: "Halos around lights can be a real problem for professional drivers." },
          { title: "Your cornea is irregular", text: "For example because of keratoconus or a scar." },
          { title: "You do not mind reading glasses", text: "A standard lens then gives very good sight with fewer side effects." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "Three Distances in One Day",
      text: "These are the moments the three focus points are made for.",
      cards: [
        { art: "reading", title: "Near", text: "Messages, menus and price tags. Very small print may still need glasses." },
        { art: "computer", title: "Middle", text: "A computer, a cooker or the dashboard of a car." },
        { art: "travel", title: "Far", text: "Road signs, television and faces across the street." },
      ],
    },
    faq: {
      heading: "Questions About Premium Lenses",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Will I be free of glasses?", answer: "Many people with trifocal lenses rarely use glasses, but nobody can promise it. You may still want them for very small print or in dim light." },
        { question: "Will I see rings around lights?", answer: "Many people notice halos at night, especially at first. They usually become less noticeable over some months. In a few people they stay and are bothersome." },
        { question: "Can I have this lens without a cataract?", answer: "Sometimes. It is then called refractive lens exchange. Because a healthy lens is removed, the doctor weighs the risks carefully, above all in younger or very short-sighted people." },
        { question: "I had cataract surgery already. Can my lens be changed?", answer: "It can be possible, but changing a lens carries more risk than the first operation. Glasses are often the safer choice. Ask the doctor about your own case." },
        { question: "What are the risks?", answer: "They are the same as in cataract surgery, such as infection, swelling, a retinal detachment and, rarely, loss of sight. Halos, lower contrast and the need for glasses or another procedure are also possible." },
        { question: "How much does a premium lens cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here. The price depends on the type of lens." },
      ],
    },
  },

  "refractive-lens-exchange": {
    meta: {
      title: "Refractive Lens Exchange (RLE) | Safi Eye Care",
      description: "How refractive lens exchange replaces the natural lens to reduce the need for glasses, who it may suit, its risks, and how it compares with laser and ICL.",
    },
    hero: {
      heading: "Refractive lens exchange,",
      highlight: "a new lens to depend less on glasses",
      text: "The natural lens inside the eye is replaced with a clear artificial one, chosen for your prescription. It is mostly considered after 50, when laser treatment is not the best choice.",
      button: "Book a Lens Assessment",
      points: ["Same steps as cataract surgery", "Can correct high prescriptions", "Choice of lens implants"],
      art: "rleHero",
    },
    intro: {
      heading: "What Is Refractive Lens Exchange?",
      text: "Refractive lens exchange, or RLE, is the same operation as cataract surgery. The difference is the reason for it. In cataract surgery the natural lens is cloudy. In RLE it is still clear or almost clear, and it is replaced to correct the prescription. The new lens stays in the eye for life.",
      art: "rleCompare",
      caption: "The eye seen from the side, with the natural lens and with an artificial lens in its place.",
    },
    reasons: {
      heading: "Why Patients Ask About RLE",
      items: [
        { title: "Their prescription is too high for laser", text: "RLE can correct a wide range of short sight and long sight, because the lens is chosen for the eye." },
        { title: "They need glasses for reading too", text: "Trifocal and extended-focus lenses can cover more than one distance. A standard lens usually covers one." },
        { title: "They will not need cataract surgery later", text: "The natural lens is gone, so a cataract cannot form in that eye. This alone is not a reason to have surgery early." },
      ],
      art: "lensRanges",
      caption: "A simple picture of the distances each type of lens covers. The real ranges are different for each person.",
    },
    journey: {
      heading: "Your RLE Journey",
      text: "From the first eye test to the last check-up, this is what usually happens.",
      steps: [
        { title: "Eye examination", text: "We test your vision and check the cornea, the retina, the eye pressure and the natural lens. The retina matters most if you are very short-sighted." },
        { title: "Comparing your options", text: "You talk about glasses, laser, ICL and RLE, and about the risks. This operation is a choice, so take the time you need." },
        { title: "Measurements and lens choice", text: "Scans help the doctor choose the power of the new lens. You decide together which type fits your daily life." },
        { title: "Surgery day", text: "The eye is numbed and you are usually awake. It often takes about 20 minutes for each eye, and you go home the same day with someone to accompany you." },
        { title: "Recovery", text: "Sight often improves within a few days and settles over some weeks. Use your drops, do not rub the eye, and ask when you can drive, swim and play sport." },
      ],
    },
    procedure: {
      heading: "How the Lens Is Exchanged",
      text: "The surgeon works through a very small opening that usually needs no stitches.",
      stages: [
        { art: "rleMeasure", title: "Measure the eye", text: "Light beams measure the length of the eye and the curve of the cornea." },
        { art: "rleRemove", title: "Remove the natural lens", text: "A thin ultrasound tip breaks it up and draws it out. The thin membrane around it stays." },
        { art: "phacoImplant", title: "Place the new lens", text: "The folded lens goes in through the same opening and unfolds inside the membrane." },
      ],
    },
    comparison: {
      heading: "RLE, Laser and ICL Compared",
      text: "Age, prescription and the health of the eye decide which one is safer.",
      columns: [{ label: "Lens Exchange" }, { label: "Laser (LASIK)", slug: "femto-lasik" }, { label: "ICL", slug: "icl" }],
      rows: [
        { label: "How it works", values: ["Replaces the natural lens", "Reshapes the cornea", "Adds a lens in front of the natural one"] },
        { label: "Often considered", values: ["After 50", "From 18, with a stable prescription", "From about 21 to 45"] },
        { label: "High prescriptions", values: ["Often possible", "Up to a limit", "Often possible for short sight"] },
        { label: "Reading glasses", values: ["Needed less with some lens types", "Usually needed from the forties", "Usually needed from the forties"] },
        { label: "Can it be undone?", values: ["No, the natural lens cannot be put back", "No", "The lens can be taken out"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is RLE Right for You?",
      text: "A healthy lens is removed, so the doctor weighs the risks carefully. These lists show what matters.",
      good: {
        title: "It may suit you if",
        items: [
          { title: "You are over 50", text: "The natural lens has already lost most of its ability to focus up close." },
          { title: "Your prescription is high", text: "Especially if you are long-sighted and laser is not suitable." },
          { title: "A cataract is just starting", text: "Replacing the lens treats both problems in one operation." },
          { title: "The rest of your eye is healthy", text: "The new lens can only work well with a healthy cornea and retina." },
        ],
      },
      notGood: {
        title: "Another option may be better if",
        items: [
          { title: "You are under 50", text: "You would lose the natural near focus you still have. Laser or ICL may be better." },
          { title: "You are very short-sighted", text: "The risk of a retinal detachment is higher, above all in younger people." },
          { title: "You have retina or nerve disease", text: "Such as macular disease or advanced glaucoma." },
          { title: "You are happy with glasses", text: "Glasses have no surgical risk, and there is no medical need to operate." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "Where It Can Help",
      text: "How much you need glasses depends on your eyes and on the type of lens.",
      cards: [
        { art: "glasses", title: "Daily routine", text: "Less time spent looking for glasses or changing between two pairs." },
        { art: "computer", title: "Work and home", text: "Some lenses also cover the middle distance, such as a screen or a cooker." },
        { art: "travel", title: "Travel", text: "See signs and scenery with fewer things to carry." },
      ],
    },
    faq: {
      heading: "Questions About Refractive Lens Exchange",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Is it the same as cataract surgery?", answer: "The operation is the same. The reason is different: RLE is done to reduce the need for glasses, while cataract surgery treats a cloudy lens." },
        { question: "Will I never need glasses again?", answer: "Nobody can promise that. Many people with trifocal lenses rarely use glasses. With a standard lens you will usually need them for reading. A small laser correction is sometimes needed afterwards." },
        { question: "Are both eyes done on the same day?", answer: "Some surgeons treat both eyes on one day, and others leave some days or weeks between them. The doctor explains what is safer for you." },
        { question: "Can my sight become cloudy again?", answer: "A cataract cannot form, but the thin membrane behind the new lens can turn cloudy months or years later. A short YAG laser treatment can usually clear it." },
        { question: "What are the risks?", answer: "Halos and glare are common at first, especially with trifocal lenses. Serious problems are uncommon but can happen in a healthy eye: infection, swelling, a lens that has to be moved or exchanged, a retinal detachment and permanent loss of sight. About 1 in 500 people have a serious, permanent loss of sight. Get help the same day if you see flashes, new floaters or a shadow, or if you have pain or a drop in vision." },
        { question: "How much does RLE cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here. The type of lens usually changes the price." },
      ],
    },
  },
};
