"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/data/projects";
import { DESIGNER_PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTOPLAY_INTERVAL_MS = 4800;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: HERO_EASE,
    },
  },
};

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 22 : -22,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: HERO_EASE,
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -22 : 22,
    scale: 0.985,
    transition: {
      duration: 0.35,
      ease: HERO_EASE,
    },
  }),
};

export function HeroSection() {
  const featuredProjects = PROJECTS.filter(
    (p) => p.displayMode === "case-study"
  ).slice(0, 5);

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = featuredProjects.length;
  const activeProject = featuredProjects[activeIdx] ?? featuredProjects[0];

  const goToSlide = useCallback(
    (nextIdx: number, dir?: number) => {
      if (totalSlides === 0) return;
      const wrapped = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
      setDirection(dir ?? (wrapped >= activeIdx ? 1 : -1));
      setActiveIdx(wrapped);
    },
    [activeIdx, totalSlides]
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeIdx - 1, -1);
  }, [activeIdx, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeIdx + 1, 1);
  }, [activeIdx, goToSlide]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0D0E] bg-print-grain border-b border-white/10">
      {/* Subtle monochrome + chartreuse ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 right-[-8%] h-[480px] w-[480px] rounded-full opacity-[0.1] blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, #C8E64B 0%, rgba(200, 230, 75, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cylinder-grid opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Typography, Staggered Entrance & Chartreuse CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            {/* Status + Experience Pill */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              <Badge
                variant="electric"
                className="py-1.5 px-3.5 font-mono text-[11px] border-[#C8E64B]/40 bg-[#C8E64B]/12 text-[#C8E64B]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8E64B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8E64B]" />
                </span>
                Available for Full-Time, Remote &amp; Packaging Projects
              </Badge>
              <Badge
                variant="darkMuted"
                className="py-1.5 px-3 font-mono text-[11px] border-white/12 bg-white/[0.04] text-[#EAECEF]"
              >
                {DESIGNER_PROFILE.experienceYears} Experience • Bangladesh
              </Badge>
            </motion.div>

            {/* Eyebrow Print Registration Label */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#8E959C]"
            >
              <span>Rotogravure</span>
              <span className="h-1 w-1 rounded-full bg-[#C8E64B]" />
              <span>Flexible Packaging</span>
              <span className="h-1 w-1 rounded-full bg-[#8E959C]/60" />
              <span>Visual Communication</span>
            </motion.div>

            {/* Expressive High-Contrast Editorial Serif Headline (3-4 tight lines) */}
            <motion.h1
              variants={itemVariants}
              className="max-w-[17ch] font-[family-name:var(--font-serif)] text-[2.85rem] font-normal tracking-[-0.015em] text-[#EAECEF] sm:text-[3.75rem] lg:text-[4.35rem] leading-[1.01]"
            >
              Packaging engineered for the{" "}
              <em className="italic text-[#C8E64B]">press cylinder</em> &amp;
              built to win the shelf.
            </motion.h1>

            {/* Subheadline in Plus Jakarta Sans */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl font-sans text-base leading-relaxed text-[#8E959C] sm:text-[17px]"
            >
              I&apos;m{" "}
              <strong className="font-semibold text-[#EAECEF]">
                Pulak Soren
              </strong>{" "}
              — a Rotogravure Graphic Designer and Print &amp; Packaging
              Specialist crafting{" "}
              <span className="font-medium text-[#EAECEF]">
                multi-SKU pouches
              </span>
              , laminated wrappers, die-cut labels, and resilient brand
              identities with zero-compromise{" "}
              <span className="font-medium text-[#C8E64B]">
                pre-press precision
              </span>
              .
            </motion.p>

            {/* Primary Chartreuse CTA (#C8E64B -> hover #D4EF5E) + Clean Dark Secondary CTA */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollTo("work")}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#C8E64B] px-7 font-sans text-sm font-bold text-[#0B0D0E] shadow-[0_6px_24px_-6px_rgba(200,230,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4EF5E] hover:shadow-[0_12px_30px_-6px_rgba(212,239,94,0.5)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8E64B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0E] cursor-pointer"
              >
                Explore Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#121516] px-7 font-sans text-sm font-semibold text-[#EAECEF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8E64B]/55 hover:bg-[#171B1D] hover:text-white active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8E64B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0E] cursor-pointer"
              >
                Hire / Inquire
                <ArrowUpRight className="h-4 w-4 text-[#C8E64B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Clean Monochrome + Chartreuse Stats Strip */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-xl"
            >
              <div>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-[2rem] leading-none text-[#C8E64B]">
                  10+ Yrs
                </div>
                <div className="mt-1.5 font-sans text-xs text-[#8E959C]">
                  Print &amp; Gravure Craft
                </div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-[2rem] leading-none text-[#EAECEF]">
                  120+ SKUs
                </div>
                <div className="mt-1.5 font-sans text-xs text-[#8E959C]">
                  Pouches, Wrappers &amp; Labels
                </div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-[2rem] leading-none text-[#EAECEF]">
                  6–9 Color
                </div>
                <div className="mt-1.5 font-sans text-xs text-[#8E959C]">
                  Cylinder Separations
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Featured Packaging Carousel (5 Slides) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: HERO_EASE }}
            className="lg:col-span-5"
          >
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Packaging Case Studies"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="relative rounded-3xl border border-white/12 bg-[#121516]/95 p-4 shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#C8E64B]/60"
            >
              {/* Top print-spec header bar + Prev/Next controls */}
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#8E959C]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C8E64B]" />
                  <span>Featured Print Case</span>
                  <span className="text-white/25">•</span>
                  <span className="text-[#EAECEF]">
                    {String(activeIdx + 1).padStart(2, "0")}/
                    {String(totalSlides).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {isPaused && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#8E959C]"
                      title="Auto-play paused"
                    >
                      <Pause className="h-2.5 w-2.5 text-[#C8E64B]" />
                      Paused
                    </span>
                  )}

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous featured project"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-[#171B1D] text-[#EAECEF] transition-colors hover:border-[#C8E64B]/60 hover:text-[#C8E64B] cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next featured project"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-[#171B1D] text-[#EAECEF] transition-colors hover:border-[#C8E64B]/60 hover:text-[#C8E64B] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Animated Slide Viewport */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-paper-warm">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeProject.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <Link
                      href={`/work/${activeProject.slug}`}
                      className="group block focus:outline-none"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-warm">
                        <img
                          src={activeProject.mockupImage}
                          alt={activeProject.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {activeProject.printSpecs?.skuCount && (
                          <span className="absolute left-3 top-3 rounded-full border border-ink-charcoal/15 bg-paper-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink-charcoal backdrop-blur-md">
                            {activeProject.printSpecs.skuCount} SKUs
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-paper-border bg-paper-white px-4 py-3 text-ink-charcoal">
                        <div className="min-w-0">
                          <p className="truncate font-sans text-sm font-bold tracking-tight text-ink-charcoal">
                            {activeProject.title}
                          </p>
                          <p className="truncate font-mono text-[11px] text-ink-muted">
                            {activeProject.printSpecs?.process ??
                              activeProject.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B0D0E] text-[#C8E64B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Substrate Spec + Pill Indicators */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 text-xs text-[#8E959C] min-w-0">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-[#8E959C]" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeProject.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: HERO_EASE }}
                      className="font-mono text-[11px] text-[#EAECEF]/85 truncate max-w-[220px]"
                    >
                      {activeProject.printSpecs?.substrate ??
                        activeProject.client}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Dot / Pill Indicators */}
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Choose featured slide"
                >
                  {featuredProjects.map((proj, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => goToSlide(idx)}
                        aria-label={`Slide ${idx + 1}: ${proj.title}`}
                        className={cn(
                          "h-2 rounded-full transition-all duration-300 cursor-pointer",
                          isActive
                            ? "w-7 bg-[#C8E64B]"
                            : "w-2 bg-white/20 hover:bg-white/45"
                        )}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Bottom Verification & Direct Case Study Link */}
              <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#0B0D0E]/85 px-3 py-2 font-mono text-[11px] text-[#8E959C]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C8E64B]" />
                  Cylinder &amp; Bleed Verified
                </span>
                <Link
                  href={`/work/${activeProject.slug}`}
                  className="font-semibold text-[#C8E64B] transition-colors hover:text-[#D4EF5E] hover:underline"
                >
                  View Case Study →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
