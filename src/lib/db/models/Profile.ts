import mongoose, { Schema, type Model } from "mongoose";
import type { ProfileDTO } from "@/types/portfolio";

const SkillSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, enum: ["software", "craft"], required: true },
    level: { type: Number, required: true, min: 0, max: 100 },
    note: { type: String, required: true },
  },
  { _id: false }
);

const ServiceSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    deliverables: { type: [String], default: [] },
    accent: { type: String, enum: ["amber", "cyan", "coral"], default: "amber" },
  },
  { _id: false }
);

const ProfileSchema = new Schema<ProfileDTO>(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    tagline: { type: String, required: true },
    experienceYears: { type: Number, required: true, default: 10 },
    location: { type: String, required: true },
    availability: { type: String, required: true },
    bio: { type: String, required: true },
    portraitUrl: { type: String, default: "" },
    whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    cvUrl: { type: String, default: "/cv" },
    educationInstitution: { type: String, required: true },
    educationDegree: { type: String, required: true },
    socials: {
      linkedin: { type: String, default: "" },
      behance: { type: String, default: "" },
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
    },
    skills: { type: [SkillSchema], default: [] },
    services: { type: [ServiceSchema], default: [] },
  },
  { timestamps: true }
);

export const ProfileModel: Model<ProfileDTO> =
  (mongoose.models.Profile as Model<ProfileDTO>) ||
  mongoose.model<ProfileDTO>("Profile", ProfileSchema);
