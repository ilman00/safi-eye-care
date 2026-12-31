import type { TreatmentPageData } from "./treatmentPages";

/* DRAFT CONTENT: the clinic must confirm that it offers these treatments, and its doctor must check
   all medical wording and numbers here, before the website goes live.
   Text that starts with "Placeholder" must be replaced. */

export const retinaPages: Record<string, TreatmentPageData> = {
  "diabetic-eye-care": {
    meta: {
      title: "Diabetic Eye Care | Safi Eye Care",
      description: "How diabetes can damage the retina without early symptoms, how often to have your eyes checked, and which treatments can protect your sight.",
    },
    hero: {
      heading: "Diabetic eye care,",
      highlight: "to protect your sight early",
      text: "Diabetes can damage the back of the eye before you notice anything. Regular checks find changes early, when treatment can do the most.",
      button: "Book a Diabetic Eye Check",
      points: ["Find changes early", "Retina checks and scans", "Laser or injections when needed"],
      art: "diabeticHero",
    },
    intro: {
      heading: "How Does Diabetes Affect the Eyes?",
      text: "The retina is the layer at the back of the eye that turns light into sight. High blood sugar damages its tiny blood vessels over the years. They can leak, bleed or close. This is called diabetic retinopathy. When fluid collects in the centre of the retina, it is called diabetic macular oedema.",
      art: "diabeticCompare",
      caption: "The back of the eye as the doctor sees it. The right side shows small bleeds and yellow deposits.",
    },
    reasons: {
      heading: "Signs You Should Not Ignore",
      items: [
        { title: "Often there are no signs at first", text: "You can see well and still have damage. This is why checks matter even when your sight is good." },
        { title: "Blurred or changing sight", text: "Sight that changes from day to day, or lines that look wavy, can mean swelling in the retina." },
        { title: "Sudden spots, flashes or a shadow", text: "This can be bleeding or a retinal detachment. Get your eyes checked the same day." },
      ],
      art: "diabeticView",
      caption: "A drawing of how a street can look with healthy sight and with advanced diabetic eye disease.",
    },
    journey: {
      heading: "What Happens at a Diabetic Eye Check",
      text: "Most of the visit is simple tests. This is what usually happens.",
      steps: [
        { title: "Your health and your sight", text: "We ask about your diabetes, blood pressure and medicines, and test your vision. Bring your latest blood results if you have them." },
        { title: "Drops to widen the pupil", text: "They help the doctor see the whole retina. Your sight is blurry for a few hours, so do not drive yourself home." },
        { title: "Looking at the retina", text: "The doctor examines the back of the eye. An OCT scan can show swelling that cannot be seen in other ways." },
        { title: "Your result", text: "The doctor explains what was found, whether you need treatment and when to come back." },
        { title: "Working with your diabetes doctor", text: "Good control of blood sugar, blood pressure and cholesterol lowers the risk of damage." },
      ],
    },
    procedure: {
      heading: "If You Need Treatment",
      text: "Many people only need regular checks. When the damage gets worse, these are the usual options.",
      stages: [
        { art: "retinaScan", title: "Closer checks", text: "In early stages the doctor scans the retina more often and treats only if it changes." },
        { art: "eyeInjectionCard", title: "Eye injections", text: "Medicine inside the eye can reduce swelling and stop leaking blood vessels." },
        { art: "retinaLaser", title: "Retina laser", text: "Laser spots on the outer retina help to stop weak new blood vessels from growing." },
      ],
    },
    comparison: {
      heading: "Treatments Compared",
      text: "Some people need more than one of these. The doctor decides from your scans and examination.",
      columns: [{ label: "Eye Injections", slug: "intravitreal-injections" }, { label: "Retina Laser", slug: "pascal-laser" }, { label: "Surgery", slug: "vitreo-retinal-surgery" }],
      rows: [
        { label: "Often used for", values: ["Swelling in the centre of the retina, and new blood vessels", "New blood vessels, and some leaking areas", "Bleeding that does not clear, or a pulled retina"] },
        { label: "Where", values: ["In a clean treatment room", "In the clinic, sitting at a machine", "In the operating room"] },
        { label: "How often", values: ["Usually several, often monthly at first", "One or more sessions", "Usually one operation, sometimes more"] },
        { label: "Main aim", values: ["Reduce swelling and protect or improve sight", "Prevent serious sight loss", "Clear the view and repair the retina"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "When Should You Have Your Eyes Checked?",
      text: "Everyone with diabetes needs eye checks, also when sight is good.",
      good: {
        title: "Usual times for a check",
        items: [
          { title: "Type 2 diabetes", text: "When you are diagnosed, and then usually every year." },
          { title: "Type 1 diabetes", text: "Within five years of the diagnosis, and then usually every year." },
          { title: "Pregnancy with diabetes", text: "Before or early in pregnancy, and again as the doctor advises." },
          { title: "Damage already found", text: "More often than once a year. The doctor tells you when." },
        ],
      },
      notGood: {
        title: "Do not wait for your next visit if",
        items: [
          { title: "Your sight drops suddenly", text: "In one eye or both." },
          { title: "You see many new floaters", text: "Dark spots or threads can be a sign of bleeding." },
          { title: "You see flashes or a shadow", text: "The retina may be coming loose. This is an emergency." },
          { title: "Your eye is red and painful", text: "Some people with diabetes get a dangerous rise in eye pressure." },
        ],
      },
      button: "Book Your Eye Check",
    },
    lifeAfter: {
      heading: "What You Can Do Yourself",
      text: "Your daily care protects your eyes as much as any treatment.",
      cards: [
        { art: "sugarCheck", title: "Control your blood sugar", text: "Also your blood pressure and cholesterol. Ask your doctor what levels are right for you." },
        { art: "calendar", title: "Keep the yearly check", text: "Choose a month you will remember and book every year." },
        { art: "sport", title: "Stay active and do not smoke", text: "Both help your blood vessels, also the tiny ones in your eyes." },
      ],
    },
    faq: {
      heading: "Questions About Diabetic Eye Care",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "I see well. Do I still need a check?", answer: "Yes. Early damage usually causes no symptoms. By the time sight gets worse, treatment is harder and lost sight may not come back." },
        { question: "Can diabetic retinopathy be cured?", answer: "It cannot be cured completely, but it can often be controlled. Early treatment and good diabetes control lower the risk of serious sight loss." },
        { question: "Is a new pair of glasses enough?", answer: "Not always. High blood sugar can change your prescription for a while, but blurred sight can also come from the retina. Have the eye examined before you buy new glasses." },
        { question: "Does diabetes cause other eye problems?", answer: "Yes. Cataract is more common and often comes earlier, and the risk of glaucoma is higher. The eye check looks for these too." },
        { question: "Can I drive after the check?", answer: "Not until the drops have worn off, which usually takes a few hours. Bring someone with you, and bring sunglasses." },
        { question: "How much does a diabetic eye check cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  "vitreo-retinal-surgery": {
    meta: {
      title: "Retinal Diseases and Surgery | Safi Eye Care",
      description: "Warning signs of a retinal detachment, which retina problems may need surgery, how vitrectomy works and what recovery is like.",
    },
    hero: {
      heading: "Retinal surgery,",
      highlight: "for serious problems at the back of the eye",
      text: "A detached retina, a macular hole or bleeding inside the eye can threaten your sight. Some of these need treatment very quickly.",
      button: "Book a Retina Check",
      points: ["Repairs a detached retina", "Works through very small openings", "Some problems are urgent"],
      art: "retinalHero",
    },
    intro: {
      heading: "What Can Go Wrong With the Retina?",
      text: "The retina lines the back of the eye like wallpaper and turns light into sight. The eye is filled with a clear gel. As the gel changes with age, or after an injury, it can pull on the retina and tear it. Fluid can then get behind the retina and lift it off. This is a retinal detachment.",
      art: "detachedLabelled",
      caption: "The eye seen from the side. Part of the retina has come away from the back wall of the eye.",
    },
    reasons: {
      heading: "Urgent: Get Checked the Same Day",
      items: [
        { title: "Sudden flashes of light", text: "Like small lightning at the edge of your sight, also with your eyes closed." },
        { title: "Many new floaters", text: "Dark spots, threads or a cloud that appear suddenly." },
        { title: "A shadow or curtain", text: "A dark area that spreads from one side. Do not wait, even if you have no pain." },
      ],
      art: "retinalSigns",
      caption: "A drawing of how the warning signs can look. They do not hurt, so they are easy to ignore.",
    },
    journey: {
      heading: "Your Retinal Surgery Journey",
      text: "The timing depends on the problem. This is what usually happens.",
      steps: [
        { title: "Retina examination", text: "Drops widen the pupil so that the doctor can see the whole retina. Scans or ultrasound show more detail." },
        { title: "How urgent is it?", text: "Some detachments need surgery within a day or so. A macular hole or a membrane can usually be planned." },
        { title: "Surgery day", text: "The eye is numbed, or you are asleep. The length of the operation depends on the repair. Many people go home the same day." },
        { title: "The first weeks", text: "If there is gas in your eye, sight is very poor at first and clears slowly. You may have to keep your head in a certain position for some days." },
        { title: "Longer recovery", text: "Sight can keep improving for months. How much comes back depends on the damage before surgery." },
      ],
    },
    procedure: {
      heading: "How a Vitrectomy Works",
      text: "Vitrectomy is the most common retinal operation. The surgeon works inside the eye through very small openings.",
      stages: [
        { art: "retinalOpenings", title: "The gel is removed", text: "Fine instruments take out the gel that pulls on the retina, or blood that blocks the view." },
        { art: "retinalSeal", title: "The retina is repaired", text: "The retina is laid flat again. Laser or freezing seals the area around a tear." },
        { art: "retinalGas", title: "Gas or oil holds it", text: "It supports the retina while it heals. Gas goes away by itself. Oil is usually taken out later." },
      ],
    },
    comparison: {
      heading: "Common Retina Problems Compared",
      text: "The same symptoms can have different causes, so an examination comes first.",
      columns: [{ label: "Retinal Detachment" }, { label: "Macular Hole" }, { label: "Bleeding in the Eye" }],
      rows: [
        { label: "What it is", values: ["The retina lifts off the back of the eye", "A small gap in the centre of the retina", "Blood in the gel, often from diabetes or a tear"] },
        { label: "What you may notice", values: ["Flashes, floaters, a spreading shadow", "A blurred or missing spot in the middle", "Many floaters, a red haze or a cloud"] },
        { label: "How fast to act", values: ["The same day", "Soon, as planned by the doctor", "The same day, to find the cause"] },
        { label: "Usual treatment", values: ["Surgery", "Often vitrectomy with a gas bubble", "Waiting, laser, injections or vitrectomy"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Who Should Have a Retina Check?",
      text: "Some people have a higher risk. These lists help you decide how soon to come.",
      good: {
        title: "Ask for a check if",
        items: [
          { title: "You are very short-sighted", text: "The retina is often thinner and tears more easily." },
          { title: "A close relative had a detachment", text: "Or you had one in the other eye." },
          { title: "You have diabetes", text: "Checks can find weak blood vessels before they bleed." },
          { title: "Straight lines look bent", text: "This can be a sign of a problem in the centre of the retina." },
        ],
      },
      notGood: {
        title: "Go to an eye emergency service now if",
        items: [
          { title: "You see a shadow or curtain", text: "It can get larger within hours." },
          { title: "Flashes and floaters start suddenly", text: "Especially when both come together." },
          { title: "Your sight drops suddenly", text: "Even if it does not hurt." },
          { title: "Your eye was hit or pierced", text: "Do not press on it, and do not rinse it if something is stuck in it." },
        ],
      },
      button: "Book a Retina Check",
    },
    lifeAfter: {
      heading: "After Retinal Surgery",
      text: "These rules matter most when there is gas in your eye. The doctor tells you which ones apply to you.",
      cards: [
        { art: "headRest", title: "Head position", text: "You may have to lie or sit in a certain way for some days, so the bubble presses on the right place." },
        { art: "noFlying", title: "No flying with gas", text: "The gas expands at height and can blind the eye. This also applies to high mountain roads." },
        { art: "calendar", title: "Check-ups", text: "Pressure can rise after surgery, and a retina can come loose again. Do not miss a visit." },
      ],
    },
    faq: {
      heading: "Questions About Retinal Surgery",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Will my sight come back?", answer: "It depends on how long and how badly the centre of the retina was affected. When it is treated before the centre comes loose, the chance of good sight is much better." },
        { question: "How often does one operation work?", answer: "For a retinal detachment, one operation is enough in about 8 or 9 out of 10 people. The others need more surgery." },
        { question: "How long does the gas stay in my eye?", answer: "Usually from about two to eight weeks, depending on the type of gas. Tell every doctor about it before any other operation, because some anaesthetic gases are dangerous during this time." },
        { question: "Are all floaters dangerous?", answer: "No. A few floaters that have been there for a long time are usually harmless. Sudden new ones need a check the same day." },
        { question: "What are the risks?", answer: "A cataract is common after vitrectomy if you still have your natural lens. Other risks are high eye pressure, bleeding, a retina that comes loose again and, rarely, infection or loss of sight. Contact the clinic at once if you have strong pain or your sight gets worse." },
        { question: "How much does retinal surgery cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },

  "intravitreal-injections": {
    meta: {
      title: "Intravitreal Eye Injections | Safi Eye Care",
      description: "Why medicine is injected into the eye for macular degeneration, diabetic swelling and blocked veins, what it feels like and what to watch for.",
    },
    hero: {
      heading: "Eye injections,",
      highlight: "to treat swelling and leaking in the retina",
      text: "A very fine needle places medicine inside the eye, close to where it is needed. The eye is numbed first, and the injection itself takes only seconds.",
      button: "Book a Retina Check",
      points: ["Eye is numbed first", "Injection takes seconds", "Usually home the same day"],
      art: "injectionHero",
    },
    intro: {
      heading: "Why Inject Medicine Into the Eye?",
      text: "In some diseases, blood vessels in the retina leak, or weak new ones grow. Fluid collects in the macula, the centre of the retina that you use for reading and for seeing faces. Eye drops and tablets reach it poorly, so the medicine is placed inside the eye.",
      art: "maculaSwelling",
      caption: "The centre of the retina in cross-section, much enlarged. Fluid makes it thicker and sight blurry.",
    },
    reasons: {
      heading: "What the Medicine Does",
      items: [
        { title: "It dries out the swelling", text: "Most injections block a signal, called VEGF, that makes blood vessels leak and grow." },
        { title: "It protects your central sight", text: "The aim is to stop sight getting worse. In some people it also improves." },
        { title: "It works for a limited time", text: "The effect wears off, so most people need more than one injection." },
      ],
      art: "eyeInjection",
      caption: "The needle goes through the white of the eye, away from the lens and the cornea.",
    },
    journey: {
      heading: "What to Expect on the Day",
      text: "The visit takes longer than the injection. This is what usually happens.",
      steps: [
        { title: "Vision test and scan", text: "The doctor checks your sight and scans the retina to decide whether you need an injection that day." },
        { title: "Getting ready", text: "Drops numb the eye. The skin and the eye are cleaned to prevent infection, and a small clip holds the eyelids open." },
        { title: "The injection", text: "You look in one direction. You may feel pressure or a short sting. It is over in a few seconds." },
        { title: "Going home", text: "Sight can be blurry for some hours, and you may see small dark bubbles. Someone should take you home." },
        { title: "The next visit", text: "Treatment often starts with one injection a month for about three months. After that, the scans show how often you need more." },
      ],
    },
    procedure: {
      heading: "How Treatment Is Planned",
      text: "The number of injections is different for each person. Scans guide the plan.",
      stages: [
        { art: "retinaScan", title: "Scan", text: "An OCT scan shows how much fluid there is in the retina." },
        { art: "eyeInjectionCard", title: "Inject", text: "The medicine spreads through the gel and reaches the retina." },
        { art: "retinaScanDry", title: "Check again", text: "The doctor compares the scans and decides when the next injection is due." },
      ],
    },
    comparison: {
      heading: "What Are Injections Used For?",
      text: "These are the three most common reasons. Wet AMD is short for wet age-related macular degeneration.",
      columns: [{ label: "Wet AMD" }, { label: "Diabetic Swelling" }, { label: "Blocked Vein" }],
      rows: [
        { label: "What happens", values: ["Weak new blood vessels grow under the retina", "Damaged blood vessels leak into the centre", "A blocked vein makes the retina swell"] },
        { label: "Who gets it", values: ["Mostly people over 50", "People with diabetes", "Often people with high blood pressure"] },
        { label: "What you may notice", values: ["Bent lines or a dark spot in the middle", "Blurred or changing sight", "Sudden blur in one eye"] },
        { label: "How fast to act", values: ["Within days", "As the doctor advises", "Within days"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Before Your Injection",
      text: "The doctor decides from your scans. These lists show what is important to know.",
      good: {
        title: "Injections may help if",
        items: [
          { title: "Scans show fluid in the macula", text: "This is the main reason to treat." },
          { title: "New blood vessels are growing", text: "They can bleed and leave scars." },
          { title: "The disease is found early", text: "Treatment works better before scars form." },
          { title: "You can come regularly", text: "Missed visits can mean lost sight." },
        ],
      },
      notGood: {
        title: "Tell the doctor first if",
        items: [
          { title: "Your eye is red or sticky", text: "An infection has to be treated before the injection." },
          { title: "You had a stroke or heart attack", text: "Especially in the last few months." },
          { title: "You are or may be pregnant", text: "Or you are breastfeeding. The treatment may have to wait." },
          { title: "You have allergies", text: "For example to iodine, which is often used to clean the eye." },
        ],
      },
      button: "Book a Retina Check",
    },
    lifeAfter: {
      heading: "After Your Injection",
      text: "Most people are back to their usual routine the next day.",
      cards: [
        { art: "noRubbing", title: "Do not rub the eye", text: "It is numb for some hours, and you could scratch it without feeling it." },
        { art: "calendar", title: "Come on time", text: "The effect wears off. A delay can let the swelling come back." },
        { art: "reading", title: "Test each eye at home", text: "Cover one eye and look at lines of text. Tell us if they look bent or a part is missing." },
      ],
    },
    faq: {
      heading: "Questions About Eye Injections",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Does it hurt?", answer: "Most people feel only pressure or a short sting, because the eye is numbed. Later that day the eye can feel gritty or sore. This should get better by the next day, not worse." },
        { question: "How many injections will I need?", answer: "It depends on the disease and on how your eye responds. Many people start with three monthly injections. Some need treatment for years, with longer breaks between visits." },
        { question: "Will I see the needle?", answer: "No. It comes from the side while you look in another direction." },
        { question: "My eye is bright red afterwards. Is that dangerous?", answer: "A red patch on the white of the eye is common. It is a small bruise and fades within one to two weeks. Redness that spreads together with pain or worse sight is different and needs help at once." },
        { question: "What are the risks?", answer: "Serious problems are rare. An infection inside the eye happens in about 1 in 2,000 injections. Others are bleeding, raised pressure, a cataract and a retinal detachment. Contact the clinic at once if pain, redness or blurred sight get worse in the following days." },
        { question: "How much does an eye injection cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here. The type of medicine usually changes the price." },
      ],
    },
  },

  "pascal-laser": {
    meta: {
      title: "Pascal Laser for the Retina | Safi Eye Care",
      description: "How Pascal pattern laser treats diabetic retinopathy, blocked veins and retinal tears, how the session feels and what to expect afterwards.",
    },
    hero: {
      heading: "Pascal laser,",
      highlight: "a quicker way to treat the retina",
      text: "This retina laser places a whole pattern of small spots at once. It is used for diabetic retinopathy and some other retina problems, to protect the sight you have.",
      button: "Book a Retina Check",
      points: ["Pattern of spots at once", "Eye drops numb the eye", "Usually home the same day"],
      art: "pascalHero",
    },
    intro: {
      heading: "What Is Pascal Laser?",
      text: "Laser has been used for many years to treat the retina. Older machines usually place one spot at a time. Pascal places a pattern of evenly spaced spots with very short pulses, so treating a large area can take less time and is often less painful.",
      art: "spotCompare",
      caption: "A simple picture of the difference. The real spots are less than half a millimetre wide.",
    },
    reasons: {
      heading: "Why the Doctor May Advise It",
      items: [
        { title: "To stop weak new blood vessels", text: "In advanced diabetic retinopathy, treating the outer retina lowers the signal that makes them grow." },
        { title: "To seal a retinal tear", text: "Spots around a tear can stop fluid from getting behind the retina." },
        { title: "After a blocked vein", text: "Laser can help when parts of the retina no longer get enough blood." },
      ],
      art: "retinaLaser",
      caption: "Laser spots, drawn in white, on the outer retina. The centre, used for reading, is left alone.",
    },
    journey: {
      heading: "Your Pascal Laser Session",
      text: "The laser part often takes 10 to 20 minutes. Plan for a longer visit.",
      steps: [
        { title: "Checks and drops", text: "The doctor checks your sight and gives you drops that widen the pupil. They take some time to work." },
        { title: "Numbing the eye", text: "More drops numb the surface. You sit at the machine with your chin on a support." },
        { title: "The laser", text: "The doctor holds a contact lens on your eye. You see bright flashes, and you may feel a sting or a dull ache." },
        { title: "Going home", text: "Your sight is dazzled and blurry for some hours. Bring sunglasses and someone to take you home." },
        { title: "Follow-up", text: "The doctor checks the retina again after some weeks. Some people need more sessions." },
      ],
    },
    procedure: {
      heading: "How the Treatment Works",
      text: "The laser makes tiny, controlled spots in the outer part of the retina.",
      stages: [
        { art: "widePupil", title: "The pupil is widened", text: "A wide pupil lets the doctor reach the outer retina." },
        { art: "patternLaser", title: "Patterns are placed", text: "The doctor chooses the size of each pattern and places them one after another." },
        { art: "retinaScanDry", title: "The retina is checked", text: "Scans at later visits show whether the disease has settled." },
      ],
    },
    comparison: {
      heading: "Pascal Laser and Other Treatments",
      text: "Laser and injections often work together. The doctor decides from your scans.",
      columns: [{ label: "Pascal Laser" }, { label: "Eye Injections", slug: "intravitreal-injections" }, { label: "Single-Spot Laser", slug: "yag-argon-laser" }],
      rows: [
        { label: "How it works", values: ["Patterns of spots on the outer retina", "Medicine that reduces leaking and swelling", "One spot at a time"] },
        { label: "Often used for", values: ["Large areas, such as in diabetic retinopathy", "Swelling in the centre of the retina", "Small areas and single tears"] },
        { label: "Sessions", values: ["One or more", "Usually several, often monthly at first", "Often more for large areas"] },
        { label: "Comfort", values: ["Often less painful", "Short sting or pressure", "Can sting more"] },
      ],
      note: "This is general information. Your doctor will tell you what applies to your eyes.",
    },
    suitability: {
      heading: "Is Pascal Laser Right for You?",
      text: "The doctor decides after looking at your retina. These lists show what matters.",
      good: {
        title: "It may be advised if",
        items: [
          { title: "Diabetes has caused new blood vessels", text: "They are weak and can bleed into the eye." },
          { title: "You have a retinal tear", text: "And the retina has not come loose." },
          { title: "A vein in the retina is blocked", text: "And new blood vessels have started to grow." },
          { title: "Coming often is difficult", text: "Laser can need fewer visits than injections alone." },
        ],
      },
      notGood: {
        title: "Another option may be better if",
        items: [
          { title: "The centre of the retina is swollen", text: "Injections are often used first." },
          { title: "Blood blocks the view", text: "The laser light cannot get through. Surgery may be needed." },
          { title: "The retina is already detached", text: "This usually needs surgery." },
          { title: "A dense cataract is in the way", text: "It may have to be removed first." },
        ],
      },
      button: "Book a Retina Check",
    },
    lifeAfter: {
      heading: "After the Laser",
      text: "The eye needs little care, but some things help.",
      cards: [
        { art: "sunglasses", title: "Bring sunglasses", text: "The wide pupil and the bright flashes make your eyes sensitive for some hours." },
        { art: "sugarCheck", title: "Control your blood sugar", text: "If you have diabetes, this matters as much as the laser." },
        { art: "calendar", title: "Come back for checks", text: "The disease can become active again, even when you see well." },
      ],
    },
    faq: {
      heading: "Questions About Pascal Laser",
      text: "Short answers to what patients often ask. Your doctor can tell you more about your own eyes.",
      items: [
        { question: "Will the laser improve my sight?", answer: "Usually not. The aim is to protect the sight you have and to lower the risk of serious loss later." },
        { question: "Does it hurt?", answer: "The drops numb the surface, but you may still feel a sting or an ache deeper in the eye. Tell the doctor, because the laser can be paused or adjusted." },
        { question: "Can I drive afterwards?", answer: "Not on the same day. Treating a large area can also reduce side vision and night vision, so ask the doctor whether this affects your driving." },
        { question: "Why do I need laser if I see well?", answer: "Weak new blood vessels often cause no symptoms until they bleed. Treating them before that happens gives the best chance of keeping your sight." },
        { question: "What are the risks?", answer: "Possible effects are weaker side and night vision, swelling in the centre of the retina, trouble focusing up close for a while and, rarely, bleeding or loss of central sight. Contact the clinic at once if you see many new floaters, flashes or a shadow." },
        { question: "How much does Pascal laser cost?", answer: "Placeholder text. The clinic's price, or how patients can ask for one, goes here." },
      ],
    },
  },
};
