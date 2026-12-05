/**
 * Products (books) shown in the shop.
 *
 * To add a product: copy one block, give it a unique `slug` (used in the web address),
 * and either import a local image (put it in src/assets/products/) or paste an image URL.
 *
 * price: leave out (or undefined) to show "Price on request".
 *        Add a number in rupees (e.g. price: 250) to show a price and totals at checkout.
 */
import type { ImageMetadata } from "astro";
import toddlers from "../assets/books/toddlers-cover.jpg";
import masters from "../assets/books/masters-cover.jpg";
import vedicBadge from "../assets/books/vedic-maths-badge.png";

export type ProductImage = ImageMetadata | string;

export type Product = {
  slug: string;
  name: string;
  category: string;
  images: ProductImage[];
  summary: string;
  description: string;
  highlights: string[];
  price?: number;
  /** "contain" shows the whole image (good for logos/badges); default "cover" fills the card. */
  imageFit?: "cover" | "contain";
};

export const categories = [
  "School Based Abacus Program Books",
  "School Based Vedic Program Books",
  "Calligraphy Books",
  "Hand Writing Books",
  "Easy Math Skills Books",
  "Child Development Books",
] as const;

const OLD_SITE = "https://trademojo.co/public/storage/user/";

export const products: Product[] = [
  {
    slug: "school-based-abacus-program-books",
    name: "School Based Abacus Program Books",
    category: "School Based Abacus Program Books",
    images: [toddlers, masters, OLD_SITE + "202311010535481698816948BUMKVN8VvJ1.jpg"],
    summary: "RK Abacus practice books for classes 1 to 5, from Toddler’s to Master’s level.",
    description:
      "The RK Abacus programme starts by teaching children how to use the abacus to solve basic arithmetic: addition, subtraction, multiplication and division. The curriculum is designed by experts trained by IIVA (Indian Institute of Vedic and Abacus) and helps children grow their creativity and analytical skills.",
    highlights: ["10 modules", "Toddler’s and Master’s levels", "Activity-based practice books", "RAT and MAT question papers included"],
  },
  {
    slug: "school-based-vedic-program-books",
    name: "School Based Vedic Program Books",
    category: "School Based Vedic Program Books",
    images: [vedicBadge, OLD_SITE + "202311010539511698817191BGblAtP6IX1.jpg"],
    imageFit: "contain",
    summary: "RK Vedic Maths books for classes 6 to 9 that make calculations faster and remove maths phobia.",
    description:
      "Vedic Maths adds a new dimension to the maths class: one problem can be solved in many different ways. Students calculate faster, gain confidence and sharpen their competitive exam techniques.",
    highlights: ["8 modules", "Improves speed and confidence", "Removes maths phobia", "Improves observation and imagination"],
  },
  {
    slug: "calligraphy-books",
    name: "Calligraphy Books",
    category: "Calligraphy Books",
    images: [OLD_SITE + "2023110105442716988174674DlQ70b8BD1.jpg"],
    summary: "RK Calligraphy books for beautiful, artistic lettering.",
    description: "Step-by-step calligraphy practice that helps children develop beautiful, confident lettering and patience.",
    highlights: ["Guided letter practice", "Builds fine motor skills", "Suitable for school programmes"],
  },
  {
    slug: "hand-writing-books",
    name: "Hand Writing Books",
    category: "Hand Writing Books",
    images: [OLD_SITE + "202311010549331698817773SpqJTPUyJB1.jpg"],
    summary: "Practice books for classes 1 to 5 for neat, clear and confident handwriting.",
    description: "Structured handwriting practice that helps children write neatly and clearly, building good habits early.",
    highlights: ["Neat, joined-up writing practice", "Graded exercises", "Suitable for school programmes"],
  },
  {
    slug: "easy-math-skills-books",
    name: "Easy Math Skills Books",
    category: "Easy Math Skills Books",
    images: [OLD_SITE + "202311010556031698818163MVaYnPJYTh1.jpg"],
    summary: "Activity books that build number sense in a simple, fun way.",
    description: "Easy Math Skills books use simple activities to build number sense and confidence with everyday maths.",
    highlights: ["Fun, activity-based learning", "Builds number sense", "Suitable for school programmes"],
  },
  {
    slug: "child-development-books",
    name: "Child Development Books",
    category: "Child Development Books",
    images: [OLD_SITE + "202310270522581698384178jF5q6tuUZX1.jpg"],
    summary: "Books that support all-round growth in the early years.",
    description: "Activity books for young learners that support all-round development, both academic and non-academic.",
    highlights: ["For pre-primary learners", "Activity-based", "Supports all-round growth"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const formatPrice = (p?: number) => (p == null ? "Price on request" : `₹${p.toLocaleString("en-IN")}`);
