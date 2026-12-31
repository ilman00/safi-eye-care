import type { TreatmentPageData } from "./treatmentPages";

/* DRAFT CONTENT: the clinic must confirm that it offers these treatments, and its doctor must check
   all medical wording and numbers here, before the website goes live.
   Text that starts with "Placeholder" must be replaced. */
export const corneaPages: Record<string, TreatmentPageData> = {
  "femto-lasik": {
    meta: {
      title: "Femto LASIK Laser Eye Surgery | Safi Eye Care",
      description: "How Femto LASIK treats short sight, long sight and astigmatism, who it may suit, how it compares with SMILE Pro and PRK, and what to expect.",
    },
    hero: {
      heading: "Femto LASIK,",
      highlight: "laser vision correction without a blade",
      text: "One laser makes a thin flap in the cornea and a second laser reshapes the tissue under it. It can treat short sight, long sight and astigmatism.",
      button: "Book a LASIK Assessment",
      points: ["Flap made by laser", "Treats several prescriptions", "Planned from your eye scans"],
      art: "lasikHero",
    },
    intro: {
      heading: "What Is Femto LASIK?",
      text: "Glasses are needed when the eye does not focus light exactly on the retina. LASIK changes the curve of the cornea, the clear front of the eye, so that light focuses where it should. \"Femto\" means that a femtosecond laser makes the flap instead of a blade.",
      art: "lasikLabelled",
      caption: "The cornea seen from the side. The flap and the treated area are drawn thicker than they really are.",
    },
    reasons: {
      heading: "Why Patients Ask About Femto LASIK",
      items: [
        { title: "It treats more than short sight", text: "Many people with short sight, long sight or astigmatism can have it, within the range the laser can treat." },
        { title: "Vision often improves quickly", text: "Many people see clearly enough for their usual routine within a day or two." },
        { title: "The first days are usually comfortable", text: "The flap covers the treated area, so there is usually less soreness than after PRK." },
      ],
      art: "openingCompare",
      caption: "The difference from SMILE Pro. The red line shows where the surface of the cornea is opened.",
    },
    journey: {
      heading: "Your Femto LASIK Journey",
      text: "From the first eye test to the last check-up, this is what usually happens.",
      steps: [
        { title: "Eye examination", text: "We test your vision and scan the shape and thickness of your cornea. If you wear contact lenses, you may need to stop for some time before the scans." },
        { title: "Your plan", text: "The doctor explains whether LASIK suits your eyes, what result is realistic, the risks and the other options." },
        { title: "Treatment day", text: "Drops numb your eyes and you stay awake. You feel pressure and look at a light while the lasers work. Both eyes are often treated in one visit." },
        { title: "The first day", text: "Your eyes can sting, water and feel gritty for some hours. Rest, use your drops, and do not rub your eyes. Someone else should take you home." },
        { title: "Follow-up visits", text: "The doctor checks the flap and your vision, and tells you when to go back to driving, sport and swimming." },
      ],
    },
    procedure: {
      heading: "How Femto LASIK Works",
      text: "The treatment has three parts, and all of them take place in the clear front layer of the eye.",
      stages: [
        { art: "lasikFlap", title: "A laser makes the flap", text: "It places tiny spots inside the cornea to form a thin flap. One side stays attached." },
        { art: "lasikLaser", title: "A second laser reshapes the cornea", text: "The surgeon folds the flap back. The laser then removes a very small amount of tissue, based on your prescription." },
        { art: "lasikClosed", title: "The flap goes back", text: "It holds in place without stitches. The dotted line shows the old curve." },
      ],
    },
    viewSlider: {
      heading: "How Short Sight Changes the View",
      text: "Distant things look blurred when light focuses in front of the retina. Laser vision correction aims to move that focus back. Drag the handle to compare the two views.",
      note: "This is a drawing, not a patient's result. Results differ from person to person.",
    },
    comparison: {
      heading: "Femto LASIK, SMILE Pro and PRK Compared",
      text: "All three reshape the cornea. The best choice depends on your eyes, not only on the method.",
      columns: [{ label: "Femto LASIK" }, { label: "SMILE Pro", slug: "smile-pro" }, { label: "PRK", slug: "prk" }],
      rows: [
        { label: "Corneal flap", values: ["Flap lifted and put back", "No flap", "No flap; surface layer removed"] },
        { label: "Opening", values: ["Flap edge of about 20 mm", "About 2 to 3 mm", "Surface heals over the area"] },
        { label: "Usual activities", values: ["Often within a day or two", "Often within a day or two", "Vision can stay blurry for some weeks"] },
        { label: "Risk of dry eye", values: ["Highest of the three", "Lower than LASIK", "Lower than LASIK"] },
        { label: "Can correct", values: ["Short sight, long sight and astigmatism", "Short sight and astigmatism", "Short sight, long sight and astigmatism"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is Femto LASIK Right for You?",
      text: "Only a full eye examination can answer this. These lists show what the doctor looks at.",
      good: {
        title: "It may suit you if",
        items: [
          { title: "You are 18 or older", text: "Your eyes should have finished growing." },
          { title: "Your prescription is stable", text: "It has not changed for at least one year." },
          { title: "Your corneas are thick enough", text: "The flap and the laser both use part of the cornea's thickness." },
          { title: "Your eyes are healthy", text: "There is no active infection, cataract or other eye disease." },
        ],
      },
      notGood: {
        title: "Another option may be better if",
        items: [
          { title: "Your cornea is thin or irregular", text: "LASIK can weaken it. The doctor may suggest PRK or ICL, or advise against surgery." },
          { title: "Your eyes are very dry", text: "Dry eye should be treated first, because LASIK can make it worse." },
          { title: "You often get hit near the eyes", text: "In contact sports or some jobs, a hard blow could move the flap." },
          { title: "You are pregnant or breastfeeding", text: "Your prescription can change during this time." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "Life With Less Need for Glasses",
      text: "Many people choose laser vision correction for everyday reasons like these.",
      cards: [
        { art: "glasses", title: "Daily routine", text: "Less searching for glasses in the morning and less lens cleaning." },
        { art: "computer", title: "Work and study", text: "See the screen and the room without changing glasses. Dry eyes can need drops at first." },
        { art: "travel", title: "Travel", text: "Fewer things to pack, and a clear view when you arrive." },
      ],
    },
    faq: {
      heading: "Questions About Femto LASIK",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Does LASIK hurt?", answer: "Your eyes are numbed with drops, so you should not feel pain during the treatment. You may feel pressure while the flap is made. For a few hours afterwards your eyes can sting, burn or water." },
        { question: "What does \"femto\" mean?", answer: "It is short for femtosecond laser, a laser with extremely short pulses. It makes the flap. In older LASIK, a small blade did this step." },
        { question: "Can the flap move later?", answer: "It is uncommon, but a strong blow to the eye can move it, even long after surgery. Do not rub your eyes in the first weeks, and tell the doctor about contact sports before you choose LASIK." },
        { question: "Will I never need glasses again?", answer: "The change to the cornea is permanent, but no surgery can promise that you will never need glasses. Your eyes can still change, and most people need reading glasses from their forties." },
        { question: "What are the risks?", answer: "Every operation has risks. After LASIK these can include dry eyes, glare or halos at night, flap problems, a result that is slightly too strong or too weak, and, rarely, infection, bulging of the cornea or loss of vision. Your doctor will go through them with you before you decide." },
        { question: "How much does Femto LASIK cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  prk: {
    meta: {
      title: "PRK Laser Eye Surgery | Safi Eye Care",
      description: "How PRK corrects vision on the surface of the cornea without a flap, who it may suit, what recovery is like, and how it compares with LASIK.",
    },
    hero: {
      heading: "PRK laser eye surgery,",
      highlight: "on the surface, with no flap",
      text: "The laser reshapes the front of the cornea directly. PRK can be an option when a cornea is too thin for LASIK, or when a flap would be a risk.",
      button: "Book a PRK Assessment",
      points: ["No corneal flap", "Option for some thinner corneas", "Long-established method"],
      art: "prkHero",
    },
    intro: {
      heading: "What Is PRK?",
      text: "PRK stands for photorefractive keratectomy. The surgeon removes the thin surface layer of the cornea, and a laser reshapes the tissue under it. The surface layer then grows back by itself. The aim is the same as in LASIK, but no flap is made.",
      art: "prkLabelled",
      caption: "The cornea seen from the side. The surface layer is drawn thicker than it really is.",
    },
    reasons: {
      heading: "Why a Doctor May Suggest PRK",
      items: [
        { title: "It uses less of the cornea", text: "Without a flap, more of the cornea's thickness stays untouched. This matters when a cornea is on the thin side." },
        { title: "There is no flap to move", text: "This can suit people in contact sports or in jobs where the eyes may be hit." },
        { title: "Dry eye tends to be less of a problem", text: "Dryness can still happen, but it is usually less than after LASIK." },
      ],
      art: "prkNoFlap",
      caption: "The cornea seen from the front. PRK treats an area of the surface. LASIK needs a cut around a flap.",
    },
    journey: {
      heading: "Your PRK Journey",
      text: "PRK takes more patience than LASIK or SMILE Pro. This is what usually happens.",
      steps: [
        { title: "Eye examination", text: "We test your vision and scan the shape and thickness of your cornea. If you wear contact lenses, you may need to stop for some time before the scans." },
        { title: "Treatment day", text: "Drops numb your eyes and you stay awake. The visit to the treatment room is short, and a soft contact lens is placed on each treated eye at the end." },
        { title: "The first days", text: "Expect sore, watery eyes and sensitivity to light, often for two or three days. Vision is blurry. Plan a few days off work." },
        { title: "The lens comes off", text: "The doctor removes the contact lens once the surface has healed, usually after several days." },
        { title: "The following weeks", text: "Your vision sharpens slowly. It can take a month or longer to reach its best. You use eye drops and come for check-ups during this time." },
      ],
    },
    procedure: {
      heading: "How PRK Works",
      text: "The laser works on the front of the cornea, and the surface layer heals over it.",
      stages: [
        { art: "prkSurface", title: "The surface layer is removed", text: "Only the thin outer layer in the middle comes off. The body can replace it." },
        { art: "prkLaser", title: "The laser reshapes the cornea", text: "The laser step usually takes less than a minute for each eye and follows your prescription." },
        { art: "prkHeal", title: "A soft lens protects the eye", text: "It works like a bandage while the surface layer grows back." },
      ],
    },
    comparison: {
      heading: "PRK, LASIK and SMILE Pro Compared",
      text: "In the long run the results are often similar. The main differences are the healing and the flap.",
      columns: [{ label: "PRK" }, { label: "Femto LASIK", slug: "femto-lasik" }, { label: "SMILE Pro", slug: "smile-pro" }],
      rows: [
        { label: "Corneal flap", values: ["No flap; surface layer removed", "Flap lifted and put back", "No flap"] },
        { label: "First days", values: ["Often sore for two or three days", "Usually mild discomfort for some hours", "Usually mild discomfort for some hours"] },
        { label: "Clear vision", values: ["Improves over weeks", "Often within a day or two", "Often within a day or two"] },
        { label: "Thinner corneas", values: ["Possible for some people", "Often not suitable", "Depends on the scans"] },
        { label: "Can correct", values: ["Short sight, long sight and astigmatism", "Short sight, long sight and astigmatism", "Short sight and astigmatism"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is PRK Right for You?",
      text: "Only a full eye examination can answer this. These lists show what the doctor looks at.",
      good: {
        title: "It may suit you if",
        items: [
          { title: "You are 18 or older", text: "And your prescription has not changed for at least one year." },
          { title: "Your cornea is healthy but thin", text: "PRK may be possible when there is not enough thickness for a flap." },
          { title: "You play contact sports", text: "Or your work carries a risk of being hit near the eyes." },
          { title: "You can take time to recover", text: "You can plan some days off and accept slower healing." },
        ],
      },
      notGood: {
        title: "Another option may be better if",
        items: [
          { title: "You have keratoconus", text: "Laser vision correction can weaken a cornea that is already unstable." },
          { title: "You heal poorly or scar easily", text: "Some skin or immune diseases and uncontrolled diabetes affect healing." },
          { title: "Your prescription is very high", text: "The doctor may talk with you about ICL instead." },
          { title: "You are pregnant or breastfeeding", text: "Your prescription can change during this time." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "Looking After Your Eyes While They Heal",
      text: "Good care in the first weeks helps the cornea heal well.",
      cards: [
        { art: "eyeDrops", title: "Use every drop", text: "Drops prevent infection and control healing. Do not stop early, even if your eyes feel fine." },
        { art: "sunglasses", title: "Wear sunglasses", text: "They make bright light easier and protect the healing cornea outdoors." },
        { art: "noRubbing", title: "Do not rub", text: "Rubbing can move the contact lens and disturb the new surface." },
      ],
    },
    faq: {
      heading: "Questions About PRK",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Is PRK more painful than LASIK?", answer: "The treatment itself should not hurt, because drops numb your eyes. The days afterwards are usually more uncomfortable than after LASIK. The doctor will give you medicine and advice for this." },
        { question: "When can I go back to work?", answer: "Many people take several days off. If your work needs sharp vision, such as driving or detailed screen work, you may need longer. Ask the doctor before you plan it." },
        { question: "Is PRK an outdated method?", answer: "No. It was used before LASIK and is still a good choice for some eyes, mainly because it leaves more of the cornea untouched." },
        { question: "Will I still need glasses?", answer: "Many people need them much less, but no surgery can promise that you will never need glasses. Most people need reading glasses from their forties." },
        { question: "What are the risks?", answer: "Every operation has risks. After PRK these can include glare or halos at night, haze or scarring of the cornea, a result that is slightly too strong or too weak, and, rarely, infection or loss of vision. Your doctor will go through them with you before you decide." },
        { question: "How much does PRK cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  cxl: {
    meta: {
      title: "Corneal Cross-Linking (CXL) for Keratoconus | Safi Eye Care",
      description: "How corneal cross-linking aims to stop keratoconus from getting worse, who may need it, what the treatment is like and how recovery goes.",
    },
    hero: {
      heading: "Corneal cross-linking,",
      highlight: "to help stop keratoconus getting worse",
      text: "Vitamin B2 drops and ultraviolet light make the cornea stiffer. The aim is to protect the sight you have, so treatment works best when keratoconus is found early.",
      button: "Book a Keratoconus Check",
      points: ["Aims to stop the disease progressing", "Usually no hospital stay", "Based on repeated corneal scans"],
      art: "cxlHero",
    },
    intro: {
      heading: "What Is Keratoconus?",
      text: "The cornea is the clear front of the eye. In keratoconus it slowly gets thinner and bulges into a cone shape, which blurs and distorts sight. It often starts in the teenage years or early adulthood. Glasses may need to be changed often, and later they may not give clear vision.",
      art: "coneCompare",
      caption: "The cornea seen from the side. The cone is drawn larger than it really is, and the dotted line shows the healthy shape.",
    },
    reasons: {
      heading: "What Cross-Linking Does",
      items: [
        { title: "It makes the cornea stiffer", text: "The cornea is made of fibres. The treatment creates more links between them, so the cornea keeps its shape better." },
        { title: "It aims to stop the change", text: "Most treated eyes stop getting worse. In a small number of eyes keratoconus continues, and treatment may be repeated." },
        { title: "It may help avoid a transplant", text: "Slowing the disease early can lower the chance of needing a corneal transplant later." },
      ],
      art: "cxlFibres",
      caption: "A simple picture of the fibres in the cornea, with the links between them in red.",
    },
    journey: {
      heading: "Your Cross-Linking Journey",
      text: "From the first scan to the last check-up, this is what usually happens.",
      steps: [
        { title: "Corneal scans", text: "Scans show the shape and thickness of your cornea. They are often repeated after some months to see whether keratoconus is getting worse." },
        { title: "Your plan", text: "The doctor explains whether treatment is needed now, which method suits your cornea and what to expect from it." },
        { title: "Treatment day", text: "Drops numb the eye and you lie down. The treatment usually takes less than an hour, and you go home the same day." },
        { title: "The first week", text: "The eye is sore, watery and sensitive to light for a few days. A soft contact lens protects it until the doctor removes it, often within a week." },
        { title: "Healing and check-ups", text: "Vision can be blurry for some weeks. The doctor repeats the scans over the following months to see that the cornea is stable." },
      ],
    },
    procedure: {
      heading: "What Happens During Treatment",
      text: "The most common method has three parts. In some eyes the surface layer of the cornea is left in place.",
      stages: [
        { art: "cxlDrops", title: "Vitamin B2 drops", text: "The doctor usually removes the thin surface layer first. Riboflavin drops then soak into the cornea." },
        { art: "cxlLight", title: "Ultraviolet light", text: "You look at a light while a measured dose of UV reaches the cornea. New links form inside it." },
        { art: "cxlLens", title: "A protective lens", text: "A soft contact lens covers the eye while the surface layer grows back." },
      ],
    },
    comparison: {
      heading: "Ways to Manage Keratoconus",
      text: "Cross-linking protects the cornea. Glasses and lenses improve sight. Many people need both.",
      columns: [{ label: "Cross-Linking" }, { label: "Glasses or Contact Lenses" }, { label: "Corneal Transplant" }],
      rows: [
        { label: "Main aim", values: ["Stop keratoconus getting worse", "See more clearly", "Replace a badly damaged cornea"] },
        { label: "When it is used", values: ["When scans show the disease is progressing", "At any stage; hard lenses help irregular corneas", "When other options no longer give useful sight"] },
        { label: "Stops the disease?", values: ["In most treated eyes", "No", "Replaces the affected tissue"] },
        { label: "Recovery", values: ["About a week off; blur for some weeks", "None", "Many months, with long follow-up"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is Cross-Linking Right for You?",
      text: "The decision depends on your scans over time. These lists show what the doctor looks at.",
      good: {
        title: "It may be advised if",
        items: [
          { title: "Your keratoconus is getting worse", text: "Repeated scans or changing glasses show that the cornea is still moving." },
          { title: "You are young with keratoconus", text: "The disease often moves faster in teenagers and young adults." },
          { title: "Your cornea is thick enough", text: "The inner layers of the eye must be safe from the UV light." },
          { title: "Your cornea bulges after LASIK", text: "This is rare, and cross-linking can help to stabilise it." },
        ],
      },
      notGood: {
        title: "It may not be the right step if",
        items: [
          { title: "Your cornea has been stable for years", text: "Regular scans may be enough." },
          { title: "Your cornea is very thin or scarred", text: "The method may have to change, or another treatment may be better." },
          { title: "You have an eye infection", text: "Or you had herpes infection in the eye before. Tell the doctor." },
          { title: "You are pregnant or breastfeeding", text: "The treatment is usually delayed." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "Living With Keratoconus",
      text: "Simple habits matter as much as the treatment.",
      cards: [
        { art: "noRubbing", title: "Do not rub your eyes", text: "Rubbing can make keratoconus worse. If your eyes itch, ask the doctor for treatment." },
        { art: "calendar", title: "Keep your scan visits", text: "Scans can show a change before you notice it yourself." },
        { art: "family", title: "Tell your family", text: "Keratoconus can run in families. Brothers, sisters and children may need a check." },
      ],
    },
    faq: {
      heading: "Questions About Cross-Linking",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Will cross-linking improve my sight?", answer: "That is not the main goal. Some people see a little better later, but the aim is to stop the cornea from changing further. You may still need glasses or contact lenses." },
        { question: "Does it hurt?", answer: "The eye is numb during the treatment. When the drops wear off it is often sore for a few days. The doctor will give you medicine and drops for this." },
        { question: "When can I go back to school or work?", answer: "Plan about a week off. Vision may still be blurry after that. Ask the doctor when you can swim, drive and wear contact lenses again." },
        { question: "Can it be done more than once?", answer: "Yes, if scans show that keratoconus continues. Most people need only one treatment for each eye." },
        { question: "What are the risks?", answer: "Mild haze of the cornea is common and usually fades. Less often there is slow healing, scarring or infection, which can reduce sight. Contact the clinic at once if pain gets worse after the first days or your vision drops." },
        { question: "How much does cross-linking cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  "boston-keratoprosthesis": {
    meta: {
      title: "Boston Keratoprosthesis (Artificial Cornea) | Safi Eye Care",
      description: "What the Boston keratoprosthesis is, when an artificial cornea is considered instead of a transplant, and the lifelong care it needs.",
    },
    hero: {
      heading: "Boston keratoprosthesis,",
      highlight: "an artificial cornea for severe damage",
      text: "When a normal corneal transplant has failed or is unlikely to work, an artificial cornea can give light a clear path into the eye again.",
      button: "Book a Consultation",
      points: ["Considered after failed transplants", "Clear artificial centre", "Needs lifelong follow-up"],
      art: "kproHero",
    },
    intro: {
      heading: "What Is a Keratoprosthesis?",
      text: "The cornea is the clear front of the eye. When it is badly scarred, light cannot pass through. The Boston keratoprosthesis, or KPro, is a small clear plastic part held inside a ring of donor cornea. The surgeon stitches the ring to the eye, much like a transplant.",
      art: "kproLabelled",
      caption: "The artificial cornea seen from the side. Light passes through the clear part in the middle.",
    },
    reasons: {
      heading: "When Is It Considered?",
      items: [
        { title: "Transplants have failed", text: "After more than one failed corneal transplant, a new one often has a low chance of staying clear." },
        { title: "The cornea is severely damaged", text: "For example after a chemical burn, a serious infection or a disease that scars the surface." },
        { title: "The back of the eye can still see", text: "The retina and optic nerve must work well enough to benefit from a clear window." },
      ],
      art: "kproCompare",
      caption: "The eye seen from the front, with a scarred cornea and with a clear artificial centre.",
    },
    journey: {
      heading: "Your Keratoprosthesis Journey",
      text: "This is a major operation with care that continues for life. This is what usually happens.",
      steps: [
        { title: "Detailed assessment", text: "The doctors check the cornea, eye pressure, retina and optic nerve. An ultrasound scan can show the back of the eye when the cornea is cloudy." },
        { title: "An honest talk", text: "You discuss what sight is realistic, the risks and the lifelong care, together with your family if you like." },
        { title: "The operation", text: "It can take several hours, usually while you are asleep. The natural lens is often removed, and other procedures for eye pressure or the gel inside the eye may be needed." },
        { title: "The first weeks", text: "You use several eye drops and wear a soft contact lens that protects the eye. The doctor sees you often." },
        { title: "Lifelong care", text: "Daily drops, contact lens changes and regular checks continue for as long as you have the artificial cornea." },
      ],
    },
    procedure: {
      heading: "How It Is Put in Place",
      text: "The parts are joined first and then stitched to the eye as one piece.",
      stages: [
        { art: "kproBuild", title: "The parts are joined", text: "A clear front part and a back plate hold a ring of donor cornea between them." },
        { art: "kproPlace", title: "It is stitched to the eye", text: "The surgeon removes the damaged cornea and stitches the new piece in its place." },
        { art: "kproLens", title: "A soft lens protects it", text: "A contact lens keeps the surface moist. The clinic changes it regularly." },
      ],
    },
    comparison: {
      heading: "Artificial Cornea or Corneal Transplant?",
      text: "A transplant from a donor is usually the first choice. The artificial cornea is for eyes where that is unlikely to work.",
      columns: [{ label: "Boston KPro" }, { label: "Corneal Transplant" }],
      rows: [
        { label: "What is replaced", values: ["The centre becomes clear plastic, held in donor cornea", "Damaged cornea is replaced with donor cornea"] },
        { label: "Usually considered", values: ["After failed transplants or very severe damage", "As the first surgery for most cloudy corneas"] },
        { label: "Can the body reject it?", values: ["The clear centre cannot be rejected", "Yes, and rejection can make it cloudy"] },
        { label: "Long-term drops", values: ["Antibiotic drops for life", "Often for many months or longer"] },
        { label: "Main long-term concerns", values: ["Glaucoma, infection and a membrane behind it", "Rejection and failure of the transplant"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is an Artificial Cornea Right for You?",
      text: "Few people need this operation. These lists show what the doctor looks at.",
      good: {
        title: "It may be considered if",
        items: [
          { title: "A transplant is unlikely to work", text: "Usually because earlier ones have failed." },
          { title: "Your sight is very poor", text: "Usually in both eyes, so the possible gain is worth the risk." },
          { title: "You blink and make tears", text: "The surface around the artificial cornea must stay moist." },
          { title: "You can come for checks for life", text: "And you, or someone at home, can put in drops every day." },
        ],
      },
      notGood: {
        title: "It may not be suitable if",
        items: [
          { title: "You have end-stage glaucoma", text: "A clear cornea cannot help when the optic nerve no longer works." },
          { title: "Your retina is badly damaged", text: "For example by an old detachment that cannot be repaired." },
          { title: "Your eyes are extremely dry", text: "Or the eyelids do not close well. The tissue can break down." },
          { title: "Regular visits are not possible", text: "Without follow-up, serious problems can be missed." },
        ],
      },
      button: "Book a Consultation",
    },
    lifeAfter: {
      heading: "Caring for an Artificial Cornea",
      text: "The care afterwards is as important as the operation.",
      cards: [
        { art: "eyeDrops", title: "Drops every day", text: "Antibiotic drops lower the risk of a serious infection. Do not stop them unless the doctor tells you." },
        { art: "calendar", title: "Regular checks", text: "The doctor looks at the eye pressure, optic nerve and contact lens at every visit." },
        { art: "noRubbing", title: "Protect the eye", text: "Do not rub or press the eye, and wear protective glasses when there is a risk of a blow." },
      ],
    },
    faq: {
      heading: "Questions About the Artificial Cornea",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "How much will I see?", answer: "It depends on the health of your retina and optic nerve. Some people regain useful sight, while others gain little. The doctor can only estimate this before surgery." },
        { question: "Will people notice it?", answer: "The eye can look different up close, because the clear centre and the ring around it can be seen. A tinted contact lens may help. Ask the doctor what is possible for you." },
        { question: "Why do I need a contact lens all the time?", answer: "The soft lens keeps the donor tissue moist and protects it from breaking down. It does not work like a normal contact lens for sight. The clinic changes it for you." },
        { question: "What are the risks?", answer: "They are higher than in most eye operations. They include glaucoma, serious infection, a membrane behind the device, retinal detachment and loss of the device or of the remaining sight. Your doctor will go through them with you before you decide." },
        { question: "When should I get help urgently?", answer: "Contact the clinic or an eye emergency service at once if the eye becomes more red or painful, your sight drops, or the contact lens falls out. Do not wait for your next visit." },
        { question: "How much does it cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },
};
