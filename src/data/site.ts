/**
 * Site-wide content. Edit the text here and the website updates everywhere.
 */

export const site = {
  name: "Rising Knowledge",
  fullName: "Rising Knowledge Edutech Solutions",
  tagline: "Empowering child’s mind",
  description:
    "RK Abacus, RK Vedic Maths, Expressive English Language Lab, handwriting and calligraphy programmes for schools in Andhra Pradesh, Telangana and Karnataka. ISO 9001:2015 certified.",
  quote: "All power is within you; you can do anything.",
  regions: ["Andhra Pradesh", "Telangana", "Karnataka"],
  email: "rkedutechsolutions@gmail.com",
  mainPhone: "+91 94937 73312",
  /** WhatsApp number that receives orders from the checkout page (digits only, with country code). */
  whatsapp: "919493773312",

  /**
   * Enquiry form delivery.
   * Leave "" to open the visitor's email app with the details filled in.
   * To receive enquiries directly, paste a form endpoint here
   * (for example from formspree.io or web3forms.com).
   */
  formEndpoint: "",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Products", href: "/products" },
  { label: "Olympiads", href: "/#olympiads" },
  { label: "Gallery", href: "/#gallery" },
];

export const trustBadges = [
  "ISO 9001:2015 certified",
  "IIVA-trained experts",
  "Ages 6 to 14",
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
  { value: "6–14", label: "Age group" },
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
    title: "Registered office",
    address: "Nandyal Road, Kurnool – 3, Andhra Pradesh",
    phones: ["+91 91604 64002", "+91 94937 73312"],
  },
  {
    title: "Corporate office",
    address: "Gandhinagar, Vijayawada – 3, Andhra Pradesh",
    phones: ["+91 91541 40045", "+91 94937 73312"],
  },
  {
    title: "Branch office",
    address: "Kadapa, Andhra Pradesh",
    phones: ["+91 95818 71210"],
  },
];

/** Turns "+91 94937 73312" into "tel:+919493773312". */
export const tel = (phone: string) => "tel:" + phone.replace(/[^\d+]/g, "");
