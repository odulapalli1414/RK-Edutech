/**
 * Testimonials shown on the home page and on /testimonials.
 *
 * ⚠️ The entries marked `sample: true` are placeholders written to show the layout.
 * Replace them with real words from your schools (with their permission) and delete `sample: true`.
 * New testimonials sent through the website form arrive by email; paste the good ones in here.
 *
 * featured: true shows the testimonial on the home page too (up to 3 are shown there).
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  place: string;
  programme?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  avatar?: string;
  featured?: boolean;
  sample?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Within one term our Class 3 children were adding numbers in their heads faster than on paper. The RK team trained our teachers patiently and stayed with us all year.",
    name: "Principal",
    role: "CBSE school",
    place: "Vijayawada",
    programme: "RK Abacus",
    rating: 5,
    avatar: "🏫",
    featured: true,
    sample: true,
  },
  {
    quote:
      "Students who were afraid of maths now volunteer to solve problems on the board. Vedic Maths gave them shortcuts, and more importantly, confidence.",
    name: "Maths teacher",
    role: "Classes 6 to 9",
    place: "Guntur",
    programme: "RK Vedic Maths",
    rating: 5,
    avatar: "📐",
    featured: true,
    sample: true,
  },
  {
    quote:
      "My daughter used to cry over homework. Now she practises the abacus on her own and proudly shows us her speed every evening. Thank you, RK!",
    name: "Parent",
    role: "Class 3 student",
    place: "Hyderabad",
    programme: "RK Abacus",
    rating: 5,
    avatar: "👪",
    featured: true,
    sample: true,
  },
  {
    quote:
      "The Olympiad was a celebration for the whole school. Every child received a certificate, and the toppers came home with medals and huge smiles.",
    name: "Correspondent",
    role: "Private school",
    place: "Bengaluru",
    programme: "RK Olympiads",
    rating: 5,
    avatar: "🏆",
    sample: true,
  },
  {
    quote:
      "The handwriting books are simple and well graded. Parents noticed the difference in their children’s notebooks within a few months.",
    name: "Class teacher",
    role: "Primary section",
    place: "Nellore",
    programme: "Handwriting",
    rating: 4,
    avatar: "✏️",
    sample: true,
  },
];
