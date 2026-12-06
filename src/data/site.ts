/**
 * Site-wide content. Edit the text here and the website updates everywhere.
 */

export const site = {
  name: "Rising Knowledge",
  fullName: "Rising Knowledge Edutech Solutions",
  tagline: "Empowering child’s mind",
  description:
    "RK Abacus, RK Vedic Maths, Handwriting, Pre-primary and IIT foundation programmes for schools in Andhra Pradesh, Telangana and Karnataka. ISO 9001:2015 certified.",
  quote: "All power is within you; you can do anything.",
  regions: ["Andhra Pradesh", "Telangana", "Karnataka"],
  email: "rkedutechsolutions@gmail.com",
  mainPhone: "+91 94937 73312",
  /** WhatsApp number (digits only, with country code). */
  whatsapp: "919493773312",
  /**
   * Telegram enquiry bot username, without "@" (see telegram-bot/README.md).
   * Leave "" until the bot is created; the "Chat on Telegram" buttons appear once it's filled in.
   */
  telegramBot: "",

  /**
   * ✉️ WHERE ENQUIRIES ARE SENT
   * Every form on the site (enquiry, quick enquiry, orders, testimonials) is emailed to this address.
   * To change it, edit only this line.
   *
   * Delivery uses the free FormSubmit service (formsubmit.co). The very first time a form is sent
   * to a new address, FormSubmit emails that address an "Activate Form" link: click it once.
   */
  enquiryEmail: "rkedutechsolutions@gmail.com",

  /** Advanced: a different form service URL (Formspree, Web3Forms…). Leave "" to use enquiryEmail above. */
  formEndpoint: "",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Olympiads", href: "/#olympiads" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/#gallery" },
];

export const trustBadges = [
  "IIVA-trained experts",
  "Classes 1 to 9",
  "AP · Telangana · Karnataka",
];

export const about = {
  motto: ["How to concentrate?", "How to focus?", "How to listen?"],
  paragraphs: [
    "RK Education Services is a product of Rising Knowledge Edutech Solutions. We give children the right guidance and tools to unlock the hidden power of their brain.",
    "Our curriculum guides children in mathematics and supports them in other academic and non-academic areas too.",
  ],
  vision: "To turn a child into a good citizen with a bright career.",
};

export const stats = [
  { value: "10", label: "Abacus modules" },
  { value: "8", label: "Vedic Maths modules" },
  { value: "3", label: "States served" },
  { value: "1–9", label: "Classes" },
];

export const brain = {
  left: ["Linear thinking", "Logic oriented", "Finds differences", "Asks “how”"],
  right: ["Creative thinking", "Imagination oriented", "Finds similarities", "Asks “why”"],
};

export const forSchools = {
  receive: [
    "2 activity-based textbooks",
    "One Master Abacus and Student Abacus",
    "4 RAT and 2 MAT question papers in the textbooks",
    "2 mid-term and 2 final question papers",
    "Olympiad papers",
    "Certificates and medals",
  ],
  support: [
    "Training sessions for your maths teachers",
    "Regular support reviews",
    "Frequent student progress reports",
    "Close monitoring so the programme runs well",
    "District and zonal level competitions",
  ],
};

export const olympiad = {
  levels: ["School", "District", "Zonal"],
  prizes: [
    { icon: "🏅", label: "Medals" },
    { icon: "🏆", label: "Mementos" },
    { icon: "📜", label: "Certificates" },
  ],
};

export const offices = [
  {
    title: "Corporate office",
    address: "Gandhinagar, Vijayawada – 3, Andhra Pradesh",
    phones: ["+91 94937 73312"],
  },
];

/** Student-count choices in the enquiry form. */
export const studentCounts = ["0–100", "100–300", "300–500", "500 and above"];

/** Turns "+91 94937 73312" into "tel:+919493773312". */
export const tel = (phone: string) => "tel:" + phone.replace(/[^\d+]/g, "");
