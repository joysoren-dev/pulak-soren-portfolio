import mongoose, { Schema, type Model } from "mongoose";
import { PROJECT_CATEGORIES, type PortfolioProjectDTO } from "@/types/portfolio";

const GalleryFrameSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    caption: { type: String, required: true },
    src: { type: String, required: true },
    kind: {
      type: String,
      enum: ["mockup", "artwork", "dieline", "detail"],
      default: "mockup",
    },
  },
  { _id: false }
);

const PrintSpecsSchema = new Schema(
  {
    process: { type: String, required: true },
    substrate: { type: String, required: true },
    colors: { type: [String], default: [] },
    cylinderRepeat: { type: String },
    finish: { type: String },
    skuCount: { type: Number },
  },
  { _id: false }
);

const ProjectSchema = new Schema<PortfolioProjectDTO>(
  {
    id: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      required: true,
    },
    displayMode: {
      type: String,
      enum: ["case-study", "visual-item"],
      default: "case-study",
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    client: { type: String, required: true },
    year: { type: String, required: true },
    role: { type: String, required: true },
    tags: { type: [String], default: [] },
    summary: { type: String, required: true },
    conceptNote: { type: String },
    challenge: { type: String },
    solution: { type: String },
    deliverables: { type: [String], default: [] },
    printSpecs: { type: PrintSpecsSchema },
    mockupImage: { type: String, default: "" },
    artworkImage: { type: String, default: "" },
    videoUrl: { type: String, default: "" },
    mockupVideoUrl: { type: String, default: "" },
    gallery: { type: [GalleryFrameSchema], default: [] },
    accentColor: { type: String, default: "#F59E0B" },
  },
  { timestamps: true }
);

export const ProjectModel: Model<PortfolioProjectDTO> =
  (mongoose.models.Project as Model<PortfolioProjectDTO>) ||
  mongoose.model<PortfolioProjectDTO>("Project", ProjectSchema);
