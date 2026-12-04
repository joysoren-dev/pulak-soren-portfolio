import type { CategoryConfig } from "@/types/portfolio";

export const WORK_CATEGORIES: CategoryConfig[] = [
  {
    id: "all",
    slug: "all",
    label: "All Work",
    shortLabel: "All",
    description:
      "Complete archive spanning rotogravure flexible packaging systems, labels, brand identities, and print collateral.",
    defaultDisplayMode: "mixed",
  },
  {
    id: "rotogravure-flexible-packaging",
    slug: "rotogravure-flexible-packaging",
    label: "Rotogravure & Flexible Packaging",
    shortLabel: "Rotogravure & Pouches",
    description:
      "Multi-SKU flexible pouches, laminated wrappers, and cylinder-ready print separation systems.",
    defaultDisplayMode: "case-study",
  },
  {
    id: "labels-box-packaging",
    slug: "labels-box-packaging",
    label: "Labels & Box Packaging",
    shortLabel: "Labels & Boxes",
    description:
      "Die-cut folding cartons, beverage & condiment labels, and retail shelf-ready packaging.",
    defaultDisplayMode: "mixed",
  },
  {
    id: "logo-brand-identity",
    slug: "logo-brand-identity",
    label: "Logo & Brand Identity",
    shortLabel: "Logos & Identity",
    description:
      "Distinctive wordmarks, monograms, and visual identity systems crafted for print and digital durability.",
    defaultDisplayMode: "visual-item",
  },
  {
    id: "print-promotional-design",
    slug: "print-promotional-design",
    label: "Print & Promotional Design",
    shortLabel: "Print & Promo",
    description:
      "Editorial catalogs, trade-show displays, POS standees, and corporate print systems.",
    defaultDisplayMode: "mixed",
  },
];

export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  return WORK_CATEGORIES.find((category) => category.slug === slug);
}

