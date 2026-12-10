"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Expand,
  FileSpreadsheet,
  Film,
  Grid2x2,
  Layers,
} from "lucide-react";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
  EDITORIAL_VIEWPORT,
  editorialCardHover,
  editorialTap,
} from "@/lib/motion";
import {
  PROJECT_CATEGORIES,
  type PortfolioProjectDTO,
  type ProjectCategory,
} from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { VisualLightbox } from "@/components/VisualLightbox";
import { cn } from "@/lib/utils";

interface WorkExplorerProps {
  projects: PortfolioProjectDTO[];
  activeCategory: "All" | ProjectCategory;
  onSelectCategory: (cat: "All" | ProjectCategory) => void;
}

export function WorkExplorer({
  projects,
  activeCategory,
  onSelectCategory,
}: WorkExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedVisual, setSelectedVisual] =
    useState<PortfolioProjectDTO | null>(null);

  const tabs: ("All" | ProjectCategory)[] = ["All", ...PROJECT_CATEGORIES];

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const visualItems = useMemo(
    () => filtered.filter((p) => p.displayMode === "visual-item"),
    [filtered]
  );

  const countFor = (cat: "All" | ProjectCategory) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <section
      id="work"
      className="relative bg-[var(--studio-bg)] border-b border-[var(--studio-border)] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={EDITORIAL_VIEWPORT}
          transition={{ duration: EDITORIAL_DURATIONS.base, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl space-y-3">
            <Badge variant="cyan" className="font-mono text-[11px] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
              Curated Portfolio Archive
            </Badge>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight text-[var(--studio-text)] sm:text-5xl">
              Selected{" "}
              <em className="italic text-[#D97706] dark:text-[#FCD34D]">
                Packaging, Labels
              </em>{" "}
              &amp; Brand Systems
            </h2>
            <p className="text-sm sm:text-base text-[var(--studio-muted)] leading-relaxed">
              Filter by discipline. Case studies open full print-spec &amp;
              dieline breakdowns; visual items open an interactive zoom,
              artwork, and optional video mockup lightbox.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--studio-text)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3.5 py-1.5">
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#F59E0B]" />
              Case Study → Print Specs
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3.5 py-1.5">
              <Grid2x2 className="h-3.5 w-3.5 text-[#06B6D4]" />
              Visual Item → Zoom Lightbox
            </span>
          </div>
        </motion.div>

        {/* Animated Category Filter Tabs with layoutId */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-[var(--studio-border)] py-4">
          {tabs.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "text-[#0D0E12]"
                    : "text-[var(--studio-muted)] hover:text-[var(--studio-text)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="workCategoryPill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : EDITORIAL_SPRING
                    }
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FCD34D]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={cn(
                    "relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                    isActive
                      ? "bg-[#0D0E12]/15 text-[#0D0E12]"
                      : "bg-[var(--studio-elevated)] text-[var(--studio-muted)]"
                  )}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isCaseStudy = project.displayMode === "case-study";

              return (
                <motion.article
                  layout={!prefersReducedMotion}
                  key={project.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0.01, y: 14, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0.01, scale: 0.97 }
                  }
                  transition={{
                    duration: EDITORIAL_DURATIONS.fast,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.035, 0.2),
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={
                    prefersReducedMotion ? undefined : editorialCardHover
                  }
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] shadow-lg transition-colors hover:border-[#F59E0B]/60"
                >
                  {isCaseStudy ? (
                    <Link
                      href={`/work/${project.slug}`}
                      className="relative block overflow-hidden bg-[var(--studio-elevated)]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden">
                        <img
                          src={project.mockupImage || "/artworks/aroma-gold-mockup.svg"}
                          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/artworks/aroma-gold-mockup.svg"; }}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                        />
                      </div>
                      <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant="default"
                          className="bg-[var(--studio-surface)]/90 font-mono text-[10px] backdrop-blur-md"
                        >
                          Case Study
                        </Badge>
                        {project.printSpecs?.skuCount && (
                          <Badge
                            variant="cyan"
                            className="bg-[var(--studio-surface)]/90 font-mono text-[10px] backdrop-blur-md"
                          >
                            {project.printSpecs.skuCount} SKUs
                          </Badge>
                        )}
                        {(project.videoUrl || project.mockupVideoUrl) && (
                          <Badge
                            variant="coral"
                            className="bg-[var(--studio-surface)]/90 font-mono text-[10px] backdrop-blur-md"
                          >
                            <Film className="h-3 w-3" />
                            MP4
                          </Badge>
                        )}
                      </div>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedVisual(project)}
                      className="relative block w-full overflow-hidden bg-[var(--studio-elevated)] text-left cursor-pointer"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden">
                        <img
                          src={project.mockupImage || "/artworks/aroma-gold-mockup.svg"}
                          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/artworks/aroma-gold-mockup.svg"; }}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                        />
                      </div>
                      <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
                        <Badge
                          variant="cyan"
                          className="bg-[var(--studio-surface)]/90 font-mono text-[10px] backdrop-blur-md"
                        >
                          Visual Specimen
                        </Badge>
                        {(project.videoUrl || project.mockupVideoUrl) && (
                          <Badge
                            variant="coral"
                            className="bg-[var(--studio-surface)]/90 font-mono text-[10px] backdrop-blur-md"
                          >
                            <Film className="h-3 w-3" />
                            MP4
                          </Badge>
                        )}
                      </div>
                      <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--studio-surface)]/90 text-[#F59E0B] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--studio-muted)]">
                        <span className="truncate">{project.client}</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[var(--studio-text)] group-hover:text-[#F59E0B] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                        {project.category}
                      </p>

                      <p className="text-sm text-[var(--studio-muted)] line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-[var(--studio-border)] pt-3.5">
                      {project.printSpecs && (
                        <div className="flex items-center gap-2 rounded-xl bg-[var(--studio-elevated)] px-3 py-2 font-mono text-[11px] text-[var(--studio-text)]">
                          <Layers className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                          <span className="truncate">
                            {project.printSpecs.process}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 py-0.5 text-[10px] font-mono text-[var(--studio-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {isCaseStudy ? (
                          <motion.div
                            whileTap={
                              prefersReducedMotion ? undefined : editorialTap
                            }
                            className="shrink-0"
                          >
                            <Link
                              href={`/work/${project.slug}`}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] px-3.5 py-1.5 text-xs font-bold text-[#0D0E12] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                            >
                              Case Study
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </motion.div>
                        ) : (
                          <motion.button
                            type="button"
                            whileTap={
                              prefersReducedMotion ? undefined : editorialTap
                            }
                            onClick={() => setSelectedVisual(project)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#06B6D4]/45 bg-[#06B6D4]/12 px-3.5 py-1.5 text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE] transition-colors hover:bg-[#06B6D4] hover:text-[#0D0E12] cursor-pointer"
                          >
                            Inspect
                            <Expand className="h-3 w-3" />
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <VisualLightbox
        key={selectedVisual?.id ?? "closed"}
        item={selectedVisual}
        items={visualItems.length > 0 ? visualItems : filtered}
        onClose={() => setSelectedVisual(null)}
        onSelectItem={(next) => setSelectedVisual(next)}
      />
    </section>
  );
}
