"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  LogOut,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  UserCog,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  type DisplayMode,
  type PortfolioProjectDTO,
  type ProfileDTO,
  type ProjectCategory,
  type ServiceItem,
  type SkillItem,
} from "@/types/portfolio";
import { BUILTIN_MOCKUP_PRESETS } from "@/lib/db/presets";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface AdminDashboardProps {
  initialProfile: ProfileDTO;
  initialProjects: PortfolioProjectDTO[];
  usingDatabase: boolean;
}

function normalizeCvLink(value: string) {
  const url = value.trim();
  const path = url.toLowerCase().split(/[?#]/)[0];
  if (!url) return "/cv";
  if (/^https?:\/\//i.test(url) || (url.startsWith("/") && !url.startsWith("//")) || path.endsWith(".pdf")) return url;
  return "/cv";
}

function emptyProjectForm(): PortfolioProjectDTO {
  return {
    id: "",
    slug: "",
    title: "",
    subtitle: "",
    category: "Rotogravure Packaging",
    displayMode: "case-study",
    featured: true,
    order: 99,
    client: "",
    year: "2026",
    role: "Lead Packaging & Brand Designer",
    tags: ["Rotogravure", "Packaging"],
    summary: "",
    conceptNote: "",
    challenge: "",
    solution: "",
    deliverables: ["Print-ready Illustrator mechanical", "3D Pack Mockup"],
    printSpecs: {
      process: "8-Color Rotogravure",
      substrate: "PET 12µm / MET-PET 12µm / LDPE 60µm",
      colors: ["CMYK", "Opaque White", "Spot Gold"],
      skuCount: 4,
    },
    mockupImage: "",
    artworkImage: "",
    videoUrl: "",
    accentColor: "#F59E0B",
  };
}

export function AdminDashboard({
  initialProfile,
  initialProjects,
  usingDatabase,
}: AdminDashboardProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<PortfolioProjectDTO[]>(initialProjects);
  const [profile, setProfile] = useState<ProfileDTO>(initialProfile);
  const [statusMessage, setStatusMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Project Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<PortfolioProjectDTO>(
    emptyProjectForm()
  );
  const [tagsInput, setTagsInput] = useState("Rotogravure, Packaging");
  const [deliverablesInput, setDeliverablesInput] = useState(
    "Print-ready Illustrator mechanical, 3D Pack Mockup"
  );
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [removingField, setRemovingField] = useState<string | null>(null);

  const isMediaBusy = uploadingField !== null || removingField !== null;

  const notify = (type: "ok" | "err", text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 5000);
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE", cache: "no-store" });
    router.push("/admin/login");
    router.refresh();
  };

  const persistProfilePatch = async (
    patch: Partial<ProfileDTO>,
    successMsg: string
  ) => {
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json().catch(() => ({}))) as {
        profile?: ProfileDTO;
        error?: string;
      };
      if (!res.ok || !data.profile) {
        notify("err", data.error || "Failed to persist change to MongoDB.");
        return false;
      }
      setProfile(data.profile);
      router.refresh();
      notify("ok", successMsg);
      return true;
    } catch {
      notify("err", "Network error while saving change to MongoDB.");
      return false;
    }
  };

  const handleRemoveProfileMedia = async (
    field: "portraitUrl" | "cvUrl",
    fieldKey: string,
    successMsg: string
  ) => {
    setProfile((p) => ({ ...p, [field]: "" }));
    if (!usingDatabase) {
      return notify(
        "err",
        "MongoDB is unavailable; configure MONGODB_URI to clear saved media."
      );
    }
    setRemovingField(fieldKey);
    try {
      await persistProfilePatch({ [field]: "" }, successMsg);
    } finally {
      setRemovingField(null);
    }
  };

  const handleFileUpload = async (
    file: File,
    onUrl: (url: string) => void | Promise<void>,
    fieldKey: string
  ) => {
    if (!usingDatabase) return notify("err", "MongoDB is unavailable; connect it before uploading media you intend to save.");
    setUploadingField(fieldKey);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        cache: "no-store",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string; provider?: string };
      if (!res.ok || !data.url) {
        notify("err", data.error || "Upload failed.");
      } else {
        await onUrl(data.url);
        if (fieldKey !== "portrait" && fieldKey !== "cv") {
          notify("ok", `Uploaded "${file.name}" (${data.provider ?? "storage"}); click Save Project to publish.`);
        }
      }
    } catch {
      notify("err", "Network error during upload.");
    } finally {
      setUploadingField(null);
    }
  };

  // --- PROJECT CRUD ---
  const openCreateModal = () => {
    const fresh = emptyProjectForm();
    setEditingId(null);
    setProjectForm(fresh);
    setTagsInput(fresh.tags.join(", "));
    setDeliverablesInput(fresh.deliverables.join(", "));
    setDialogOpen(true);
  };

  const openEditModal = (proj: PortfolioProjectDTO) => {
    setEditingId(proj.id);
    setProjectForm({
      ...proj,
      videoUrl: proj.videoUrl ?? proj.mockupVideoUrl ?? "",
      printSpecs: proj.printSpecs ?? {
        process: "Rotogravure",
        substrate: "PET / LDPE",
        colors: ["CMYK"],
      },
    });
    setTagsInput(proj.tags.join(", "));
    setDeliverablesInput((proj.deliverables ?? []).join(", "));
    setDialogOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usingDatabase) return notify("err", "MongoDB is unavailable; project changes are not being saved. Configure MONGODB_URI first.");
    setSaving(true);
    const payload: PortfolioProjectDTO = {
      ...projectForm,
      videoUrl: projectForm.videoUrl ?? projectForm.mockupVideoUrl ?? "",
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      deliverables: deliverablesInput
        .split(",")
        .map((d) => d.trim())
        .filter(Boolean),
      mockupVideoUrl: projectForm.videoUrl ?? projectForm.mockupVideoUrl ?? "",
    };

    try {
      if (editingId) {
        const res = await fetch(`/api/projects/${encodeURIComponent(editingId)}`, {
          method: "PATCH",
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as {
          project?: PortfolioProjectDTO;
          error?: string;
        };
        if (!res.ok || !data.project) {
          notify("err", data.error || "Failed to update project.");
        } else {
          setProjects((prev) =>
            prev.map((p) => (p.id === editingId ? data.project! : p))
          );
          router.refresh();
          setDialogOpen(false);
          notify("ok", `Updated "${data.project.title}".`);
        }
      } else {
        const res = await fetch("/api/projects", {
          method: "POST",
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as {
          project?: PortfolioProjectDTO;
          error?: string;
        };
        if (!res.ok || !data.project) {
          notify("err", data.error || "Failed to create project.");
        } else {
          setProjects((prev) => [...prev, data.project!]);
          router.refresh();
          setDialogOpen(false);
          notify("ok", `Created "${data.project.title}".`);
        }
      }
    } catch {
      notify("err", "Network error while saving project.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string, title: string) => {
    if (!usingDatabase) return notify("err", "MongoDB is unavailable; project was not deleted.");
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
        method: "DELETE",
        cache: "no-store",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("err", data.error || "Delete failed.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
      notify("ok", `Deleted "${title}" from MongoDB.`);
    } catch {
      notify("err", "Network error while deleting.");
    }
  };

  const handleMoveProject = async (index: number, delta: -1 | 1) => {
    if (!usingDatabase) return notify("err", "MongoDB is unavailable; project order was not saved.");
    const target = index + delta;
    if (target < 0 || target >= projects.length) return;
    const reordered = [...projects];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);
    const updated = reordered.map((item, i) => ({ ...item, order: i + 1 }));
    const previous = projects;
    setProjects(updated);

    try {
      const res = await fetch("/api/projects/reorder", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: updated.map((p) => p.id) }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setProjects(previous);
        notify("err", data.error || "Failed to persist order.");
      } else {
        router.refresh();
        notify("ok", "Project order saved to MongoDB.");
      }
    } catch {
      setProjects(previous);
      notify("err", "Failed to save new order.");
    }
  };

  // --- PROFILE / CV / SKILLS / SERVICES SAVE ---
  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!usingDatabase) return notify("err", "MongoDB is unavailable; profile changes are not being saved. Configure MONGODB_URI first.");
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const data = (await res.json()) as {
        profile?: ProfileDTO;
        error?: string;
      };
      if (!res.ok || !data.profile) {
        notify("err", data.error || "Failed to save profile.");
      } else {
        setProfile(data.profile);
        router.refresh();
        notify("ok", "Profile changes saved to MongoDB.");
      }
    } catch {
      notify("err", "Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    const next: SkillItem = {
      id: `sk-${Date.now()}`,
      name: "New Software / Skill",
      category: "software",
      level: 90,
      note: "Production design & pre-press capability",
    };
    setProfile((prev) => ({ ...prev, skills: [...prev.skills, next] }));
  };

  const updateSkill = (id: string, patch: Partial<SkillItem>) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const removeSkill = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const addService = () => {
    const next: ServiceItem = {
      id: `srv-${Date.now()}`,
      title: "New Design Service",
      subtitle: "Packaging & Print",
      description: "Custom production-ready artwork and brand systems.",
      deliverables: ["Print-ready files", "Mockups"],
      accent: "amber",
    };
    setProfile((prev) => ({ ...prev, services: [...prev.services, next] }));
  };

  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    setProfile((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const removeService = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#141418]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Badge variant="default" className="font-mono text-[10px] uppercase">
              Studio CMS
            </Badge>
            <h1 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white">
              {profile.name} — Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Button size="sm" variant="secondary" asChild>
              <Link href="/">
                <ExternalLink className="h-3.5 w-3.5 text-[#06B6D4]" />
                View Live Site
              </Link>
            </Button>
            <Button size="sm" variant="destructive" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* DB Connection & Feedback */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#141418] px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5">
            <Database
              className={
                usingDatabase
                  ? "h-4 w-4 text-emerald-400"
                  : "h-4 w-4 text-[#F59E0B]"
              }
            />
            <span>
              {usingDatabase
                ? "Connected to MongoDB — All changes persist to database."
                : "Running on Demo Fallback Seed — Add MONGODB_URI to .env.local to persist edits."}
            </span>
          </div>
          {statusMessage && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              className={
                statusMessage.type === "ok"
                  ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300"
                  : "inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-red-300"
              }
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {statusMessage.text}
            </motion.div>
          )}
        </div>

        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="projects" className="gap-1.5">
              <FolderKanban className="h-3.5 w-3.5" />
              Projects Manager ({projects.length})
            </TabsTrigger>
            <TabsTrigger value="cv" className="gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              CV &amp; Bio Manager
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5">
              <UserCog className="h-3.5 w-3.5" />
              Contacts, Skills &amp; Services
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: PROJECTS MANAGER */}
          <TabsContent value="projects">
            <Card>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Portfolio Projects</CardTitle>
                  <CardDescription>
                    Create, edit, reorder, or delete packaging, label, brand, and
                    print projects.
                  </CardDescription>
                </div>
                <Button size="sm" onClick={openCreateModal} disabled={!usingDatabase} title={!usingDatabase ? "Connect MongoDB to save projects" : undefined}>
                  <Plus className="h-4 w-4" />
                  Add Project
                </Button>
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order</TableHead>
                      <TableHead>Preview</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Mode</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.map((proj, index) => (
                      <TableRow key={proj.id}>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleMoveProject(index, -1)}
                              disabled={!usingDatabase || index === 0}
                              className="rounded-lg border border-white/10 p-1 hover:border-[#F59E0B] disabled:opacity-30 cursor-pointer"
                              aria-label="Move up"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveProject(index, 1)}
                              disabled={!usingDatabase || index === projects.length - 1}
                              className="rounded-lg border border-white/10 p-1 hover:border-[#F59E0B] disabled:opacity-30 cursor-pointer"
                              aria-label="Move down"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </TableCell>
                        <TableCell>
                          {proj.mockupImage ? (
                            <img
                              key={proj.mockupImage}
                              src={proj.mockupImage}
                              alt={proj.title}
                              className="h-12 w-16 rounded-lg object-cover border border-white/10 bg-[#0A0A0C]"
                            />
                          ) : (
                            <div className="flex h-12 w-16 items-center justify-center rounded-lg border border-white/10 bg-[#0A0A0C] font-mono text-[9px] text-gray-500">
                              No image
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="font-semibold text-white">
                            {proj.title}
                          </div>
                          <div className="text-xs text-gray-400">
                            {proj.client} • {proj.year}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="muted" className="font-mono text-[10px]">
                            {proj.category}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              proj.displayMode === "case-study" ? "default" : "cyan"
                            }
                            className="font-mono text-[10px]"
                          >
                            {proj.displayMode}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="inline-flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="secondary"
                              onClick={() => openEditModal(proj)}
                              aria-label="Edit project"
                              disabled={!usingDatabase}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              size="icon"
                              variant="destructive"
                              onClick={() =>
                                handleDeleteProject(proj.id, proj.title)
                              }
                              aria-label="Delete project"
                              disabled={!usingDatabase}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: CV & BIO MANAGER */}
          <TabsContent value="cv">
            <Card>
              <CardHeader>
                <CardTitle>CV, Bio &amp; Experience</CardTitle>
                <CardDescription>
                  Update Pulak Soren&apos;s headline, bio, years of experience,
                  and upload or link a PDF CV.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-gray-400">
                        Full Name
                      </label>
                      <Input
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({ ...profile, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-gray-400">
                        Years of Experience
                      </label>
                      <Input
                        type="number"
                        value={profile.experienceYears}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            experienceYears: Number(e.target.value) || 10,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Professional Title
                    </label>
                    <Input
                      value={profile.title}
                      onChange={(e) =>
                        setProfile({ ...profile, title: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Hero Tagline
                    </label>
                    <Input
                      value={profile.tagline}
                      onChange={(e) =>
                        setProfile({ ...profile, tagline: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Availability Banner
                    </label>
                    <Input
                      value={profile.availability}
                      onChange={(e) =>
                        setProfile({ ...profile, availability: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Biography
                    </label>
                    <Textarea
                      rows={4}
                      value={profile.bio}
                      onChange={(e) =>
                        setProfile({ ...profile, bio: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-gray-400">
                        Education Institution
                      </label>
                      <Input
                        value={profile.educationInstitution}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            educationInstitution: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-gray-400">
                        Degree / Focus
                      </label>
                      <Input
                        value={profile.educationDegree}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            educationDegree: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0A0A0C] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="font-mono text-xs text-[#FCD34D]">
                        CV URL or Direct PDF Upload
                      </label>
                      <Badge variant={profile.cvUrl?.trim() ? "cyan" : "muted"} className="font-mono text-[10px]">
                        {profile.cvUrl?.trim() ? "Custom CV Active" : "Using /cv page"}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <Input
                        value={profile.cvUrl}
                        onChange={(e) =>
                          setProfile({ ...profile, cvUrl: e.target.value })
                        }
                        disabled={isMediaBusy}
                        placeholder="/cv or https://.../pulak-soren-cv.pdf"
                      />
                      <label className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/15 px-4 py-2 text-xs font-semibold text-[#06B6D4] hover:bg-[#06B6D4] hover:text-[#0A0A0C] cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        {uploadingField === "cv"
                          ? "Uploading..."
                          : profile.cvUrl?.trim()
                            ? "Replace CV PDF"
                            : "Upload CV PDF"}
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          disabled={!usingDatabase || isMediaBusy}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              void handleFileUpload(
                                file,
                                async (url) => {
                                  setProfile((p) => ({ ...p, cvUrl: url }));
                                  await persistProfilePatch(
                                    { cvUrl: url },
                                    `CV "${file.name}" uploaded & saved to MongoDB.`
                                  );
                                },
                                "cv"
                              );
                            }
                            e.currentTarget.value = "";
                          }}
                        />
                      </label>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {normalizeCvLink(profile.cvUrl) === "/cv" ? (
                        <Link href="/cv" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white hover:border-[#06B6D4]">
                          <ExternalLink className="h-3.5 w-3.5" /> Preview generated CV
                        </Link>
                      ) : (
                        <>
                          <a href={normalizeCvLink(profile.cvUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white hover:border-[#06B6D4]">
                            <ExternalLink className="h-3.5 w-3.5" /> Preview / Open CV
                          </a>
                          <a href={normalizeCvLink(profile.cvUrl)} download={normalizeCvLink(profile.cvUrl).toLowerCase().split(/[?#]/)[0].endsWith(".pdf")} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white hover:border-[#F59E0B]">
                            <FileText className="h-3.5 w-3.5" /> Download CV
                          </a>
                        </>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        disabled={!profile.cvUrl?.trim() || isMediaBusy || !usingDatabase}
                        onClick={() =>
                          void handleRemoveProfileMedia(
                            "cvUrl",
                            "cv",
                            "CV link removed in MongoDB (reverted to /cv page)."
                          )
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {removingField === "cv" ? "Removing..." : "Remove / Clear CV"}
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500">Uploading or removing immediately updates MongoDB; an empty link cleanly uses the generated /cv résumé.</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0A0A0C] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="font-mono text-xs text-[#FCD34D]">About Portrait</label>
                      <Badge variant={profile.portraitUrl?.trim() ? "cyan" : "muted"} className="font-mono text-[10px]">
                        {profile.portraitUrl?.trim() ? "Portrait Active" : "Empty (Placeholder shown)"}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                      <div className="flex h-36 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#141418]">
                        {profile.portraitUrl?.trim() ? (
                          <img
                            key={profile.portraitUrl}
                            src={profile.portraitUrl}
                            alt="Portrait preview"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <span className="px-2 text-center font-mono text-[10px] text-gray-500">
                            No portrait set
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-3">
                        <Input
                          value={profile.portraitUrl || ""}
                          disabled={isMediaBusy}
                          onChange={(e) => setProfile((p) => ({ ...p, portraitUrl: e.target.value }))}
                          placeholder="https://... or /uploads/portrait.jpg"
                        />
                        <div className="flex flex-wrap gap-2">
                          <label className="inline-flex items-center justify-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/15 px-4 py-2 text-xs font-semibold text-[#06B6D4] hover:bg-[#06B6D4] hover:text-[#0A0A0C] cursor-pointer">
                            <Upload className="h-3.5 w-3.5" />
                            {uploadingField === "portrait"
                              ? "Uploading..."
                              : profile.portraitUrl?.trim()
                                ? "Replace Portrait"
                                : "Upload Portrait"}
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/svg+xml"
                              disabled={!usingDatabase || isMediaBusy}
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  void handleFileUpload(
                                    file,
                                    async (url) => {
                                      setProfile((p) => ({ ...p, portraitUrl: url }));
                                      await persistProfilePatch(
                                        { portraitUrl: url },
                                        `Portrait "${file.name}" uploaded & saved to MongoDB.`
                                      );
                                    },
                                    "portrait"
                                  );
                                }
                                e.currentTarget.value = "";
                              }}
                            />
                          </label>
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            disabled={!profile.portraitUrl?.trim() || isMediaBusy || !usingDatabase}
                            onClick={() =>
                              void handleRemoveProfileMedia(
                                "portraitUrl",
                                "portrait",
                                "About portrait removed from MongoDB."
                              )
                            }
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            {removingField === "portrait" ? "Removing..." : "Remove Portrait"}
                          </Button>
                        </div>
                        <p className="text-xs text-gray-500">Upload, Replace, or Remove saves immediately to MongoDB and updates the main About section on reload.</p>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" disabled={saving || isMediaBusy || !usingDatabase}>
                    <Save className="h-4 w-4" />
                    {saving ? "Saving..." : "Save Bio & CV"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: CONTACTS, SKILLS & SERVICES */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contacts &amp; Social URLs</CardTitle>
                <CardDescription>
                  Update WhatsApp, email, LinkedIn, Behance, Facebook, and
                  Instagram links.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      WhatsApp Number
                    </label>
                    <Input
                      value={profile.whatsapp}
                      onChange={(e) =>
                        setProfile({ ...profile, whatsapp: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Email
                    </label>
                    <Input
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Location
                    </label>
                    <Input
                      value={profile.location}
                      onChange={(e) =>
                        setProfile({ ...profile, location: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      LinkedIn URL
                    </label>
                    <Input
                      value={profile.socials.linkedin}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socials: { ...profile.socials, linkedin: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Behance URL
                    </label>
                    <Input
                      value={profile.socials.behance}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socials: { ...profile.socials, behance: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Facebook URL
                    </label>
                    <Input
                      value={profile.socials.facebook}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socials: { ...profile.socials, facebook: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400">
                      Instagram URL
                    </label>
                    <Input
                      value={profile.socials.instagram}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socials: { ...profile.socials, instagram: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills Manager */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Skills &amp; Tools</CardTitle>
                  <CardDescription>
                    Manage software and rotogravure craft proficiency items.
                  </CardDescription>
                </div>
                <Button size="sm" variant="secondary" onClick={addSkill} disabled={!usingDatabase}>
                  <Plus className="h-3.5 w-3.5" />
                  Add Skill
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {profile.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#0A0A0C] p-3 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-3">
                      <Input
                        value={skill.name}
                        onChange={(e) =>
                          updateSkill(skill.id, { name: e.target.value })
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Input
                        type="number"
                        min={1}
                        max={100}
                        value={skill.level}
                        onChange={(e) =>
                          updateSkill(skill.id, {
                            level: Number(e.target.value) || 80,
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-6">
                      <Input
                        value={skill.note}
                        onChange={(e) =>
                          updateSkill(skill.id, { note: e.target.value })
                        }
                      />
                    </div>
                    <div className="sm:col-span-1 text-right">
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => removeSkill(skill.id)}
                        disabled={!usingDatabase}
                        aria-label="Remove skill"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Services Manager */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Services</CardTitle>
                  <CardDescription>
                    Customize service cards displayed on the portfolio.
                  </CardDescription>
                </div>
                <Button size="sm" variant="secondary" onClick={addService} disabled={!usingDatabase}>
                  <Plus className="h-3.5 w-3.5" />
                  Add Service
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="space-y-3 rounded-2xl border border-white/10 bg-[#0A0A0C] p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <Input
                        value={srv.title}
                        onChange={(e) =>
                          updateService(srv.id, { title: e.target.value })
                        }
                        placeholder="Service Title"
                      />
                      <Input
                        value={srv.subtitle}
                        onChange={(e) =>
                          updateService(srv.id, { subtitle: e.target.value })
                        }
                        placeholder="Subtitle"
                      />
                      <div className="flex items-center gap-2">
                        <select
                          value={srv.accent}
                          onChange={(e) =>
                            updateService(srv.id, {
                              accent: e.target.value as "amber" | "cyan",
                            })
                          }
                          className="flex h-10 w-full rounded-xl border border-white/15 bg-[#141418] px-3 text-sm text-white"
                        >
                          <option value="amber">Amber Gold</option>
                          <option value="cyan">CMYK Cyan</option>
                        </select>
                        <Button
                          size="icon"
                          variant="destructive"
                          onClick={() => removeService(srv.id)}
                          disabled={!usingDatabase}
                          aria-label="Remove service"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                    <Textarea
                      rows={2}
                      value={srv.description}
                      onChange={(e) =>
                        updateService(srv.id, { description: e.target.value })
                      }
                    />
                  </div>
                ))}

                <div className="pt-2">
                  <Button onClick={() => void handleSaveProfile()} disabled={saving || !usingDatabase}>
                    <Save className="h-4 w-4" />
                    {saving ? "Saving..." : "Save Contacts, Skills & Services"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Project Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Project" : "Add New Project"}
            </DialogTitle>
            <DialogDescription>
              Upload custom images or choose a built-in packaging/label/logo SVG
              preset.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveProject} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">Title *</label>
                <Input
                  required
                  value={projectForm.title}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, title: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Subtitle *
                </label>
                <Input
                  required
                  value={projectForm.subtitle}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, subtitle: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Category
                </label>
                <select
                  value={projectForm.category}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      category: e.target.value as ProjectCategory,
                    })
                  }
                  className="flex h-10 w-full rounded-xl border border-white/15 bg-[#0A0A0C] px-3 text-sm text-white"
                >
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Display Mode
                </label>
                <select
                  value={projectForm.displayMode}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      displayMode: e.target.value as DisplayMode,
                    })
                  }
                  className="flex h-10 w-full rounded-xl border border-white/15 bg-[#0A0A0C] px-3 text-sm text-white"
                >
                  <option value="case-study">Case Study (/work/[slug])</option>
                  <option value="visual-item">Visual Item (Lightbox)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">Client</label>
                <Input value={projectForm.client} onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div className="space-y-1.5"><label className="font-mono text-xs text-gray-400">Slug</label><Input value={projectForm.slug} onChange={(e) => setProjectForm((p) => ({ ...p, slug: e.target.value }))} placeholder="generated-from-title" /></div>
              <div className="space-y-1.5"><label className="font-mono text-xs text-gray-400">Year</label><Input value={projectForm.year} onChange={(e) => setProjectForm((p) => ({ ...p, year: e.target.value }))} /></div>
              <div className="space-y-1.5"><label className="font-mono text-xs text-gray-400">Role</label><Input value={projectForm.role} onChange={(e) => setProjectForm((p) => ({ ...p, role: e.target.value }))} /></div>
              <div className="space-y-1.5"><label className="font-mono text-xs text-gray-400">Display Order</label><Input type="number" value={projectForm.order} onChange={(e) => setProjectForm((p) => ({ ...p, order: Number(e.target.value) || 0 }))} /></div>
            </div>

            {/* Built-in SVG Mockup Presets */}
            <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#0A0A0C] p-3">
              <label className="font-mono text-[11px] uppercase text-[#FCD34D]">
                Optional built-in SVG presets (you can clear these anytime)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {BUILTIN_MOCKUP_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      setProjectForm({
                        ...projectForm,
                        mockupImage: preset.mockupImage,
                        artworkImage: preset.artworkImage,
                      })
                    }
                    className="rounded-full border border-white/15 bg-[#141418] px-3 py-1 text-[11px] text-gray-200 hover:border-[#F59E0B] hover:text-[#FCD34D] cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(["mockupImage", "artworkImage"] as const).map((field) => {
                const label = field === "mockupImage" ? "Mockup Image" : "Flat Artwork";
                const value = projectForm[field];
                return (
                  <div key={field} className="space-y-2 rounded-xl border border-white/10 bg-[#0A0A0C] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <label className="font-mono text-xs text-gray-300">{label}</label>
                      <Badge variant={value ? "cyan" : "muted"} className="font-mono text-[10px]">
                        {value ? "Set" : "Empty"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#141418] text-[10px] text-gray-500">
                        {value ? (
                          <img
                            key={value}
                            src={value}
                            alt={`${label} preview`}
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = field === "mockupImage" ? "/artworks/aroma-gold-mockup.svg" : "/artworks/aroma-gold-artwork.svg"; }}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="px-1.5 text-center font-mono text-[10px] text-gray-500">Empty</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-2">
                        <Input value={value} disabled={isMediaBusy} onChange={(e) => setProjectForm((p) => ({ ...p, [field]: e.target.value }))} placeholder="Paste image URL" />
                        <div className="flex flex-wrap gap-2">
                          <label className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#1B1B21] px-3 py-2 text-xs hover:border-[#06B6D4] cursor-pointer">
                            <Upload className="h-3.5 w-3.5" /> {uploadingField === field ? "Uploading..." : value ? "Replace" : "Upload"}
                            <input type="file" accept="image/*" disabled={!usingDatabase || isMediaBusy} className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) void handleFileUpload(file, (url) => setProjectForm((p) => ({ ...p, [field]: url })), field); e.currentTarget.value = ""; }} />
                          </label>
                          <Button type="button" size="sm" variant="destructive" disabled={!value || isMediaBusy} onClick={() => setProjectForm((p) => ({ ...p, [field]: "" }))}>
                            <Trash2 className="h-3.5 w-3.5" /> Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 rounded-xl border border-white/10 bg-[#0A0A0C] p-3">
              <label className="font-mono text-xs text-gray-300">Project Video Short (.mp4)</label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-start">
                <div className="space-y-2">
                  <Input value={projectForm.videoUrl ?? ""} onChange={(e) => setProjectForm((p) => ({ ...p, videoUrl: e.target.value }))} placeholder="https://.../short.mp4" />
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#1B1B21] px-3 py-2 text-xs hover:border-[#06B6D4] cursor-pointer">
                      <Upload className="h-3.5 w-3.5" /> {uploadingField === "video" ? "Uploading..." : "Replace / Upload MP4"}
                      <input type="file" accept="video/mp4,.mp4" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) void handleFileUpload(file, (url) => setProjectForm((p) => ({ ...p, videoUrl: url })), "video"); e.currentTarget.value = ""; }} />
                    </label>
                    <Button type="button" size="sm" variant="secondary" disabled={!projectForm.videoUrl} onClick={() => setProjectForm((p) => ({ ...p, videoUrl: "" }))}>
                      <Trash2 className="h-3.5 w-3.5" /> Remove / Clear
                    </Button>
                  </div>
                </div>
                <div className="min-h-24 overflow-hidden rounded-lg border border-white/10 bg-black">
                  {projectForm.videoUrl ? <video key={projectForm.videoUrl} src={projectForm.videoUrl} controls muted playsInline className="max-h-48 w-full" /> : <div className="p-4 text-center text-xs text-gray-500">No video selected</div>}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs text-gray-400">Summary *</label>
              <Textarea
                rows={2}
                required
                value={projectForm.summary}
                onChange={(e) =>
                  setProjectForm({ ...projectForm, summary: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">Concept Note</label>
                <Textarea rows={2} value={projectForm.conceptNote ?? ""} onChange={(e) => setProjectForm((p) => ({ ...p, conceptNote: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">Challenge</label>
                <Textarea rows={2} value={projectForm.challenge ?? ""} onChange={(e) => setProjectForm((p) => ({ ...p, challenge: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">Solution</label>
                <Textarea rows={2} value={projectForm.solution ?? ""} onChange={(e) => setProjectForm((p) => ({ ...p, solution: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">Print Specs (process, substrate, colors, repeat, finish, SKU count)</label>
                <div className="grid grid-cols-2 gap-2">
                  <Input value={projectForm.printSpecs?.process ?? ""} placeholder="Process" onChange={(e) => setProjectForm((p) => ({ ...p, printSpecs: { ...p.printSpecs!, process: e.target.value } }))} />
                  <Input value={projectForm.printSpecs?.substrate ?? ""} placeholder="Substrate" onChange={(e) => setProjectForm((p) => ({ ...p, printSpecs: { ...p.printSpecs!, substrate: e.target.value } }))} />
                  <Input value={projectForm.printSpecs?.colors.join(", ") ?? ""} placeholder="Colors (comma separated)" onChange={(e) => setProjectForm((p) => ({ ...p, printSpecs: { ...p.printSpecs!, colors: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) } }))} />
                  <Input value={projectForm.printSpecs?.cylinderRepeat ?? ""} placeholder="Cylinder repeat" onChange={(e) => setProjectForm((p) => ({ ...p, printSpecs: { ...p.printSpecs!, cylinderRepeat: e.target.value } }))} />
                  <Input value={projectForm.printSpecs?.finish ?? ""} placeholder="Finish" onChange={(e) => setProjectForm((p) => ({ ...p, printSpecs: { ...p.printSpecs!, finish: e.target.value } }))} />
                  <Input type="number" value={projectForm.printSpecs?.skuCount ?? ""} placeholder="SKU count" onChange={(e) => setProjectForm((p) => ({ ...p, printSpecs: { ...p.printSpecs!, skuCount: Number(e.target.value) || 0 } }))} />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Tags (comma separated)
                </label>
                <Input
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Deliverables (comma separated)
                </label>
                <Input
                  value={deliverablesInput}
                  onChange={(e) => setDeliverablesInput(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={projectForm.featured}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, featured: e.target.checked })
                  }
                  className="accent-[#F59E0B]"
                />
                Feature in Hero Carousel
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-gray-300">Accent <Input type="color" value={projectForm.accentColor ?? "#F59E0B"} onChange={(e) => setProjectForm((p) => ({ ...p, accentColor: e.target.value }))} className="h-8 w-12 p-1" /></label>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving || isMediaBusy || !usingDatabase}>
                  <Save className="h-4 w-4" />
                  {saving ? "Saving..." : "Save Project"}
                </Button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
