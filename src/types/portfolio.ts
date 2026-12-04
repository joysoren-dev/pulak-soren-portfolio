export type DisplayMode = "visual-item" | "case-study";

export interface CategoryConfig {
  id: string;
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  defaultDisplayMode: DisplayMode | "mixed";
}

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

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  displayMode: DisplayMode;
  featured?: boolean;
  aspect?: "square" | "portrait" | "landscape" | "wide";
  client: string;
  year: string;
  role: string;
  tags: string[];
  summary: string;
  conceptNote?: string;
  challenge?: string;
  solution?: string;
  deliverables?: string[];
  printSpecs?: PrintSpecs;
  mockupImage: string;
  artworkImage: string;
  gallery?: GalleryFrame[];
  accentColor?: string;
}

export interface SkillMetric {
  name: string;
  category: "software" | "craft";
  level: number; // 0-100
  note: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

