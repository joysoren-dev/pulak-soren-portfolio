import type { PortfolioProjectDTO, ProfileDTO } from "@/types/portfolio";
import { dbConnect } from "@/lib/db/connect";
import { ProfileModel } from "@/lib/db/models/Profile";
import { ProjectModel } from "@/lib/db/models/Project";

export const DEFAULT_PROFILE_SEED: ProfileDTO = {
  name: "Pulak Soren",
  title: "Senior Rotogravure, Packaging, Print, Logo & Label Designer",
  tagline:
    "10+ Years Turning Brand Vision into Cylinder-Ready Packaging, Precision Labels & Timeless Print Systems.",
  experienceYears: 10,
  location: "Dhaka, Bangladesh",
  availability:
    "Open to full-time senior design roles, remote global teams & FMCG packaging projects",
  bio: "Senior Rotogravure Graphic Designer, Print & Packaging Specialist, and Brand Identity Designer with 10+ years of hands-on production experience across Bangladesh and international export markets. Specialized in 6-to-9 color rotogravure separations, multi-SKU stand-up pouches, BOPP/PET laminates, die-cut labels, and print-first visual identities built to pass cylinder proofing on the first run.",
  portraitUrl: "/images/pulak-soren.svg",
  whatsapp: "+8801700000000",
  email: "pulak.soren.design@gmail.com",
  cvUrl: "/cv",
  educationInstitution: "BRAC University",
  educationDegree: "Visual Communication & Design Studies",
  socials: {
    linkedin: "https://www.linkedin.com/in/pulak-soren",
    behance: "https://www.behance.net/pulaksoren",
    facebook: "https://www.facebook.com/pulaksoren.design",
    instagram: "https://www.instagram.com/pulaksoren.design",
  },
  skills: [
    {
      id: "sk-1",
      name: "Adobe Illustrator",
      category: "software",
      level: 98,
      note: "Precision vector mechanicals, die-lines, trapping & Pantone spot separations",
    },
    {
      id: "sk-2",
      name: "Adobe Photoshop",
      category: "software",
      level: 96,
      note: "High-resolution pack retouching, foil/matte 3D mockups & gravure tonal curves",
    },
    {
      id: "sk-3",
      name: "CorelDRAW",
      category: "software",
      level: 94,
      note: "Industrial converter compatibility, barcode scaling & fast CAD keyline edits",
    },
    {
      id: "sk-4",
      name: "Adobe InDesign",
      category: "software",
      level: 91,
      note: "Multi-page product catalogs, brand guidelines & export compliance sheets",
    },
    {
      id: "sk-5",
      name: "Rotogravure Pre-press & Color Separation",
      category: "craft",
      level: 98,
      note: "Opaque white choke masks, cylinder repeat math, photo-eye & seal clearances",
    },
    {
      id: "sk-6",
      name: "Packaging & Label Design",
      category: "craft",
      level: 96,
      note: "Stand-up pouches, pillow packs, shrink sleeves, folding cartons & multi-SKU systems",
    },
  ],
  services: [
    {
      id: "srv-1",
      title: "Rotogravure Packaging Design",
      subtitle: "6–9 Color Cylinder-Ready Systems",
      description:
        "Complete concept-to-cylinder flexible packaging for spices, snacks, tea, and agro products engineered with modular cylinder sharing to cut engraving costs.",
      deliverables: [
        "Reverse-print PET/MET-PET/LDPE layouts",
        "Opaque white underbase & trapping masks",
        "Registered matte/gloss varnish plates",
      ],
      accent: "amber",
    },
    {
      id: "srv-2",
      title: "FMCG Pouches & Labels",
      subtitle: "High-Impact Shelf & Sleeve Architecture",
      description:
        "Multi-SKU stand-up pouches, VFFS pillow packs, 360° shrink sleeves, and oil-resistant PP bottle labels built for retail dominance.",
      deliverables: [
        "1:1 structural CAD dielines",
        "Pre-distorted shrink sleeve grids",
        "Multi-flavor color & barcode systems",
      ],
      accent: "cyan",
    },
    {
      id: "srv-3",
      title: "Brand Identity & Logos",
      subtitle: "Print-Durable Marks & Guidelines",
      description:
        "Distinctive wordmarks, monograms, and visual identity systems calibrated to remain razor-sharp on metallic foil, kraft paper, and digital screens.",
      deliverables: [
        "Primary & secondary vector marks",
        "Ink-trap & foil-stamp safe geometry",
        "Color ramp & typography manuals",
      ],
      accent: "coral",
    },
    {
      id: "srv-4",
      title: "Print & Pre-press Collateral",
      subtitle: "Catalogs, Cartons & Trade Displays",
      description:
        "Swiss-grid InDesign catalogs, exhibition booth graphics, folding cartons, and rigorous press-check preflight documentation.",
      deliverables: [
        "Press-ready PDF/X-4 packages",
        "Trade expo booths & POS standees",
        "Print QC & unwind specification sheets",
      ],
      accent: "cyan",
    },
  ],
};

export const DEFAULT_PROJECTS_SEED: PortfolioProjectDTO[] = [
  {
    id: "prj-roto-01",
    slug: "aroma-gold-spices-rotogravure-series",
    title: "Aroma Gold Heritage Spices",
    subtitle: "14-SKU Stand-Up Pouch & Laminate Rotogravure System",
    category: "Rotogravure Packaging",
    displayMode: "case-study",
    featured: true,
    order: 1,
    client: "Aroma Harvest Foods Ltd.",
    year: "2025",
    role: "Lead Rotogravure & Packaging Designer",
    tags: ["8-Color Rotogravure", "MET-PET Laminate", "Stand-Up Pouch", "14 SKUs"],
    summary:
      "A flagship stand-up zipper pouch system across 14 spice variants engineered for 8-color rotogravure printing with registered matte lacquer and exposed metallic gold windows.",
    challenge:
      "Replace fragmented legacy wrappers across 50g, 100g, and 250g pouches while keeping cylinder engraving spend under budget for 14 SKUs.",
    solution:
      "Architected a modular 3-layer separation sharing common key-black, white-underbase, and metallic gold cylinders while swapping only 2 variant cylinders per spice flavor—cutting tooling cost by 32%.",
    deliverables: [
      "14-SKU print-ready Illustrator mechanicals",
      "8-color separation & 0.25mm white-ink choke masks",
      "Matte/Gloss tactile registration layer",
      "3D shelf lineup mockups",
    ],
    printSpecs: {
      process: "8-Color Rotogravure (Reverse Printed)",
      substrate: "PET 12µm / MET-PET 12µm / Food-Grade LDPE 60µm",
      colors: ["CMYK", "Opaque White", "Pantone 871 U Metallic", "Spot Matte Lacquer"],
      cylinderRepeat: "420mm × 280mm (2-up)",
      finish: "Registered Matte Over-Varnish + Tear Notch",
      skuCount: 14,
    },
    mockupImage: "/artworks/aroma-gold-mockup.svg",
    artworkImage: "/artworks/aroma-gold-artwork.svg",
    gallery: [
      {
        id: "ag-1",
        title: "Stand-Up Pouch Hero Lineup",
        caption: "Front-facing retail shelf lineup with unified crown crest and spice coding.",
        src: "/artworks/aroma-gold-mockup.svg",
        kind: "mockup",
      },
      {
        id: "ag-2",
        title: "Cylinder Separation & Keyline",
        caption: "Flat web repeat with photo-eye mark, zipper exclusion, and white-ink trapping.",
        src: "/artworks/aroma-gold-artwork.svg",
        kind: "dieline",
      },
      {
        id: "ag-3",
        title: "Matte Lacquer Knockout Plate",
        caption: "Spot matte knockout map exposing MET-PET brilliance on the emblem.",
        src: "/artworks/aroma-gold-detail.svg",
        kind: "detail",
      },
    ],
    accentColor: "#F59E0B",
  },
  {
    id: "prj-roto-02",
    slug: "crunchwave-extruded-snacks-wrapper",
    title: "CrunchWave Snack Wrappers",
    subtitle: "High-Speed BOPP Center-Seal Pillow Pack Series",
    category: "Rotogravure Packaging",
    displayMode: "case-study",
    featured: true,
    order: 2,
    client: "Bengal Crunch Industries",
    year: "2024",
    role: "Senior Packaging & Pre-Press Specialist",
    tags: ["Pearlized BOPP", "7-Color Gravure", "Pillow Pack", "6 Flavors"],
    summary:
      "Vibrant pillow-pack snack wrappers engineered for high-speed VFFS machines with dot-gain compensated halftone snack photography and bold flavor coding.",
    challenge:
      "High-speed sealing jaws distorted earlier typography and dark tones turned muddy on pearlized BOPP film.",
    solution:
      "Enforced strict 14mm heat-seal safe zones, tuned CMYK gravure tonal curves, and introduced a high-contrast diagonal sash system across 6 flavor SKUs.",
    deliverables: [
      "6-flavor VFFS roll-stock layouts",
      "Dot-gain compensated CMYK retouching",
      "Photo-eye & barcode quiet-zone spec sheet",
    ],
    printSpecs: {
      process: "7-Color Rotogravure",
      substrate: "Transparent BOPP 20µm / Pearlized BOPP 25µm",
      colors: ["CMYK", "Opaque White", "Pantone 375 C", "Pantone 2995 C"],
      cylinderRepeat: "340mm × 220mm (3-up)",
      finish: "High-Gloss Co-Extruded Seal",
      skuCount: 6,
    },
    mockupImage: "/artworks/crunchwave-mockup.svg",
    artworkImage: "/artworks/crunchwave-artwork.svg",
    gallery: [
      {
        id: "cw-1",
        title: "Pillow Pack 3D Lineup",
        caption: "Center-seal snack wrappers with diagonal flavor sash.",
        src: "/artworks/crunchwave-mockup.svg",
        kind: "mockup",
      },
      {
        id: "cw-2",
        title: "VFFS Roll-Stock Mechanical",
        caption: "Unwind direction, crimp-jaw clearance, and photo-cell mark.",
        src: "/artworks/crunchwave-artwork.svg",
        kind: "artwork",
      },
    ],
    accentColor: "#06B6D4",
  },
  {
    id: "prj-roto-03",
    slug: "sylhet-mist-tea-foil-laminate",
    title: "Sylhet Mist Estate Tea",
    subtitle: "Tri-Layer Alu-Foil Barrier Pouch & Inner Carton",
    category: "Rotogravure Packaging",
    displayMode: "case-study",
    featured: true,
    order: 3,
    client: "Sylhet Valley Tea Co.",
    year: "2024",
    role: "Packaging & Brand Designer",
    tags: ["Alu-Foil Barrier", "9-Color Gravure", "Export Ready"],
    summary:
      "Export-grade aluminum barrier pouches paired with embossed folding cartons for single-origin Bangladeshi black and green teas.",
    challenge:
      "International buyers needed multilingual nutrition/origin compliance alongside moisture-tight foil lamination without sacrificing heritage warmth.",
    solution:
      "Paired a botanical contour engraving motif over brushed aluminum knockouts with soft-touch matte varnish and clean varietal color bands.",
    deliverables: [
      "200g & 500g barrier pouch mechanicals",
      "Matching retail folding carton dielines",
      "Export barcode & origin stamp system",
    ],
    printSpecs: {
      process: "9-Color Rotogravure + Registered Matte",
      substrate: "PET 12µm / Alu-Foil 9µm / LDPE 75µm",
      colors: ["CMYK", "Double White", "Pantone 7739 C", "Pantone 877 Silver", "Matte Varnish"],
      cylinderRepeat: "460mm × 310mm",
      finish: "Soft-Touch Matte + Brushed Foil Knockout",
      skuCount: 4,
    },
    mockupImage: "/artworks/sylhet-mist-mockup.svg",
    artworkImage: "/artworks/sylhet-mist-artwork.svg",
    gallery: [
      {
        id: "sm-1",
        title: "Estate Tea Barrier Pouch",
        caption: "Matte charcoal body with exposed brushed foil botanical emblem.",
        src: "/artworks/sylhet-mist-mockup.svg",
        kind: "mockup",
      },
      {
        id: "sm-2",
        title: "Foil Knockout Mechanical",
        caption: "Double-white underbase separation leaving botanical leaves metallic.",
        src: "/artworks/sylhet-mist-artwork.svg",
        kind: "dieline",
      },
    ],
    accentColor: "#F59E0B",
  },
  {
    id: "prj-fmcg-01",
    slug: "noor-botanical-hair-oil-carton",
    title: "Noor Botanical Elixir Box & Label",
    subtitle: "Die-Cut Folding Carton & Oil-Resistant PP Bottle Label",
    category: "FMCG Pouches & Labels",
    displayMode: "case-study",
    featured: true,
    order: 4,
    client: "Noor Naturals",
    year: "2025",
    role: "Packaging & Structural Designer",
    tags: ["Folding Carton", "Die-Cut Window", "PP Label", "Spot UV"],
    summary:
      "Tactile 350gsm SBS folding carton with an arch die-cut reveal window paired with an oil-resistant white PP bottle wrap label.",
    challenge:
      "Oil seepage stained legacy paperboard labels on retail shelves within weeks.",
    solution:
      "Specified oil-resistant BOPP/PP wrap labels with matte lamination and a structural 350gsm carton featuring raised spot-UV botanical veining.",
    deliverables: [
      "Structural carton CAD dieline",
      "Spot-UV & hot-foil stamping plates",
      "100ml & 200ml bottle label variations",
    ],
    printSpecs: {
      process: "6-Color Offset + Spot UV + Die-Cut",
      substrate: "350gsm SBS Virgin Board + 60µm White PP Label",
      colors: ["CMYK", "Pantone 5545 C", "Gold Hot Foil"],
      finish: "Velvet Matte Lamination + Raised Spot UV",
      skuCount: 3,
    },
    mockupImage: "/artworks/noor-carton-mockup.svg",
    artworkImage: "/artworks/noor-carton-artwork.svg",
    gallery: [
      {
        id: "nc-1",
        title: "Carton & Bottle Pairing",
        caption: "3D retail box with window cutout aligned to bottle label crest.",
        src: "/artworks/noor-carton-mockup.svg",
        kind: "mockup",
      },
      {
        id: "nc-2",
        title: "Structural Carton Dieline",
        caption: "Crease, cut, and glue-flap tolerances at 1:1 scale.",
        src: "/artworks/noor-carton-artwork.svg",
        kind: "dieline",
      },
    ],
    accentColor: "#06B6D4",
  },
  {
    id: "prj-fmcg-02",
    slug: "pure-drop-mineral-water-sleeve",
    title: "PureDrop Shrink Sleeve Label",
    subtitle: "360° PVC Shrink-Sleeve Beverage Label",
    category: "FMCG Pouches & Labels",
    displayMode: "visual-item",
    featured: false,
    order: 5,
    client: "PureDrop Beverages",
    year: "2024",
    role: "Label & Pre-Distortion Designer",
    tags: ["Shrink Sleeve", "Rotogravure", "Beverage Label"],
    summary:
      "360-degree contoured shrink sleeve pre-compensated for 48% radial bottle neck shrinkage.",
    conceptNote:
      "Pre-distorted grid typography keeps the droplet crest crisp after steam-tunnel shrinking on 500ml PET bottles.",
    deliverables: ["Pre-distorted sleeve artwork", "Seam-overlap spec"],
    mockupImage: "/artworks/label-puredrop-mockup.svg",
    artworkImage: "/artworks/label-puredrop-artwork.svg",
    accentColor: "#06B6D4",
  },
  {
    id: "prj-fmcg-03",
    slug: "sundarban-wild-honey-jar-label",
    title: "Sundarban Wild Honey Label",
    subtitle: "Die-Cut Hexagonal Jar Seal & Tamper Neck Band",
    category: "FMCG Pouches & Labels",
    displayMode: "visual-item",
    featured: false,
    order: 6,
    client: "Delta Apiary Collective",
    year: "2024",
    role: "Label Designer",
    tags: ["Die-Cut Label", "Textured Paper", "Tamper Seal"],
    summary:
      "Custom hexagonal die-cut jar label with tamper-evident neck strip on wet-strength cream stock.",
    conceptNote:
      "Inspired by mangrove honeycomb geometry; crisp micro-serif batch numbering stands out on uncoated wet-strength paper.",
    deliverables: ["Hexagonal die-cut mechanical", "Tamper band layout"],
    mockupImage: "/artworks/label-honey-mockup.svg",
    artworkImage: "/artworks/label-honey-artwork.svg",
    accentColor: "#F59E0B",
  },
  {
    id: "prj-logo-01",
    slug: "kagoj-press-identity",
    title: "Kagoj Print & Pack Identity",
    subtitle: "Geometric Cylinder-Fold Monogram & Brand System",
    category: "Brand Identity & Logos",
    displayMode: "visual-item",
    featured: true,
    order: 7,
    client: "Kagoj Packaging Press",
    year: "2025",
    role: "Brand Identity Designer",
    tags: ["Monogram", "Print Industry", "Vector Grid"],
    summary:
      "Interlocking web-roll monogram designed for an industrial flexible packaging converter.",
    conceptNote:
      "Constructed on a 1:√2 DIN proportion grid representing continuous film web passing over twin impression cylinders.",
    deliverables: ["Primary monogram", "Stationery & press-house signage"],
    mockupImage: "/artworks/logo-kagoj-mockup.svg",
    artworkImage: "/artworks/logo-kagoj-artwork.svg",
    accentColor: "#F59E0B",
  },
  {
    id: "prj-logo-02",
    slug: "dhaka-roastery-mark",
    title: "Dhaka Roast Collective Mark",
    subtitle: "Specialty Coffee Roaster Seal & Stencil Wordmark",
    category: "Brand Identity & Logos",
    displayMode: "visual-item",
    featured: false,
    order: 8,
    client: "Dhaka Roast",
    year: "2024",
    role: "Logo & Packaging Designer",
    tags: ["Wordmark", "Foil Stamp", "Kraft Pouch"],
    summary:
      "Bold stencil-cut emblem engineered for single-color kraft pouch stamping and espresso sleeves.",
    conceptNote:
      "Open ink traps at stroke intersections prevent ink spread when stamped onto porous kraft bags.",
    deliverables: ["Stencil badge", "Kraft pouch stamp plates"],
    mockupImage: "/artworks/logo-roastery-mockup.svg",
    artworkImage: "/artworks/logo-roastery-artwork.svg",
    accentColor: "#FCD34D",
  },
  {
    id: "prj-print-01",
    slug: "fmcg-trade-expo-lookbook",
    title: "AgroPack Expo Catalog & POS Kit",
    subtitle: "48-Page Trade Lookbook, Booth Backdrop & Sample Carrier",
    category: "Print Collateral",
    displayMode: "case-study",
    featured: true,
    order: 9,
    client: "Apex Pack Expo Pavilion",
    year: "2025",
    role: "Print & Editorial Designer",
    tags: ["InDesign Catalog", "Trade Booth", "POS Display", "Pre-Press"],
    summary:
      "Comprehensive B2B exhibition print suite including a 48-page barrier film specification catalog, 3m tension-fabric backdrop, and die-cut sample folder.",
    challenge:
      "Sales engineers needed to present technical OTR/MVTR barrier tables alongside physical pouch samples for international buyers.",
    solution:
      "Designed a Swiss-grid InDesign catalog using color-coded substrate tabs and clean technical tables paired with a pocketed sample carrier.",
    deliverables: [
      "48-page Saddle-Stitched Catalog (InDesign)",
      "3m × 2.4m Exhibition Booth Backdrop",
      "Die-Cut Sample Carrier Folder",
    ],
    printSpecs: {
      process: "4-Color Offset + Soft-Touch Cover",
      substrate: "300gsm Matte Art Card Cover / 150gsm Silk Text",
      colors: ["CMYK", "Pantone 130 C", "Pantone 3125 C"],
      finish: "Matte Lamination + Spot Gloss Spec Tables",
    },
    mockupImage: "/artworks/print-catalog-mockup.svg",
    artworkImage: "/artworks/print-catalog-artwork.svg",
    gallery: [
      {
        id: "pc-1",
        title: "Expo Catalog Spread & Sample Folder",
        caption: "Modular Swiss grid pairing barrier film diagrams with SKU photography.",
        src: "/artworks/print-catalog-mockup.svg",
        kind: "mockup",
      },
      {
        id: "pc-2",
        title: "InDesign Baseline Grid & Trim Marks",
        caption: "12-column editorial layout with 3mm bleed and spot accent callouts.",
        src: "/artworks/print-catalog-artwork.svg",
        kind: "artwork",
      },
    ],
    accentColor: "#06B6D4",
  },
];

export const BUILTIN_MOCKUP_PRESETS = [
  {
    label: "Rotogravure Spice Pouch (Mockup)",
    mockupImage: "/artworks/aroma-gold-mockup.svg",
    artworkImage: "/artworks/aroma-gold-artwork.svg",
  },
  {
    label: "Snack Pillow Pack (Mockup)",
    mockupImage: "/artworks/crunchwave-mockup.svg",
    artworkImage: "/artworks/crunchwave-artwork.svg",
  },
  {
    label: "Tea Foil Barrier Pouch (Mockup)",
    mockupImage: "/artworks/sylhet-mist-mockup.svg",
    artworkImage: "/artworks/sylhet-mist-artwork.svg",
  },
  {
    label: "Folding Carton & Bottle Label",
    mockupImage: "/artworks/noor-carton-mockup.svg",
    artworkImage: "/artworks/noor-carton-artwork.svg",
  },
  {
    label: "360° Beverage Shrink Sleeve",
    mockupImage: "/artworks/label-puredrop-mockup.svg",
    artworkImage: "/artworks/label-puredrop-artwork.svg",
  },
  {
    label: "Hexagonal Jar Label",
    mockupImage: "/artworks/label-honey-mockup.svg",
    artworkImage: "/artworks/label-honey-artwork.svg",
  },
  {
    label: "Geometric Monogram Logo",
    mockupImage: "/artworks/logo-kagoj-mockup.svg",
    artworkImage: "/artworks/logo-kagoj-artwork.svg",
  },
  {
    label: "Trade Expo Print Catalog",
    mockupImage: "/artworks/print-catalog-mockup.svg",
    artworkImage: "/artworks/print-catalog-artwork.svg",
  },
];

function serializeDoc<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function getPortfolioData(): Promise<{
  profile: ProfileDTO;
  projects: PortfolioProjectDTO[];
  usingDatabase: boolean;
}> {
  const conn = await dbConnect();
  if (!conn) {
    return {
      profile: DEFAULT_PROFILE_SEED,
      projects: [...DEFAULT_PROJECTS_SEED].sort((a, b) => a.order - b.order),
      usingDatabase: false,
    };
  }

  let profileDoc = await ProfileModel.findOne().lean();
  if (!profileDoc) {
    const created = await ProfileModel.create(DEFAULT_PROFILE_SEED);
    profileDoc = created.toObject();
  }

  let projectDocs = await ProjectModel.find().sort({ order: 1, createdAt: 1 }).lean();
  if (projectDocs.length === 0) {
    await ProjectModel.insertMany(DEFAULT_PROJECTS_SEED);
    projectDocs = await ProjectModel.find().sort({ order: 1, createdAt: 1 }).lean();
  }

  return {
    profile: serializeDoc<ProfileDTO>(profileDoc),
    projects: serializeDoc<PortfolioProjectDTO[]>(projectDocs),
    usingDatabase: true,
  };
}

export async function getProjectBySlugFromStore(
  slug: string
): Promise<PortfolioProjectDTO | null> {
  const { projects } = await getPortfolioData();
  return projects.find((p) => p.slug === slug) ?? null;
}
