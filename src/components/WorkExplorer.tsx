"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Expand,
  FileSpreadsheet,
  Grid2x2,
  Layers,
  Package,
} from "lucide-react";
import { WORK_CATEGORIES } from "@/data/categories";
import { PROJECTS } from "@/data/projects";
import type { PortfolioProject } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { VisualLightbox } from "@/components/VisualLightbox";
import { cn } from "@/lib/utils";

interface WorkExplorerProps {
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
}

export function WorkExplorer({
  activeCategory,
  onSelectCategory,
}: WorkExplorerProps) {
  const [selectedVisual, setSelectedVisual] =
    useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const caseStudies = useMemo(
    () => filteredProjects.filter((p) => p.displayMode === "case-study"),
    [filteredProjects]
  );

  const visualItems = useMemo(
    () => filteredProjects.filter((p) => p.displayMode === "visual-item"),
    [filteredProjects]
  );

  const activeCategoryMeta = WORK_CATEGORIES.find(
    (c) => c.slug === activeCategory
  );

  const countForCategory = (slug: string) =>
    slug === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === slug).length;

  return (
    <section
      id="work"
      className="relative bg-paper-warm bg-paper-grain text-ink-charcoal border-b border-paper-border"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-ink-charcoal/15 bg-white px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-charcoal">
              <span className="h-2 w-2 rounded-full bg-palette-cobalt" />
              Selected Archive • Dual-Mode Showcase
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-ink-charcoal sm:text-4xl lg:text-5xl">
              Packaging Systems &amp; Visual Marks
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {activeCategoryMeta?.description}
            </p>
          </div>

          {/* Mode Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-charcoal/12 bg-white px-3 py-1.5 font-medium text-ink-charcoal">
              <FileSpreadsheet className="h-3.5 w-3.5 text-palette-cobalt" />
              Case Studies → Dedicated Print Breakdown
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-charcoal/12 bg-white px-3 py-1.5 font-medium text-ink-charcoal">
              <Grid2x2 className="h-3.5 w-3.5 text-palette-teal" />
              Visual Grid → Interactive Lightbox
            </span>
          </div>
        </div>

        {/* Category Filter Bar (Synced with Navbar Work Dropdown) */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-paper-border py-4">
          {WORK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.slug;
            const count = countForCategory(category.slug);
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.slug)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                  isActive
                    ? "bg-ink-charcoal text-palette-lime shadow-sm"
                    : "bg-white text-ink-charcoal border border-ink-charcoal/12 hover:border-palette-cobalt hover:text-palette-cobalt"
                )}
              >
                <span>{category.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-paper-warm text-ink-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* MODE 1: FULL CASE STUDY GRID */}
        {caseStudies.length > 0 && (
          <div className="mt-12 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Package className="h-4 w-4 text-palette-cobalt" />
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-ink-charcoal">
                  Production Case Studies
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-muted">
                {caseStudies.length} project{caseStudies.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {caseStudies.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-ink-charcoal/12 bg-paper-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative block overflow-hidden bg-paper-warm"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden">
                      <img
                        src={project.mockupImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <Badge
                        variant="paperLime"
                        className="backdrop-blur-md font-mono text-[11px] font-semibold"
                      >
                        Case Study
                      </Badge>
                      {project.printSpecs?.skuCount && (
                        <Badge
                          variant="paper"
                          className="font-mono text-[11px]"
                        >
                          {project.printSpecs.skuCount} SKUs
                        </Badge>
                      )}
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                        <span>{project.client}</span>
                        <span>{project.year}</span>
                      </div>

                      <Link href={`/work/${project.slug}`}>
                        <h4 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-ink-charcoal transition-colors group-hover:text-palette-cobalt">
                          {project.title}
                        </h4>
                      </Link>

                      <p className="text-sm font-medium text-palette-teal">
                        {project.subtitle}
                      </p>

                      <p className="text-sm leading-relaxed text-ink-muted line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 space-y-4 border-t border-paper-border pt-4">
                      {project.printSpecs && (
                        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-charcoal bg-paper-warm rounded-xl px-3 py-2">
                          <Layers className="h-3.5 w-3.5 shrink-0 text-palette-cobalt" />
                          <span className="truncate">
                            {project.printSpecs.process} •{" "}
                            {project.printSpecs.substrate}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-ink-charcoal/12 bg-paper-warm px-2.5 py-0.5 text-[11px] font-medium text-ink-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink-charcoal px-4 py-2 text-xs font-semibold text-palette-lime transition-colors hover:bg-palette-cobalt hover:text-white"
                        >
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* MODE 2: VISUAL COLLECTION / BENTO LIGHTBOX GRID */}
        {visualItems.length > 0 && (
          <div className="mt-16 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Grid2x2 className="h-4 w-4 text-palette-teal" />
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-ink-charcoal">
                  Visual Collection — Logos, Labels &amp; Print Specimens
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-muted">
                Click any tile to open Lightbox (Zoom + Mockup/Artwork toggle)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 grid-flow-dense">
              {visualItems.map((item, idx) => {
                const spanClass =
                  item.aspect === "landscape"
                    ? "sm:col-span-2 lg:col-span-2"
                    : item.aspect === "portrait"
                      ? "row-span-1"
                      : "";

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedVisual(item)}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className={cn(
                      "group relative flex flex-col overflow-hidden rounded-3xl border border-ink-charcoal/12 bg-paper-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-palette-cobalt",
                      spanClass
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-paper-warm",
                        item.aspect === "landscape"
                          ? "aspect-[16/9]"
                          : item.aspect === "portrait"
                            ? "aspect-[4/4.3]"
                            : "aspect-[4/3]"
                      )}
                    >
                      <img
                        src={item.mockupImage}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink-charcoal/85 text-palette-lime opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-paper-border bg-paper-white px-5 py-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{
                              backgroundColor: item.accentColor ?? "#3395C1",
                            }}
                          />
                          <h4 className="truncate font-[family-name:var(--font-syne)] text-base font-bold text-ink-charcoal group-hover:text-palette-cobalt">
                            {item.title}
                          </h4>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-ink-muted">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-ink-charcoal/12 bg-paper-warm px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-ink-charcoal">
                        Inspect
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Lightbox Modal */}
      <VisualLightbox
        key={selectedVisual?.id ?? "empty"}
        item={selectedVisual}
        items={visualItems}
        onClose={() => setSelectedVisual(null)}
        onSelectItem={(next) => setSelectedVisual(next)}
      />
    </section>
  );
}
