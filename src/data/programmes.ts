/**
 * Programmes shown on the home page, grouped into the three stages of a child's journey.
 * Add, remove or reorder entries here.
 *
 * stage:  "sprout" (pre-primary) | "grow" (classes 1–5) | "rise" (classes 6–9)
 * colour: one of "sun" | "coral" | "sky" | "mint" | "berry"
 * voice:  a short line in a child's words, shown in a speech bubble
 */

export type Stage = "sprout" | "grow" | "rise";

export type Programme = {
  title: string;
  icon: string;
  classes: string;
  modules?: string;
  stage: Stage;
  colour: "sun" | "coral" | "sky" | "mint" | "berry";
  summary: string;
  points: string[];
  voice: string;
};

export const stages: { id: Stage; icon: string; name: string; classes: string; text: string }[] = [
  { id: "sprout", icon: "🌱", name: "Little sprouts", classes: "Pre-primary", text: "Play, wonder and first steps" },
  { id: "grow", icon: "🌿", name: "Growing strong", classes: "Classes 1 to 5", text: "Sharp minds and steady hands" },
  { id: "rise", icon: "🌳", name: "Reaching high", classes: "Classes 6 to 9", text: "Confidence for bigger dreams" },
];

export const programmes: Programme[] = [
  {
    title: "Pre-primary & Child Development",
    icon: "🧸",
    classes: "Pre-primary",
    stage: "sprout",
    colour: "mint",
    summary: "Activity books that gently build early numbers, letters, colours, shapes and fine motor skills, for all-round growth.",
    points: ["Learning through play and stories", "Builds focus and fine motor skills", "Academic and non-academic growth"],
    voice: "I learn by playing, singing and making things!",
  },
  {
    title: "RK Abacus",
    icon: "🧮",
    classes: "Classes 1 to 5",
    modules: "10 modules",
    stage: "grow",
    colour: "coral",
    summary: "Children learn the abacus for addition, subtraction, multiplication and division, then grow into fast mental maths.",
    points: ["Toddler’s and Master’s levels", "Curriculum by IIVA-trained experts", "Builds creativity and analytical skills"],
    voice: "I can add big numbers in my head now!",
  },
  {
    title: "Handwriting",
    icon: "✏️",
    classes: "Classes 1 to 5",
    stage: "grow",
    colour: "berry",
    summary: "Step-by-step practice books that help children write neatly, clearly and with confidence.",
    points: ["Graded letter and word practice", "Neat, joined-up writing", "Good writing habits from the start"],
    voice: "My notebook looks so neat, I love showing it!",
  },
  {
    title: "RK Vedic Maths",
    icon: "📐",
    classes: "Classes 6 to 9",
    modules: "8 modules",
    stage: "rise",
    colour: "sun",
    summary: "One problem, many ways to solve it. Vedic Maths adds a new dimension to the maths class.",
    points: ["Faster calculations", "More confidence, no maths phobia", "Sharper competitive exam techniques"],
    voice: "Maths isn’t scary any more. It’s my favourite!",
  },
  {
    title: "IIT foundation",
    icon: "🚀",
    classes: "Classes 6 to 9",
    stage: "rise",
    colour: "sky",
    summary: "Strong concepts in maths and science, built early, so students walk into competitive exams ready and unafraid.",
    points: ["Concept-first learning", "Logical and analytical thinking", "Early preparation for IIT-JEE and more"],
    voice: "I’m building the base for my big dreams.",
  },
];
