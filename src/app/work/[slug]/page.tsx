import React, { Suspense } from "react";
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
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getCategoryBySlug } from "@/data/categories";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CaseStudyGallery } from "@/components/CaseStudyGallery";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found — Pulak Soren" };
  }
  return {
    title: `${project.title} — Pulak Soren Portfolio`,
    description: project.summary,
  };
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const category = getCategoryBySlug(project.category);
  const caseStudies = PROJECTS.filter((p) => p.displayMode === "case-study");
  const currentIdx = caseStudies.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIdx >= 0
      ? caseStudies[(currentIdx + 1) % caseStudies.length]
      : caseStudies[0];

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
    <>
      <Navbar activeCategory={project.category} />

      <main className="flex-1">
        {/* Dark Charcoal Case Study Hero */}
        <section className="relative overflow-hidden bg-canvas-dark bg-print-grain border-b border-white/10">
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <Link
              href={`/?category=${encodeURIComponent(project.category)}#work`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-canvas-elevated px-4 py-1.5 text-xs font-medium text-ink-silver transition-colors hover:border-palette-lime hover:text-palette-lime"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {category?.label ?? "All Work"}
            </Link>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default" className="font-mono text-[11px]">
                    {category?.label ?? project.category}
                  </Badge>
                  <Badge variant="teal" className="font-mono text-[11px]">
                    {project.year}
                  </Badge>
                  {project.printSpecs?.skuCount && (
                    <Badge variant="cobalt" className="font-mono text-[11px]">
                      {project.printSpecs.skuCount} SKUs
                    </Badge>
                  )}
                </div>

                <h1 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-ink-silver sm:text-5xl">
                  {project.title}
                </h1>

                <p className="text-base sm:text-lg font-medium text-palette-lime">
                  {project.subtitle}
                </p>

                <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-ink-slate">
                  {project.summary}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-white/12 bg-canvas-charcoal p-5 space-y-3 text-xs">
                <div className="flex justify-between border-b border-white/10 pb-2.5">
                  <span className="font-mono uppercase text-ink-slate">Client</span>
                  <span className="font-semibold text-white">{project.client}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2.5">
                  <span className="font-mono uppercase text-ink-slate">Role</span>
                  <span className="font-semibold text-white text-right">
                    {project.role}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-mono uppercase text-ink-slate">Year</span>
                  <span className="font-mono text-palette-lime">{project.year}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Warm Paper Gallery + Print Specs + Challenge/Solution */}
        <section className="bg-paper-warm bg-paper-grain text-ink-charcoal">
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-14">
            {/* Interactive Mockup & Dieline Gallery */}
            <CaseStudyGallery
              frames={galleryFrames}
              projectTitle={project.title}
            />

            {/* Print & Rotogravure Technical Spec Matrix */}
            {project.printSpecs && (
              <div className="rounded-3xl border border-ink-charcoal/12 bg-paper-white p-6 sm:p-8 shadow-sm">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-paper-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <Cylinder className="h-5 w-5 text-palette-cobalt" />
                    <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-ink-charcoal">
                      Print &amp; Rotogravure Specifications
                    </h2>
                  </div>
                  <Badge variant="paperAccent" className="font-mono text-[11px]">
                    Production Verified
                  </Badge>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-paper-border bg-paper-warm p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Print Process
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-ink-charcoal">
                      {project.printSpecs.process}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-paper-border bg-paper-warm p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Substrate Structure
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-ink-charcoal">
                      {project.printSpecs.substrate}
                    </div>
                  </div>

                  {project.printSpecs.cylinderRepeat && (
                    <div className="rounded-2xl border border-paper-border bg-paper-warm p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Cylinder Repeat
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-ink-charcoal">
                        {project.printSpecs.cylinderRepeat}
                      </div>
                    </div>
                  )}

                  {project.printSpecs.finish && (
                    <div className="rounded-2xl border border-paper-border bg-paper-warm p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Surface Finish
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-ink-charcoal">
                        {project.printSpecs.finish}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-paper-border pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-charcoal mr-2">
                    <Palette className="h-3.5 w-3.5 text-palette-cobalt" />
                    Ink Channels:
                  </span>
                  {project.printSpecs.colors.map((ink) => (
                    <Badge key={ink} variant="paper" className="font-mono text-[11px]">
                      {ink}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Challenge, Solution & Deliverables */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4 rounded-3xl border border-ink-charcoal/12 bg-paper-white p-6 sm:p-7 space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-palette-cobalt">
                  <Layers className="h-4 w-4" />
                  The Challenge
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-ink-charcoal">
                  Shelf &amp; Press Constraints
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {project.challenge ?? project.summary}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-3xl border border-ink-charcoal/12 bg-paper-white p-6 sm:p-7 space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-palette-teal">
                  <Sparkles className="h-4 w-4" />
                  The Solution
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-ink-charcoal">
                  Modular Artwork &amp; Separation
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {project.solution ?? project.conceptNote ?? project.summary}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-3xl border border-ink-charcoal/12 bg-ink-charcoal p-6 sm:p-7 text-ink-silver space-y-4">
                <div className="font-mono text-xs uppercase tracking-widest text-palette-lime">
                  Production Deliverables
                </div>
                <ul className="space-y-2.5 text-sm">
                  {(project.deliverables ?? project.tags).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-palette-lime mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Next Case Study & Hire CTA */}
            <div className="flex flex-col gap-6 rounded-3xl border border-ink-charcoal/15 bg-paper-white p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Next Case Study
                </span>
                <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-ink-charcoal mt-1">
                  {nextProject.title}
                </h3>
                <p className="text-sm text-ink-muted">{nextProject.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="paperOutline" asChild>
                  <Link href="/#contact">Inquire About Similar Work</Link>
                </Button>
                <Button variant="paper" asChild>
                  <Link href={`/work/${nextProject.slug}`}>
                    Next Case Study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-canvas-dark font-mono text-sm text-ink-slate">
            Loading Case Study...
          </div>
        }
      >
        <CaseStudyContent params={params} />
      </Suspense>
    </div>
  );
}

