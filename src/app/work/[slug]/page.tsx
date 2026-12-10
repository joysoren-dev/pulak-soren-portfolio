import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cylinder,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import { getPortfolioData, getProjectBySlugFromStore } from "@/lib/db/seed";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CaseStudyGallery } from "@/components/CaseStudyGallery";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlugFromStore(slug);
  if (!project) return { title: "Project Not Found — Pulak Soren" };
  return {
    title: `${project.title} — Pulak Soren Portfolio`,
    description: project.summary,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { profile, projects } = await getPortfolioData();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const caseStudies = projects.filter((p) => p.displayMode === "case-study");
  const currentIdx = caseStudies.findIndex((p) => p.slug === project.slug);
  const nextProject =
    caseStudies.length > 0
      ? caseStudies[(Math.max(0, currentIdx) + 1) % caseStudies.length]
      : project;

  const galleryFrames =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          {
            id: `${project.id}-mockup`,
            title: "Mockup Presentation",
            caption: project.summary,
            src: project.mockupImage,
            kind: "mockup" as const,
          },
          {
            id: `${project.id}-artwork`,
            title: "Flat Pre-Press Artwork",
            caption: "Production keyline & print separation artwork.",
            src: project.artworkImage,
            kind: "artwork" as const,
          },
        ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--studio-bg)]">
      <Navbar cvUrl={profile.cvUrl} activeCategory={project.category} />

      <main className="flex-1">
        <section className="relative bg-[var(--studio-bg)] bg-studio-grain border-b border-[var(--studio-border)]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <Link
              href={`/?category=${encodeURIComponent(project.category)}#work`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 py-1.5 text-xs font-medium text-[var(--studio-text)] hover:border-[#F59E0B] hover:text-[#F59E0B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {project.category}
            </Link>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default" className="font-mono text-[11px]">
                    {project.category}
                  </Badge>
                  <Badge variant="cyan" className="font-mono text-[11px]">
                    {project.year}
                  </Badge>
                  {project.printSpecs?.skuCount && (
                    <Badge variant="muted" className="font-mono text-[11px]">
                      {project.printSpecs.skuCount} SKUs
                    </Badge>
                  )}
                </div>

                <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight text-[var(--studio-text)] sm:text-5xl">
                  {project.title}
                </h1>

                <p className="text-base sm:text-lg font-medium text-[#D97706] dark:text-[#FCD34D]">
                  {project.subtitle}
                </p>

                <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--studio-muted)]">
                  {project.summary}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5 space-y-3 text-xs">
                <div className="flex justify-between border-b border-[var(--studio-border)] pb-2.5">
                  <span className="font-mono uppercase text-[var(--studio-muted)]">Client</span>
                  <span className="font-semibold text-[var(--studio-text)]">{project.client}</span>
                </div>
                <div className="flex justify-between border-b border-[var(--studio-border)] pb-2.5">
                  <span className="font-mono uppercase text-[var(--studio-muted)]">Role</span>
                  <span className="font-semibold text-[var(--studio-text)] text-right">
                    {project.role}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-mono uppercase text-[var(--studio-muted)]">Year</span>
                  <span className="font-mono text-[#0891B2] dark:text-[#22D3EE]">{project.year}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
          <CaseStudyGallery
            frames={galleryFrames}
            projectTitle={project.title}
            videoUrl={project.videoUrl}
            mockupVideoUrl={project.mockupVideoUrl}
          />

          {project.printSpecs && (
            <div className="rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] pb-4">
                <div className="flex items-center gap-2.5">
                  <Cylinder className="h-5 w-5 text-[#F59E0B]" />
                  <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[var(--studio-text)]">
                    Print &amp; Rotogravure Specifications
                  </h2>
                </div>
                <Badge variant="cyan" className="font-mono text-[11px]">
                  Production Verified
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-4">
                  <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                    Process
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[var(--studio-text)]">
                    {project.printSpecs.process}
                  </div>
                </div>
                <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-4">
                  <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                    Substrate
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[var(--studio-text)]">
                    {project.printSpecs.substrate}
                  </div>
                </div>
                {project.printSpecs.cylinderRepeat && (
                  <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-4">
                    <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                      Cylinder Repeat
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-[var(--studio-text)]">
                      {project.printSpecs.cylinderRepeat}
                    </div>
                  </div>
                )}
                {project.printSpecs.finish && (
                  <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-4">
                    <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                      Finish
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-[var(--studio-text)]">
                      {project.printSpecs.finish}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--studio-border)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--studio-muted)] mr-2">
                  <Palette className="h-3.5 w-3.5 text-[#06B6D4]" />
                  Inks:
                </span>
                {project.printSpecs.colors.map((ink) => (
                  <Badge key={ink} variant="muted" className="font-mono text-[11px]">
                    {ink}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#0891B2] dark:text-[#22D3EE]">
                <Layers className="h-4 w-4" />
                Challenge
              </div>
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[var(--studio-text)]">
                Shelf &amp; Press Constraints
              </h3>
              <p className="text-sm leading-relaxed text-[var(--studio-muted)]">
                {project.challenge || project.summary}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#D97706] dark:text-[#FCD34D]">
                <Sparkles className="h-4 w-4" />
                Solution
              </div>
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[var(--studio-text)]">
                Modular Separation
              </h3>
              <p className="text-sm leading-relaxed text-[var(--studio-muted)]">
                {project.solution || project.conceptNote || project.summary}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-[#F59E0B]/35 bg-[var(--studio-surface)] p-6 space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#D97706] dark:text-[#FCD34D]">
                Deliverables
              </div>
              <ul className="space-y-2.5 text-sm text-[var(--studio-text)]">
                {(project.deliverables.length > 0
                  ? project.deliverables
                  : project.tags
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--studio-muted)]">
                Next Case Study
              </span>
              <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[var(--studio-text)] mt-1">
                {nextProject.title}
              </h3>
              <p className="text-sm text-[var(--studio-muted)]">{nextProject.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" asChild>
                <Link href="/#contact">Inquire About Similar Work</Link>
              </Button>
              <Button asChild>
                <Link href={`/work/${nextProject.slug}`}>
                  Next Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer profile={profile} />
      <WhatsAppFloatingButton
        whatsapp={profile.whatsapp}
        designerName={profile.name}
      />
    </div>
  );
}
