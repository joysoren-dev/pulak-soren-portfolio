export type ProjectCategory =
  | "Rotogravure Packaging"
  | "FMCG Pouches & Labels"
  | "Brand Identity & Logos"
  | "Print Collateral";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Rotogravure Packaging",
  "FMCG Pouches & Labels",
  "Brand Identity & Logos",
  "Print Collateral",
];

export type DisplayMode = "case-study" | "visual-item";

export interface PrintSpecs {
  process: string;
  substrate: string;
  colors: string[];
  cylinderRepeat?: string;
  finish?: string;
  skuCount?: number;
}

export interface GalleryFrame {
  id: string;
  title: string;
  caption: string;
  src: string;
  kind: "mockup" | "artwork" | "dieline" | "detail";
}

export interface PortfolioProjectDTO {
  _id?: string;
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  displayMode: DisplayMode;
  featured: boolean;
  order: number;
  client: string;
  year: string;
  role: string;
  tags: string[];
  summary: string;
  conceptNote?: string;
  challenge?: string;
  solution?: string;
  deliverables: string[];
  printSpecs?: PrintSpecs;
  mockupImage: string;
  artworkImage: string;
  /** Canonical project video URL. `mockupVideoUrl` remains for legacy records. */
  videoUrl?: string;
  mockupVideoUrl?: string;
  gallery?: GalleryFrame[];
  accentColor?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "software" | "craft";
  level: number;
  note: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  accent: "amber" | "cyan" | "coral";
}

export interface SocialLinks {
  linkedin: string;
  behance: string;
  facebook: string;
  instagram: string;
}

export interface ProfileDTO {
  _id?: string;
  name: string;
  title: string;
  tagline: string;
  experienceYears: number;
  location: string;
  availability: string;
  bio: string;
  portraitUrl?: string;
  whatsapp: string;
  email: string;
  cvUrl: string;
  educationInstitution: string;
  educationDegree: string;
  socials: SocialLinks;
  skills: SkillItem[];
  services: ServiceItem[];
}
