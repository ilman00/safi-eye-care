import { booking, clinic } from "@/lib/clinic";
import { careersEmail } from "../careers/careersData";

export type PolicySection = {
  heading: string;
  /* To put a link inside any text here, write [the words](/address). */
  paragraphs?: string[];
  points?: { title?: string; text: string }[];
  after?: string; // a paragraph under the points
  urgent?: boolean; // shows the section in a red box
  contact?: boolean; // adds the clinic's phone, WhatsApp and address from clinic.ts
};

export type Policy = {
  title: string;
  intro: string;
  description: string; // for Google results
  updated: string;
  /* true shows the "Draft" note at the top. Set it to false once the clinic has approved the text. */
  draft: boolean;
  sections: PolicySection[];
};

/* DRAFT WORDING. The clinic (and, for the first two, preferably a lawyer) must check every page before the website
   goes live. Section numbers are added automatically, so sections can be moved, added or deleted freely.
   When you change a text, change its "updated" date too.

   Search this file for "BACKEND": those texts describe how the website works today, without a database.
   They must change when the backend starts saving bookings and messages. */

export const privacyPolicy: Policy = {
  title: "Privacy Policy",
  intro: "What happens to your information when you use this website.",
  description: `How ${clinic.name} handles the information you share through this website, WhatsApp, phone and email.`,
  updated: "31 December 2026",
  draft: true,
  sections: [
    {
      heading: "About This Policy",
      paragraphs: [
        `${clinic.name} ("we", "us") runs this website. This policy explains which information you may share with us through it, what we use it for, and the choices you have.`,
        "It covers the website and the messages you send us from it. Medical records made during a visit to the clinic are described in their own section below.",
      ],
    },
    {
      /* BACKEND: the forms will save this information. Rewrite this section. */
      heading: "Information You Send Us",
      paragraphs: [
        "You can read this website without telling us who you are. Our forms do not save what you type on this website. They write a message for you, and the information reaches us only when you send that message:",
      ],
      points: [
        {
          title: "Booking an appointment",
          text: `The [${booking.label}](${booking.href}) page asks for the doctor, day and time you prefer, the patient's name and a phone number. Email, age and notes for the doctor are optional. The last button opens WhatsApp with your request written out.`,
        },
        {
          title: "Asking a question",
          text: "The form on the [Contact](/contact) page asks for your name, phone number, topic and message. Email is optional. It also opens WhatsApp with your message written out.",
        },
        {
          title: "Applying for a job",
          text: "The buttons on the [Careers](/careers) page open your own email app. We receive what you write there and the CV you attach.",
        },
        { title: "Calling or messaging us directly", text: "We receive your number and whatever you choose to tell us." },
      ],
      after:
        "When a form opens WhatsApp, the text you typed is passed to WhatsApp, even if you then decide not to send it. Please share only what we need to help you. Details about your health are best discussed at your visit.",
    },
    {
      heading: "How We Use Your Information",
      points: [
        { text: "To arrange, confirm or change your appointment." },
        { text: "To answer your question or call you back." },
        { text: "To prepare for your visit, if you sent notes for the doctor." },
        { text: "To consider your job application." },
      ],
      after: "We do not sell your information, and we do not use it to advertise other companies' products to you.",
    },
    {
      /* BACKEND: update this if the website starts using cookies for visitors, or a visitor counter such as Google Analytics. */
      heading: "Cookies and Technical Information",
      paragraphs: [
        "This website does not set its own cookies and does not use advertising or visitor-tracking tools.",
        "Like any website, it runs on a server that receives basic technical information with each visit, such as your IP address, your browser type and the page you opened. The company that hosts the website may keep this for a limited time for security and to fix problems.",
      ],
    },
    {
      heading: "Other Services We Use",
      paragraphs: ["Some parts of this website rely on other companies, which handle information under their own privacy policies:"],
      points: [
        { title: "WhatsApp", text: "Carries the messages you send us from the booking and contact pages." },
        {
          title: "YouTube",
          text: "Hosts our patient videos. The preview pictures come from YouTube, and the player loads only when you press play. YouTube then receives information such as your IP address.",
        },
        { title: "Google Maps", text: "Shows where the clinic is. Where a page contains a map, Google receives information such as your IP address when the map loads." },
        { title: "Social media", text: "Our links to social media take you to those websites. They receive your information only when you open them." },
      ],
    },
    {
      heading: "Who Can See Your Information",
      paragraphs: [
        "Your messages are read by the clinic staff who handle appointments and questions, and by the doctor when needed for your care. We share your information outside the clinic only when:",
      ],
      points: [
        { text: "you ask us to or agree to it, for example to refer you to another doctor;" },
        { text: "the law requires it; or" },
        { text: "it is needed in an emergency to protect someone's life or health." },
      ],
    },
    {
      heading: "Medical Records at the Clinic",
      paragraphs: ["Placeholder text. The clinic describes here how it stores patients' records and scans, who can open them, and how long they are kept."],
    },
    {
      /* BACKEND: say how long the website keeps bookings and messages, and how they are protected. */
      heading: "How Long We Keep Messages",
      paragraphs: [
        "This website keeps no copy of your booking request or message. The messages you send stay in WhatsApp or email, on your side and on ours.",
        "Placeholder text. The clinic writes here how long it keeps WhatsApp messages, emails and job applications.",
      ],
    },
    {
      heading: "Patient Stories and Photos",
      paragraphs: [
        "We publish a patient's words, photo or video only with that person's permission. If your story is on this website and you change your mind, tell us and we will take it down.",
      ],
    },
    {
      heading: "Children",
      paragraphs: ["A parent or guardian should book appointments and send messages for a child."],
    },
    {
      heading: "Your Choices",
      paragraphs: [
        "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. We may have to keep some records, such as medical records, where the law requires it. If you prefer not to use the forms, you can book and ask questions by phone.",
      ],
    },
    {
      heading: "Changes to This Policy",
      paragraphs: ["If the way we handle information changes, we will update this page and the date at the top."],
    },
    {
      heading: "Questions About Your Privacy",
      paragraphs: [`Contact us with any question or request about your information. For job applications, write to [${careersEmail}](mailto:${careersEmail}).`],
      contact: true,
    },
  ],
};

export const termsOfService: Policy = {
  title: "Terms of Service",
  intro: "The rules for using this website and asking for an appointment through it.",
  description: `The terms for using the ${clinic.name} website and requesting an appointment through it.`,
  updated: "31 December 2026",
  draft: true,
  sections: [
    {
      heading: "Using This Website",
      paragraphs: [
        `These terms apply when you use the website of ${clinic.name} ("we", "us"). By using the website, you accept them. If you do not agree with them, please do not use the website. You can still call or visit the clinic.`,
      ],
    },
    {
      heading: "Not Medical Advice",
      paragraphs: [
        "The information on this website is general. It does not replace an examination by an eye doctor, and using the website or sending us a message does not make you our patient. Please read our [Medical Disclaimer](/medical-disclaimer).",
      ],
    },
    {
      /* BACKEND: requests will be saved on the website instead of sent through WhatsApp. Rewrite the first point. */
      heading: "Appointments",
      points: [
        {
          title: "Requests",
          text: `The [${booking.label}](${booking.href}) page prepares a request that you send to us on WhatsApp. The times shown there are our usual hours, so a time you pick may already be taken.`,
        },
        { title: "Confirmation", text: "Your appointment is booked only when our team confirms it to you." },
        { title: "Changes", text: "If you cannot come, please tell us as early as you can, so that another patient can have the time." },
        { title: "Our side", text: "Emergencies and surgery can cause delays. If we have to move your appointment, we will contact you on the number you gave us." },
      ],
    },
    {
      heading: "Fees",
      paragraphs: [
        "This website does not take payments. The clinic will tell you the fee for a visit, test or treatment before you agree to it.",
        "Placeholder text. The clinic's rules about advance payments and refunds go here.",
      ],
    },
    {
      heading: "Treatment Decisions",
      paragraphs: [
        "Whether a treatment is suitable for you is decided by the doctor after an examination. We may advise against a treatment, or decline it, if it is not safe or not right for your eyes.",
      ],
    },
    {
      heading: "Using the Website Fairly",
      paragraphs: ["Please do not:"],
      points: [
        { text: "send requests or messages in another person's name without their permission;" },
        { text: "send false, abusive or advertising messages through our forms;" },
        { text: "try to damage the website, break into it or stop it from working." },
      ],
    },
    {
      heading: "Text, Pictures and Logo",
      paragraphs: [
        `The logo, text, drawings, photos and videos on this website belong to ${clinic.name} or to the people and companies who let us use them. You may read, print and share pages for your own personal use. Please ask us before you use them for anything else. Names of machines and treatments may be trademarks of their manufacturers.`,
      ],
    },
    {
      heading: "Links to Other Websites",
      paragraphs: ["Some links open websites and apps that we do not run, such as WhatsApp, YouTube and Google Maps. Their own terms apply there, and we are not responsible for their content."],
    },
    {
      heading: "Our Responsibility",
      paragraphs: [
        "We work to keep this website correct and available, but we cannot promise that it is always complete, up to date or free of faults. As far as the law allows, we are not responsible for loss caused by relying on the website alone or by the website being unavailable.",
        "Nothing in these terms limits a responsibility that the law does not allow us to limit, including our responsibility for the care we give at the clinic.",
      ],
    },
    {
      heading: "Privacy",
      paragraphs: ["Our [Privacy Policy](/privacy-policy) explains what happens to the information you send us."],
    },
    {
      heading: "Law",
      paragraphs: ["The laws of Pakistan apply to these terms, and the courts of Pakistan decide any dispute about them."],
    },
    {
      heading: "Changes to These Terms",
      paragraphs: ["We may update these terms. The version on this page, with the date at the top, is the one that applies."],
    },
    { heading: "Contact", paragraphs: ["Questions about these terms? Please contact us."], contact: true },
  ],
};

export const methodology: Policy = {
  title: "Methodology & Citations",
  intro: "How we write and check the medical information on this website.",
  description: `How ${clinic.name} writes and checks the medical information on this website, and the sources used.`,
  updated: "31 December 2026",
  draft: true,
  sections: [
    {
      heading: "Our Aim",
      paragraphs: [
        "We want you to understand your eyes and your options before you decide anything. So we write in plain language, describe limits and risks as well as benefits, and avoid promises about results.",
      ],
    },
    {
      /* The clinic must really work this way before "draft" is set to false. */
      heading: "How Our Pages Are Checked",
      points: [
        { title: "Writing", text: "Each page starts from the published sources listed below." },
        { title: "Doctor's check", text: "An eye doctor from the clinic reads the medical text and corrects it before we treat it as final." },
        { title: "Updates", text: "We correct a page when we learn that something on it is wrong or out of date." },
      ],
      after: "Pages, posts, reviews and videos marked as a draft or a sample have not been through this check yet.",
    },
    {
      heading: "Our Sources",
      paragraphs: ["For general information about eye conditions and treatments, we use patient information from these organisations:"],
      points: [
        { text: "[American Academy of Ophthalmology](https://www.aao.org/eye-health)" },
        { text: "[National Eye Institute, USA](https://www.nei.nih.gov)" },
        { text: "[National Health Service (NHS), UK](https://www.nhs.uk)" },
        { text: "[Moorfields Eye Hospital, London](https://www.moorfields.nhs.uk)" },
        { text: "[Food and Drug Administration (FDA), USA](https://www.fda.gov)" },
      ],
      after: `These organisations did not write or approve this website, and they have no connection with ${clinic.name}.`,
    },
    {
      heading: "Information About Our Machines",
      paragraphs: [
        "The [Technology](/technology) pages explain what each machine does and what to expect as a patient. Treatment times are typical figures. They can be different for you, and a short laser time is only one part of your visit.",
        "Placeholder text. The clinic lists here the exact models it uses and the manufacturers' documents that support what we say about them.",
      ],
    },
    {
      heading: "Drawings and Photos",
      paragraphs: [
        "Our drawings and the eye model are simplified to make things easier to understand. They are not scans of a real patient. Pictures that show how vision may look are examples, not a prediction of your own result. Some photos are stock photos and do not show our staff or patients.",
      ],
    },
    {
      heading: "Patient Reviews",
      paragraphs: [
        "The reviews on our [Testimonials](/testimonials) page come from people treated at the clinic, and we publish them only with their permission. Cards marked as a sample only show the design and are not real reviews. A review describes one person's experience, and yours may be different.",
      ],
    },
    {
      heading: "Found a Mistake?",
      paragraphs: ["Please tell us through the [Contact](/contact) page. Name the page and what you think is wrong, and we will check it."],
    },
  ],
};

export const medicalDisclaimer: Policy = {
  title: "Medical Disclaimer",
  intro: "Please read this before you rely on the health information on this website.",
  description: `The health information on the ${clinic.name} website is general and does not replace an examination by an eye doctor.`,
  updated: "31 December 2026",
  draft: true,
  sections: [
    {
      heading: "When to Get Help Right Away",
      urgent: true,
      paragraphs: ["Do not use this website, its forms or WhatsApp in an emergency. Call us or go to the nearest emergency department if you have:"],
      points: [
        { text: "sudden loss of vision, or sudden blurred or double vision;" },
        { text: "severe eye pain, especially with a red eye, headache or vomiting;" },
        { text: "new flashes of light, many new floaters, or a shadow or curtain over your vision;" },
        { text: "an eye injury, or something stuck in the eye." },
      ],
      after: "If a chemical gets into your eye, rinse it with plenty of clean water straight away, and then get help.",
    },
    {
      heading: "General Information Only",
      paragraphs: [
        "The pages, blog posts, drawings and videos on this website are here to help you understand eye conditions and treatments. They are not a diagnosis and not advice for your own case. Only a doctor who has examined your eyes can give you that.",
        "Do not stop or change a treatment, and do not put off seeing a doctor, because of something you read here.",
      ],
    },
    {
      heading: "Messages Do Not Replace a Visit",
      paragraphs: [
        "Reading this website, filling in a form or messaging us does not make you a patient of the clinic. That starts when you are registered and examined there. Our replies on WhatsApp, phone or email can help you arrange a visit, but they cannot diagnose an eye problem.",
      ],
    },
    {
      heading: "Results Are Different for Everyone",
      points: [
        { title: "No guarantee", text: "No clinic can promise a certain level of vision or a life without glasses." },
        { title: "Risks", text: "Every operation and laser treatment has risks. The doctor will explain the ones that matter for you before you decide." },
        { title: "Suitability", text: "Only an examination with the right tests can show whether a treatment is suitable for you." },
        { title: "Recovery", text: "The recovery times on this website are typical. Yours may be shorter or longer." },
      ],
    },
    {
      heading: "Patient Stories",
      paragraphs: ["Reviews and videos describe what one person experienced. They do not show what will happen in your case."],
    },
    {
      heading: "Machines and Approved Uses",
      paragraphs: [
        "Medical devices and medicines are approved for certain uses, and approvals differ between countries. Doctors sometimes recommend another use when they believe it helps the patient. If that applies to your treatment, ask your doctor to explain why, and what the other options are.",
      ],
    },
    {
      heading: "Where Our Information Comes From",
      paragraphs: ["Our [Methodology & Citations](/methodology) page lists our sources and explains how our text is checked."],
    },
    {
      heading: "Talk to an Eye Doctor",
      paragraphs: [`For advice about your own eyes, [book an appointment](${booking.href}) or contact the clinic.`],
      contact: true,
    },
  ],
};
