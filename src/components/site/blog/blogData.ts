import type { TreatmentArtName } from "@/components/site/treatments/TreatmentArt";

export type BlogSection = { heading: string; paragraphs: string[]; points?: string[] };

export type BlogPost = {
  slug: string; // the address: /blog/<slug>
  title: string;
  excerpt: string; // shown on the card and in Google results
  category: string;
  date: string; // YYYY-MM-DD
  /* Put a photo in public/blog and set e.g. { src: "/blog/dry-eyes.jpg", alt: "..." }. While null, the drawing is shown. */
  image: { src: string; alt: string } | null;
  art: TreatmentArtName;
  keyPoints: string[];
  sections: BlogSection[];
  urgent?: string; // red box: when the reader should not wait
  treatments: string[]; // slugs from treatmentsData.ts, shown as links under the post
  /* true shows a "Sample post" label. Set it to false once the clinic's doctor has checked the text. */
  sample: boolean;
};

/* SAMPLE POSTS: our own draft wording. The clinic's doctor must check every post before the website goes live.
   To add a post, copy one entry and change it. The order here does not matter: the newest date comes first.
   Later these will come from the admin panel instead of this file. */
const posts: BlogPost[] = [
  {
    slug: "tired-eyes-from-screens",
    title: "Tired Eyes From Screens? Simple Habits That Help",
    excerpt: "Long hours on a phone or laptop can leave your eyes dry, sore and blurry. A few small changes make a real difference.",
    category: "Everyday Eye Care",
    date: "2026-12-28",
    image: null,
    art: "computer",
    keyPoints: [
      "We blink less when we look at a screen, so the eyes dry out.",
      "Every 20 minutes, look far away for at least 20 seconds.",
      "Symptoms that do not go away need an eye check.",
    ],
    sections: [
      {
        heading: "Why Screens Make Your Eyes Tired",
        paragraphs: [
          "When you concentrate on a screen, you blink less often than usual. Blinking spreads a fresh layer of tears over the eye, so fewer blinks mean drier eyes. Your eyes also hold their focus at one near distance for a long time.",
          "The result can be dryness, burning, blurred vision or a headache at the end of the day. These symptoms are usually temporary.",
        ],
      },
      {
        heading: "Habits That Help",
        paragraphs: ["Start with the 20-20-20 rule: every 20 minutes, look at something at least 20 feet (6 metres) away for at least 20 seconds. Then check how you sit and work:"],
        points: [
          "Keep the screen about an arm's length away and look slightly down at it.",
          "Match the brightness of the screen to the room and avoid reflections.",
          "Blink fully and often, especially when you read.",
          "Keep air from a fan, heater or air conditioner away from your face.",
          "If you wear contact lenses, give your eyes a break with glasses.",
        ],
      },
      {
        heading: "Do Blue Light Glasses Help?",
        paragraphs: [
          "Several studies found that blue light glasses do not improve tired eyes. The discomfort comes from how we use screens, not from the light itself. Regular breaks are free and work better.",
        ],
      },
      {
        heading: "When to Have Your Eyes Checked",
        paragraphs: [
          "Book an eye test if the discomfort lasts, if your vision stays blurry after a rest, or if you often get headaches. You may need glasses, a new prescription or treatment for dry eye.",
        ],
      },
    ],
    urgent: "Severe eye pain, a very red eye or sudden loss of vision is not screen tiredness. Get your eyes checked the same day.",
    treatments: [],
    sample: true,
  },
  {
    slug: "cataract-signs-and-when-to-have-surgery",
    title: "Cataract: Early Signs and When to Think About Surgery",
    excerpt: "Faded colours, glare at night and glasses that no longer help can all be signs of a cataract. Here is what happens next.",
    category: "Cataract",
    date: "2026-12-21",
    image: null,
    art: "cataractView",
    keyPoints: [
      "A cataract is a cloudy lens inside the eye.",
      "Surgery is the only way to remove it. Drops cannot.",
      "The right time is when it gets in the way of your daily life.",
    ],
    sections: [
      {
        heading: "What Is a Cataract?",
        paragraphs: [
          "Behind the coloured part of your eye sits a clear lens that focuses light. With age this lens can slowly turn cloudy. That is a cataract. It does not hurt, and it often develops so slowly that people get used to it.",
        ],
      },
      {
        heading: "Signs to Look Out For",
        paragraphs: ["Many people notice one or more of these changes:"],
        points: [
          "Blurred or misty vision that new glasses do not fix",
          "Glare or trouble seeing at night, for example from car headlights",
          "Colours that look faded or yellowish",
          "Extra sensitivity to light",
          "Double vision",
        ],
      },
      {
        heading: "When Is the Right Time for Surgery?",
        paragraphs: [
          "In the early stages, new glasses and better lighting may be enough. Surgery is worth considering when the cataract keeps you from things you need or want to do, such as reading, driving or working.",
          "During surgery the cloudy lens is removed and replaced with a clear artificial one. The doctor will explain the lens options, the benefits and the risks for your eyes.",
        ],
      },
      {
        heading: "Can a Cataract Come Back?",
        paragraphs: [
          "The cataract itself does not return. Months or years later, the thin membrane behind the new lens can become cloudy and blur your sight again. A short laser treatment can usually clear it.",
        ],
      },
    ],
    urgent: "A cataract develops slowly. If your vision drops suddenly or your eye is painful, get it checked the same day.",
    treatments: ["cataract-surgery", "trifocal-lenses", "yag-argon-laser"],
    sample: true,
  },
  {
    slug: "diabetes-and-yearly-eye-checks",
    title: "Diabetes and Your Eyes: Why a Yearly Check Matters",
    excerpt: "Diabetes can damage the back of the eye long before you notice anything. A yearly check finds it while it can still be treated.",
    category: "Diabetes",
    date: "2026-12-14",
    image: null,
    art: "sugarCheck",
    keyPoints: [
      "Early diabetic eye disease usually has no symptoms.",
      "Have a full eye check at least once a year.",
      "Good control of sugar, blood pressure and cholesterol protects your sight.",
    ],
    sections: [
      {
        heading: "What Diabetes Does to the Eye",
        paragraphs: [
          "High blood sugar can damage the tiny blood vessels in the retina, the layer at the back of the eye that senses light. The vessels may leak, bleed or close. This is called diabetic retinopathy.",
          "Anyone with diabetes can get it, and the risk grows the longer you have had diabetes.",
        ],
      },
      {
        heading: "Why You Should Not Wait for Symptoms",
        paragraphs: [
          "In the early stages most people see normally. By the time vision becomes blurred, the damage may already be advanced. Treatment can often stop things from getting worse, but it may not bring back sight that is lost.",
        ],
      },
      {
        heading: "How Often Should You Be Checked?",
        paragraphs: [
          "Have an eye examination with widened pupils at least once a year. If changes are found, the doctor may want to see you more often.",
          "If you have diabetes and become pregnant, or develop diabetes during pregnancy, ask for an eye check as soon as possible.",
        ],
      },
      {
        heading: "What You Can Do Yourself",
        paragraphs: ["The same steps that protect your heart and kidneys also protect your eyes:"],
        points: [
          "Take your medicines the way your doctor prescribed them.",
          "Agree on a blood sugar target with your doctor and work towards it.",
          "Have your blood pressure and cholesterol checked.",
          "Stay active and eat healthy meals.",
          "Do not smoke.",
        ],
      },
    ],
    urgent: "Sudden dark spots, a shadow or a sudden loss of vision can mean bleeding inside the eye. Get your eyes checked the same day.",
    treatments: ["diabetic-eye-care", "intravitreal-injections", "pascal-laser"],
    sample: true,
  },
  {
    slug: "preparing-for-laser-eye-surgery",
    title: "How to Prepare for Laser Eye Surgery",
    excerpt: "When to stop contact lenses, what to tell the doctor and what to plan for the day of your treatment.",
    category: "Laser Vision Correction",
    date: "2026-12-07",
    image: null,
    art: "glasses",
    keyPoints: [
      "Stop wearing contact lenses before your first examination.",
      "Tell the doctor about your health and every medicine you take.",
      "Arrange for someone to take you home.",
    ],
    sections: [
      {
        heading: "Before Your First Examination",
        paragraphs: [
          "Contact lenses change the shape of the cornea for a while, and the measurements must be exact. Stop wearing them before your visit and use glasses instead. Common advice is:",
        ],
        points: ["Soft lenses: 2 weeks before", "Toric soft lenses and rigid gas permeable lenses: at least 3 weeks before", "Hard lenses: at least 4 weeks before"],
      },
      {
        heading: "What to Tell the Doctor",
        paragraphs: [
          "Mention any eye problems, illnesses and allergies, and all medicines you take, including those bought without a prescription. Also say if your glasses changed recently, or if you are pregnant or breastfeeding. These things can affect whether and when you can have the treatment.",
        ],
      },
      {
        heading: "The Day Before and the Day Itself",
        paragraphs: ["The clinic will give you exact instructions. In general:"],
        points: [
          "Stop using creams, lotions, perfume and eye make-up the day before.",
          "Do not drive yourself. Your vision may be blurry afterwards.",
          "Bring your papers and a list of your medicines.",
          "Keep the rest of the day free so your eyes can rest.",
        ],
      },
      {
        heading: "Is Laser Surgery Right for Everyone?",
        paragraphs: [
          "No. It depends on your age, your prescription, the thickness and shape of your cornea and your general eye health. If laser is not suitable, there may be other options, such as an implantable lens. The examination will show what is possible for you.",
        ],
      },
    ],
    treatments: ["smile-pro", "femto-lasik", "prk", "icl"],
    sample: true,
  },
  {
    slug: "signs-your-child-needs-an-eye-test",
    title: "7 Signs Your Child May Need an Eye Test",
    excerpt: "Children rarely say that they cannot see well. These everyday signs tell you when it is time for a check.",
    category: "Children's Eyes",
    date: "2026-11-30",
    image: null,
    art: "family",
    keyPoints: [
      "Children often do not know that their sight is poor.",
      "A lazy eye is best treated early, ideally before the age of 7.",
      "An eye test is possible at any age, even before a child can read.",
    ],
    sections: [
      {
        heading: "Why Children Do Not Complain",
        paragraphs: ["A child who has always seen a blurry world thinks that everyone sees it that way. If only one eye is weak, the other one does the work and nobody notices. That is why parents and teachers are often the first to spot a problem."],
      },
      {
        heading: "Seven Signs to Watch For",
        paragraphs: ["Book an eye test if your child often does any of these:"],
        points: [
          "Sits very close to the TV",
          "Holds books close or loses the place while reading",
          "Has eyes that do not look in the same direction",
          "Closes one eye or tilts the head to see",
          "Rubs the eyes or blinks a lot",
          "Complains of headaches or tired eyes",
          "Seems unusually clumsy or struggles with ball games",
        ],
      },
      {
        heading: "Lazy Eye: Do Not Wait",
        paragraphs: [
          "When one eye sees less clearly, the brain may start to ignore it. This is called a lazy eye. Treatment works best while vision is still developing, ideally before the age of 7. It may include glasses, a patch over the stronger eye or eye drops.",
        ],
      },
    ],
    urgent: "A white or grey glow in your child's pupil, for example in photos taken with a flash, or a squint that appears suddenly, needs to be checked right away.",
    treatments: ["squint"],
    sample: true,
  },
  {
    slug: "eye-rubbing-and-keratoconus",
    title: "Why You Should Stop Rubbing Your Eyes",
    excerpt: "Rubbing feels good for a moment, but over time it is linked to keratoconus, a condition that changes the shape of the cornea.",
    category: "Cornea",
    date: "2026-11-23",
    image: null,
    art: "noRubbing",
    keyPoints: [
      "Frequent eye rubbing is linked to keratoconus.",
      "It often starts in the teenage years or early twenties.",
      "Found early, it can often be stopped from getting worse.",
    ],
    sections: [
      {
        heading: "What Is Keratoconus?",
        paragraphs: [
          "The cornea is the clear window at the front of the eye. In keratoconus it slowly becomes thinner and bulges into the shape of a cone. Light no longer focuses properly, and vision becomes blurred and distorted.",
          "It can run in families, and it is more common in people with allergies who often rub their eyes.",
        ],
      },
      {
        heading: "Early Signs",
        paragraphs: ["Keratoconus often begins in the teenage years or early twenties. Watch for:"],
        points: ["Glasses that need changing again and again", "Astigmatism that keeps increasing", "Blurred or distorted vision", "Glare and halos around lights at night"],
      },
      {
        heading: "How to Break the Habit",
        paragraphs: ["Itching is usually the reason people rub, so treat the itch:"],
        points: [
          "Place a clean, cool cloth over your closed eyes.",
          "Use lubricating drops if your eyes are dry.",
          "Ask the doctor about allergy treatment. Do not use steroid drops without a prescription, because they can harm your eyes.",
        ],
      },
      {
        heading: "Can It Be Treated?",
        paragraphs: [
          "Yes. Glasses or special contact lenses can improve vision, and corneal cross-linking can often stop the condition from getting worse. The earlier it is found, the more sight can be protected. A scan of the cornea shows whether you have it.",
        ],
      },
    ],
    treatments: ["cxl"],
    sample: true,
  },
];

/* Newest post first. */
export const blogPosts = posts.toSorted((a, b) => b.date.localeCompare(a.date));

export const blogCategories = [...new Set(blogPosts.map((post) => post.category))];

/* About 200 words a minute. */
export function readingMinutes(post: BlogPost) {
  const text = post.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.points ?? [])]).join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
