import type { TreatmentPageData } from "./treatmentPages";

/* DRAFT CONTENT: the clinic must confirm that it offers these treatments, and its doctor must check
   all medical wording and numbers here, before the website goes live.
   Text that starts with "Placeholder" must be replaced. */

export const otherPages: Record<string, TreatmentPageData> = {
  "yag-argon-laser": {
    meta: {
      title: "YAG and Argon Laser | Safi Eye Care",
      description: "What YAG laser and argon laser are used for, from cloudy sight after cataract surgery to retinal tears, and what to expect from a session.",
    },
    hero: {
      heading: "YAG and argon laser,",
      highlight: "short treatments without a cut",
      text: "Two lasers for different problems. YAG clears a cloudy membrane after cataract surgery or opens a path for fluid. Argon treats parts of the retina.",
      button: "Book a Consultation",
      points: ["No cut in the eye", "Eye drops numb the eye", "Usually home the same day"],
      art: "yagHero",
    },
    intro: {
      heading: "What Is the Difference?",
      text: "YAG laser works like a tiny, exact cut made with light. It is used at the front and middle of the eye. Argon laser works with gentle heat and seals small areas, mostly on the retina at the back. Both are done while you sit at a machine that looks like the one used for a normal eye check.",
      art: "twoLasers",
      caption: "The eye seen from the side. YAG laser is red and argon laser is green.",
    },
    reasons: {
      heading: "Cloudy Again After Cataract Surgery?",
      items: [
        { title: "It is not a new cataract", text: "A thin membrane holds the artificial lens in place. Months or years after surgery it can turn cloudy." },
        { title: "YAG laser makes a clear opening", text: "Light can pass through again. The artificial lens stays where it is." },
        { title: "It is usually needed only once", text: "Many people see more clearly within a day or so, if the rest of the eye is healthy." },
      ],
      art: "capsuleCompare",
      caption: "The membrane behind the artificial lens, before and after YAG laser.",
    },
    journey: {
      heading: "What to Expect on the Day",
      text: "The laser itself usually takes a few minutes. Plan for a longer visit.",
      steps: [
        { title: "Eye examination", text: "The doctor finds the cause of your symptoms and explains which laser can help." },
        { title: "Drops", text: "Drops numb the eye. For most treatments you also get drops that change the size of the pupil, which take some time to work." },
        { title: "The laser", text: "You rest your chin on a support. The doctor may place a lens on your eye. You see flashes and may hear clicks." },
        { title: "Afterwards", text: "The doctor may check the eye pressure. Sight is blurry for some hours, so someone should take you home." },
        { title: "Follow-up", text: "You may use drops for some days. The doctor checks the result at your next visit." },
      ],
    },
    procedure: {
      heading: "Three Common Uses",
      text: "The doctor chooses the laser and the place from your examination.",
      stages: [
        { art: "yagCapsule", title: "Clearing the membrane", text: "YAG laser opens the cloudy membrane behind the lens implant." },
        { art: "yagIris", title: "Opening a path for fluid", text: "YAG laser makes a tiny hole in the iris when the drainage angle is too narrow." },
        { art: "retinaLaser", title: "Treating the retina", text: "Argon laser places small spots, for example around a tear." },
      ],
    },
    comparison: {
      heading: "YAG and Argon Laser Compared",
      text: "You do not have to choose between them. Each one is made for a different problem.",
      columns: [{ label: "YAG Laser" }, { label: "Argon Laser" }],
      rows: [
        { label: "Works on", values: ["The membrane behind a lens implant, and the iris", "Mostly the retina"] },
        { label: "How it works", values: ["Makes a tiny opening", "Seals or treats with gentle heat"] },
        { label: "Often used for", values: ["Cloudy sight after cataract surgery, narrow drainage angles", "Retinal tears, some diabetic eye disease"] },
        { label: "Main aim", values: ["Clear the view, or prevent high pressure", "Protect the sight you have"] },
        { label: "Sight afterwards", values: ["Often better within a day or so after clearing the membrane", "Usually stays about the same"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Could This Laser Help You?",
      text: "Only an eye examination can answer this. These lists show what the doctor looks at.",
      good: {
        title: "It may help if",
        items: [
          { title: "Sight is cloudy after cataract surgery", text: "And the doctor sees that the membrane is the cause." },
          { title: "Your drainage angle is narrow", text: "Laser can lower the risk of a sudden pressure attack." },
          { title: "You have a small retinal tear", text: "And the retina has not come loose." },
          { title: "Diabetes affects your retina", text: "Laser can treat some leaking areas and new blood vessels." },
        ],
      },
      notGood: {
        title: "Something else may be better if",
        items: [
          { title: "Blur comes from another disease", text: "Laser cannot repair macular disease or nerve damage." },
          { title: "The eye is inflamed or infected", text: "This usually has to be treated first." },
          { title: "You cannot keep still", text: "The laser needs a steady eye. Ask the doctor what is possible." },
          { title: "The retina has come loose", text: "A detachment usually needs surgery." },
        ],
      },
      button: "Book Your Assessment",
    },
    lifeAfter: {
      heading: "After the Laser",
      text: "Most people return to their usual routine the next day.",
      cards: [
        { art: "sunglasses", title: "Bring sunglasses", text: "Light can feel very bright until the drops wear off." },
        { art: "eyeDrops", title: "Use your drops", text: "They calm the eye and control the pressure. Use them for as long as the doctor says." },
        { art: "reading", title: "Watch your sight", text: "A few new floaters are common after YAG laser. Many new ones, flashes or a shadow are not." },
      ],
    },
    faq: {
      heading: "Questions About YAG and Argon Laser",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Does it hurt?", answer: "YAG laser usually does not hurt. Argon laser can sting a little. The eye is numbed with drops, and you can ask for a break." },
        { question: "How soon will I see better?", answer: "After YAG laser for a cloudy membrane, many people see more clearly within a day or so. Argon laser is meant to protect your sight, so do not expect it to become sharper." },
        { question: "Can the membrane become cloudy again?", answer: "This is rare, because the laser leaves an opening in it." },
        { question: "Can I drive home?", answer: "No. Your sight is blurry for some hours. Come with someone who can take you home." },
        { question: "What are the risks?", answer: "The eye pressure can rise for a short time, and the eye can become inflamed. Less common are swelling of the retina and a retinal detachment. Contact the clinic at once if you get pain, flashes, many floaters, a shadow or a drop in vision." },
        { question: "How much does the laser cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  glaucoma: {
    meta: {
      title: "Glaucoma Management | Safi Eye Care",
      description: "How glaucoma damages the optic nerve without early signs, who should be checked, and how drops, laser and surgery lower the eye pressure.",
    },
    hero: {
      heading: "Glaucoma care,",
      highlight: "to keep the sight you have",
      text: "Glaucoma damages the nerve that connects the eye to the brain, often without any early signs. Finding it early and lowering the eye pressure can slow or stop the damage.",
      button: "Book a Glaucoma Check",
      points: ["Pressure and nerve checks", "Drops, laser or surgery", "A plan for the long term"],
      art: "glaucomaHero",
    },
    intro: {
      heading: "What Is Glaucoma?",
      text: "The eye makes a clear fluid that flows through the pupil and drains where the iris meets the cornea. When it drains too slowly, the pressure rises and can damage the optic nerve. Some people get glaucoma even with normal pressure, so the doctor always checks the nerve too.",
      art: "glaucomaLabelled",
      caption: "The eye seen from the side. The blue arrow shows how fluid flows to the drainage area.",
    },
    reasons: {
      heading: "Why Is It So Easy to Miss?",
      items: [
        { title: "It usually starts at the sides", text: "Reading and seeing faces still work well, so most people notice nothing for years." },
        { title: "Your brain fills the gaps", text: "Missing areas do not look black. You may only bump into things or miss a car from the side." },
        { title: "Lost sight does not come back", text: "Treatment protects what is left. This is why early checks matter so much." },
      ],
      art: "glaucomaView",
      caption: "A simple drawing of advanced glaucoma. In real life the missing areas look blurred or are not noticed at all.",
    },
    journey: {
      heading: "Your Glaucoma Care",
      text: "Glaucoma needs care for life, but most people can keep useful sight with treatment.",
      steps: [
        { title: "Checking pressure and nerve", text: "The doctor measures the eye pressure, looks at the drainage angle and examines the optic nerve." },
        { title: "Visual field and OCT", text: "One test maps what you see at the sides. A scan measures the nerve fibres. Neither one hurts." },
        { title: "Your target pressure", text: "The doctor sets a pressure that should be safe for your eyes and chooses the treatment." },
        { title: "Starting treatment", text: "This is usually eye drops or laser. After some weeks the pressure is checked again." },
        { title: "Regular visits", text: "Tests are repeated, often several times in the first year. If the damage continues, the treatment is made stronger." },
      ],
    },
    procedure: {
      heading: "Three Ways to Lower the Pressure",
      text: "All of them aim to protect the nerve. Many people need only the first or second.",
      stages: [
        { art: "glaucomaDrops", title: "Eye drops", text: "They reduce the fluid the eye makes or help it to drain. You use them every day." },
        { art: "glaucomaLaser", title: "Laser", text: "Laser on the drainage area helps the fluid flow out. The effect can wear off after some years." },
        { art: "glaucomaSurgery", title: "Surgery", text: "The surgeon makes a new path for the fluid, or places a small tube, when other treatment is not enough." },
      ],
    },
    comparison: {
      heading: "Two Main Types of Glaucoma",
      text: "They behave very differently. One is slow and silent, and the other can be an emergency.",
      columns: [{ label: "Open-Angle" }, { label: "Angle-Closure" }],
      rows: [
        { label: "What happens", values: ["Fluid drains too slowly", "The iris blocks the drainage area"] },
        { label: "How it starts", values: ["Slowly, over years", "Slowly, or suddenly as an attack"] },
        { label: "What you may notice", values: ["Usually nothing at first", "In an attack: strong pain, red eye, halos, blurred sight, nausea"] },
        { label: "Usual first treatment", values: ["Eye drops or laser", "In an attack: emergency medicine, then laser or surgery"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Who Should Be Checked?",
      text: "Anyone can get glaucoma. Some people have a higher risk.",
      good: {
        title: "Ask for a check if",
        items: [
          { title: "You are over 40", text: "The risk rises with age." },
          { title: "Glaucoma runs in your family", text: "Above all a parent, brother or sister." },
          { title: "You use steroid medicine", text: "Drops, tablets or creams near the eyes can raise the pressure." },
          { title: "You have diabetes or high short sight", text: "Both raise the risk. So does an old eye injury." },
        ],
      },
      notGood: {
        title: "Go to an eye emergency service now if",
        items: [
          { title: "Your eye hurts badly and is red", text: "Especially if your sight is also blurred." },
          { title: "You see halos and feel sick", text: "With a headache around the eye. This can be a sudden attack." },
          { title: "Your sight drops suddenly", text: "In one eye or both." },
          { title: "It happened after a blow", text: "An injury can raise the pressure quickly." },
        ],
      },
      button: "Book a Glaucoma Check",
    },
    lifeAfter: {
      heading: "Living With Glaucoma",
      text: "What you do at home decides much of the result.",
      cards: [
        { art: "eyeDrops", title: "Drops every day", text: "Use them at the same time each day, also when you see well. Tell the doctor if they bother you." },
        { art: "calendar", title: "Do not miss visits", text: "You cannot feel your eye pressure. Only tests show if the treatment is working." },
        { art: "family", title: "Tell your family", text: "Parents, brothers, sisters and grown-up children should have their eyes checked." },
      ],
    },
    faq: {
      heading: "Questions About Glaucoma",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Can glaucoma be cured?", answer: "No, but it can usually be controlled. Treatment aims to stop or slow further damage. It cannot bring back sight that is already lost." },
        { question: "Will I go blind?", answer: "Most people who are found early and use their treatment keep useful sight for life. The risk is higher when glaucoma is found late or treatment is stopped." },
        { question: "Can I stop the drops when my pressure is normal?", answer: "No. The pressure is normal because of the drops. If you stop, it can rise again without you noticing. Talk with the doctor first." },
        { question: "Is glaucoma the same as a cataract?", answer: "No. A cataract is a cloudy lens, and surgery can restore sight. Glaucoma damages the nerve, and that damage is permanent. Some people have both." },
        { question: "What are the risks of treatment?", answer: "Drops can cause redness or stinging, and some can affect your breathing or heartbeat, so tell the doctor about asthma or heart disease. Laser can raise the pressure for a short time. Surgery has risks such as infection, bleeding, very low pressure and loss of sight." },
        { question: "How much does glaucoma care cost?", answer: "Placeholder text. The clinic's prices, or how patients can ask for them, go here." },
      ],
    },
  },

  squint: {
    meta: {
      title: "Squint and Ptosis Surgery | Safi Eye Care",
      description: "How squint surgery lines up the eyes, how ptosis surgery lifts a drooping eyelid, why children need early checks, and what to expect.",
    },
    hero: {
      heading: "Squint and ptosis surgery,",
      highlight: "for eyes that turn or eyelids that droop",
      text: "Squint surgery adjusts the muscles that move the eyes, so that they line up better. Ptosis surgery lifts an upper eyelid that hangs too low.",
      button: "Book a Consultation",
      points: ["For children and adults", "Glasses or a patch may come first", "Usually home the same day"],
      art: "squintHero",
    },
    intro: {
      heading: "What Is a Squint?",
      text: "A squint means that the two eyes do not look in the same direction. One eye may turn in, out, up or down, all the time or only sometimes. In children the brain may start to ignore the turned eye, which can leave it with weak sight. Adults who get a squint often see double.",
      art: "squintCompare",
      caption: "Both eyes looking the same way, and an eye that turns inwards.",
    },
    reasons: {
      heading: "What Is Ptosis?",
      items: [
        { title: "An upper eyelid that hangs too low", text: "Some people are born with it. In adults the muscle that lifts the eyelid often becomes loose with age." },
        { title: "It can block your sight", text: "You may lift your eyebrows or tilt your head back to see, and feel tired in the evening." },
        { title: "It can affect a child's sight", text: "If the eyelid covers the pupil, sight may not develop well. This needs an early check." },
      ],
      art: "ptosisCompare",
      caption: "An eyelid at its usual height, and one that covers part of the pupil.",
    },
    journey: {
      heading: "Your Treatment Journey",
      text: "Surgery is often not the first step. This is what usually happens.",
      steps: [
        { title: "Eye examination", text: "We test the sight of each eye, how the eyes move and work together, and the height and strength of the eyelids." },
        { title: "Treatment without surgery", text: "Glasses can straighten some squints. A patch or drops can train a weak eye in children. Some adults use prism glasses for double vision." },
        { title: "Planning surgery", text: "The doctor measures the angle of the squint or the height of the eyelid and explains what can be expected." },
        { title: "Surgery day", text: "Children are asleep for the operation, and adults often are for squint surgery. Eyelid surgery in adults is often done with an injection that numbs the lid." },
        { title: "Recovery", text: "The eye is red or the lid is swollen at first. The final result is judged after some weeks to months." },
      ],
    },
    procedure: {
      heading: "How Squint Surgery Works",
      text: "Six small muscles move each eye. The surgeon changes the pull of one or more of them. The eye is not taken out.",
      stages: [
        { art: "muscleBefore", title: "One muscle pulls too much", text: "The eye turns to one side. Here it is drawn from above." },
        { art: "muscleMove", title: "The muscle is moved", text: "It is attached further back so it pulls less. Another muscle may be shortened to pull more." },
        { art: "musclesAligned", title: "The eyes line up better", text: "Sometimes both eyes are treated, even if only one seems to turn." },
      ],
    },
    comparison: {
      heading: "Squint and Ptosis Surgery Compared",
      text: "They treat different muscles, and one person can need both.",
      columns: [{ label: "Squint Surgery" }, { label: "Ptosis Surgery" }],
      rows: [
        { label: "What is changed", values: ["Muscles that turn the eye", "The muscle that lifts the eyelid"] },
        { label: "Main aim", values: ["Eyes that line up better, less double vision", "A higher eyelid and a wider view"] },
        { label: "Anaesthetic", values: ["Usually asleep", "Adults often awake with a numbed eyelid"] },
        { label: "Afterwards", values: ["Gritty for some days; can be red for weeks", "Swelling and bruising for about two weeks"] },
        { label: "Second operation", values: ["Needed by some people", "Needed by some people"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "When Should You Come?",
      text: "Children should be checked early. In adults a sudden change can be a warning sign.",
      good: {
        title: "Book a check if",
        items: [
          { title: "Your child's eye turns", text: "After the first few months of life this is not normal, also when it comes and goes." },
          { title: "An eyelid covers the pupil", text: "In a child this should be seen soon." },
          { title: "You see double", text: "Or you close one eye to see clearly." },
          { title: "An old squint bothers you", text: "Adults can have surgery too, even many years later." },
        ],
      },
      notGood: {
        title: "Get medical help now if",
        items: [
          { title: "Double vision starts suddenly", text: "It can come from a nerve problem or a stroke." },
          { title: "An eyelid drops suddenly", text: "Above all with a headache or a pupil that has changed size." },
          { title: "Your face or arm is weak", text: "Or your speech is unclear. Call an ambulance." },
          { title: "A child's pupil looks white", text: "Also in photos. It needs an urgent eye examination." },
        ],
      },
      button: "Book a Consultation",
    },
    lifeAfter: {
      heading: "After Surgery",
      text: "Good care at home helps the eye or eyelid to heal.",
      cards: [
        { art: "eyeDrops", title: "Drops and ointment", text: "Use them as told. After eyelid surgery the eye may not close fully at first and can become dry." },
        { art: "noRubbing", title: "No rubbing", text: "Rubbing can loosen the stitches. Watch small children closely." },
        { art: "glasses", title: "Glasses may still be needed", text: "Surgery changes the position of the eye or eyelid, not the prescription." },
      ],
    },
    faq: {
      heading: "Questions About Squint and Ptosis",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Will my child grow out of a squint?", answer: "Do not wait for this. In the first months of life the eyes can wander, but after that a squint should be checked. Weak sight is easier to treat at a young age." },
        { question: "Can glasses correct a squint?", answer: "Sometimes. Some children turn their eyes in because they are long-sighted, and glasses can help a lot. Others need surgery as well." },
        { question: "Is it too late for surgery as an adult?", answer: "Usually not. Surgery can improve how the eyes line up at almost any age. It does not usually improve sight in an eye that has been weak since childhood." },
        { question: "Will I see double after squint surgery?", answer: "It can happen for some days or weeks while your brain adjusts. In a few people it lasts longer and needs treatment. The doctor tests this risk before surgery." },
        { question: "What are the risks?", answer: "The eye or eyelid can end up slightly too high, too low or not quite straight, and some people need another operation. Other risks are double vision, a dry eye, infection, bleeding and, very rarely, loss of sight." },
        { question: "How much does surgery cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },
};
