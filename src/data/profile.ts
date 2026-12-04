import type { ExperienceItem, SkillMetric } from "@/types/portfolio";

export const DESIGNER_PROFILE = {
  name: "Pulak Soren",
  monogram: "PS",
  headlineRole: "Rotogravure Graphic Designer & Packaging Specialist",
  posterRole: "Visual Communication & Packaging Designer",
  experienceYears: "10+ Years",
  location: "Dhaka, Bangladesh",
  availability: "Open to full-time, remote & client packaging/branding projects",
  email: "pulak.soren.design@gmail.com",
  linkedin: "https://www.linkedin.com/in/pulak-soren",
  behance: "https://www.behance.net/pulaksoren",
  bio: "Over a decade turning complex brand stories into cylinder-ready rotogravure packaging, precision die-cut labels, and tactile visual identities. Bridging aesthetic shelf impact with strict pre-press, trapping, substrate, and multi-SKU production discipline.",
  education: {
    institution: "BRAC University",
    degree: "B.Sc. / Visual & Communication Studies",
    location: "Dhaka, Bangladesh",
    note: "Foundation in visual hierarchy, systematic problem solving, and cross-media communication.",
  },
  signaturePalette: [
    { name: "Chartreuse Lime", hex: "#CDDF54" },
    { name: "Sage Lime", hex: "#B1D46D" },
    { name: "Pistachio Mint", hex: "#94C97F" },
    { name: "Seafoam Ink", hex: "#78BB97" },
    { name: "Teal Aqua", hex: "#5AA1AD" },
    { name: "Cerulean", hex: "#3395C1" },
    { name: "Cobalt Core", hex: "#377BBF" },
  ],
};

export const SKILLS: SkillMetric[] = [
  {
    name: "Adobe Illustrator",
    category: "software",
    level: 98,
    note: "Vector illustration, die-lines, trapping & Pantone spot separations",
  },
  {
    name: "Adobe Photoshop",
    category: "software",
    level: 95,
    note: "Pack-shot retouching, foil/matte mockups & high-res tonal separation",
  },
  {
    name: "Adobe InDesign",
    category: "software",
    level: 90,
    note: "Multi-page brand manuals, product catalogs & grid-driven layouts",
  },
  {
    name: "Rotogravure & Pre-Press",
    category: "craft",
    level: 96,
    note: "Cylinder repeat math, white-ink underbase, bleed & laminate tolerances",
  },
  {
    name: "Flexible Packaging & Labels",
    category: "craft",
    level: 95,
    note: "Stand-up pouches, BOPP/PET laminates, pillow packs & multi-SKU lineups",
  },
  {
    name: "Logo & Visual Identity",
    category: "craft",
    level: 92,
    note: "Scalable marks engineered to stay crisp on foil, paper & screen",
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    role: "Senior Rotogravure & Packaging Designer",
    company: "Flexible Packaging & FMCG Print Studio",
    period: "2019 — Present",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Led artwork adaptation & original packaging design for 120+ multi-SKU FMCG pouches, spice wrappers, and snack laminates.",
      "Managed 6-to-9 color rotogravure separations including opaque white backing, matte/gloss spot varnish, and metallic foil knockouts.",
      "Standardized pre-press QC checklists reducing cylinder remake errors and press-side color drift.",
    ],
  },
  {
    role: "Graphic & Packaging Designer",
    company: "Brand & Print Communication Agency",
    period: "2016 — 2019",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Designed folding cartons, beverage bottle labels, and retail POS displays for food, pharma, and personal-care clients.",
      "Created cohesive logo marks and brand guidelines built around real-world print substrates.",
    ],
  },
  {
    role: "Junior Visual & Pre-Press Designer",
    company: "Commercial Offset & Print House",
    period: "2014 — 2016",
    location: "Bangladesh",
    highlights: [
      "Prepared press-ready offset and gravure mechanicals, barcoding, nutrition tables, and regulatory compliance layouts.",
    ],
  },
];

