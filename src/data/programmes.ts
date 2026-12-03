/**
 * Programmes shown on the home page. Add, remove or reorder entries here.
 *
 * colour: one of "sun" | "coral" | "sky" | "mint" | "berry"
 * wide:   true makes the card span two columns on large screens
 */

export type Programme = {
  title: string;
  icon: string;
  tag: string;
  colour: "sun" | "coral" | "sky" | "mint" | "berry";
  summary: string;
  points?: string[];
  pills?: { letter: string; label: string }[];
  kits?: { title: string; text: string }[];
  wide?: boolean;
};

export const programmes: Programme[] = [
  {
    title: "RK Abacus",
    icon: "🧮",
    tag: "Ages 6–14 · 10 modules",
    colour: "coral",
    summary:
      "Children learn the abacus for addition, subtraction, multiplication and division, then grow into fast mental maths.",
    points: ["Toddler’s and Master’s levels", "Curriculum by IIVA-trained experts", "Builds creativity and analytical skills"],
  },
  {
    title: "RK Vedic Maths",
    icon: "📐",
    tag: "8 modules",
    colour: "sun",
    summary: "One problem, many ways to solve it. Vedic Maths adds a new dimension to the maths class.",
    points: ["Faster calculations", "More confidence, no maths phobia", "Sharper competitive exam techniques"],
  },
  {
    title: "Calligraphy & Handwriting",
    icon: "✒️",
    tag: "Writing skills",
    colour: "berry",
    summary: "Step-by-step practice books that help children write neatly, beautifully and with confidence.",
    points: ["Handwriting books", "Calligraphy books"],
  },
  {
    title: "Expressive English Language Lab",
    icon: "🗣️",
    tag: "School Associate Programme",
    colour: "sky",
    wide: true,
    summary:
      "Confident spoken English through activity-based learning: basics, grammar, accent, articles, punctuation, vocabulary and fun activities. Easy to adopt, with no extra workload for teachers.",
    pills: [
      { letter: "L", label: "Listening" },
      { letter: "S", label: "Speaking" },
      { letter: "R", label: "Reading" },
      { letter: "W", label: "Writing" },
    ],
    kits: [
      { title: "Student kit", text: "Audio-visual workbook, practice book, online access, certificates, medals and mementos." },
      { title: "School kit", text: "Teacher workbooks, login access, faculty training, authorisation certificate, banner and timetable." },
    ],
  },
  {
    title: "More books",
    icon: "📚",
    tag: "Every stage",
    colour: "mint",
    summary: "Activity books from the youngest learners to middle school.",
    points: ["Pre-primary & Child Development", "Easy Math Skills", "IIT foundation (classes 6–9)"],
  },
];
