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
    mockupImage: BUILTIN_MOCKUP_PRESETS[0].mockupImage,
    artworkImage: BUILTIN_MOCKUP_PRESETS[0].artworkImage,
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

  const notify = (type: "ok" | "err", text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4500);
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleFileUpload = async (
    file: File,
    onUrl: (url: string) => void,
    fieldKey: string
  ) => {
    setUploadingField(fieldKey);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = (await res.json()) as { url?: string; error?: string; provider?: string };
      if (!res.ok || !data.url) {
        notify("err", data.error || "Upload failed.");
      } else {
        onUrl(data.url);
        notify("ok", `Uploaded via ${data.provider ?? "storage"}.`);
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
    setSaving(true);
    const payload: PortfolioProjectDTO = {
      ...projectForm,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      deliverables: deliverablesInput
        .split(",")
        .map((d) => d.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        const res = await fetch(`/api/projects/${encodeURIComponent(editingId)}`, {
          method: "PATCH",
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
          setDialogOpen(false);
          notify("ok", `Updated "${data.project.title}".`);
        }
      } else {
        const res = await fetch("/api/projects", {
          method: "POST",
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
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("err", data.error || "Delete failed.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("ok", `Deleted "${title}".`);
    } catch {
      notify("err", "Network error while deleting.");
    }
  };

  const handleMoveProject = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= projects.length) return;
    const reordered = [...projects];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);
    const updated = reordered.map((item, i) => ({ ...item, order: i + 1 }));
    setProjects(updated);

    try {
      const res = await fetch("/api/projects/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: updated.map((p) => p.id) }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        notify("err", data.error || "Failed to persist order.");
      } else {
        notify("ok", "Project order updated.");
      }
    } catch {
      notify("err", "Failed to save new order.");
    }
  };

  // --- PROFILE / CV / SKILLS / SERVICES SAVE ---
  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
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
        notify("ok", "Profile, CV & settings saved to MongoDB.");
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
                <Button size="sm" onClick={openCreateModal}>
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
                              disabled={index === 0}
                              className="rounded-lg border border-white/10 p-1 hover:border-[#F59E0B] disabled:opacity-30 cursor-pointer"
                              aria-label="Move up"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveProject(index, 1)}
                              disabled={index === projects.length - 1}
                              className="rounded-lg border border-white/10 p-1 hover:border-[#F59E0B] disabled:opacity-30 cursor-pointer"
                              aria-label="Move down"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </TableCell>
                        <TableCell>
                          <img
                            src={proj.mockupImage}
                            alt={proj.title}
                            className="h-12 w-16 rounded-lg object-cover border border-white/10 bg-[#0A0A0C]"
                          />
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
                    <label className="font-mono text-xs text-[#FCD34D]">
                      CV PDF URL or Direct Upload
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Input
                        value={profile.cvUrl}
                        onChange={(e) =>
                          setProfile({ ...profile, cvUrl: e.target.value })
                        }
                        placeholder="/cv or https://.../pulak-soren-cv.pdf"
                      />
                      <label className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/15 px-4 py-2 text-xs font-semibold text-[#06B6D4] hover:bg-[#06B6D4] hover:text-[#0A0A0C] cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        {uploadingField === "cv" ? "Uploading..." : "Upload CV PDF"}
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              void handleFileUpload(
                                file,
                                (url) => setProfile((p) => ({ ...p, cvUrl: url })),
                                "cv"
                              );
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <Button type="submit" disabled={saving}>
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
                <Button size="sm" variant="secondary" onClick={addSkill}>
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
                <Button size="sm" variant="secondary" onClick={addService}>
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
                  <Button onClick={() => void handleSaveProfile()} disabled={saving}>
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
                <Input
                  value={projectForm.client}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, client: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Built-in SVG Mockup Presets */}
            <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#0A0A0C] p-3">
              <label className="font-mono text-[11px] uppercase text-[#FCD34D]">
                Pick Built-in SVG Mockup Preset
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
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Mockup Image URL / Upload
                </label>
                <div className="flex gap-2">
                  <Input
                    value={projectForm.mockupImage}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        mockupImage: e.target.value,
                      })
                    }
                  />
                  <label className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#1B1B21] px-3 text-xs hover:border-[#06B6D4] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          void handleFileUpload(
                            file,
                            (url) =>
                              setProjectForm((p) => ({ ...p, mockupImage: url })),
                            "mockup"
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-gray-400">
                  Flat Artwork URL / Upload
                </label>
                <div className="flex gap-2">
                  <Input
                    value={projectForm.artworkImage}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        artworkImage: e.target.value,
                      })
                    }
                  />
                  <label className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#1B1B21] px-3 text-xs hover:border-[#06B6D4] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          void handleFileUpload(
                            file,
                            (url) =>
                              setProjectForm((p) => ({ ...p, artworkImage: url })),
                            "artwork"
                          );
                        }
                      }}
                    />
                  </label>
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
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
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
