"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cylinder,
  Layers,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  editorialTap,
} from "@/lib/motion";
import type { PortfolioProjectDTO, ProfileDTO } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileDTO;
  projects: PortfolioProjectDTO[];
}

const FALLBACK_SPECIALTIES = [
  {
    name: "Rotogravure Pre-Press & Color Separation",
    note: "6–10 color separations, white choke masks & cylinder repeat math",
    category: "craft" as const,
  },
  {
    name: "Flexible Pouches & Laminates",
    note: "Stand-up pouches, MET-PET/BOPP structures & fin-seal clearances",
    category: "craft" as const,
  },
  {
    name: "Labels, Boxes & Brand Identity",
    note: "Die-cut sleeves, retail shelf consistency & vector keylines",
    category: "software" as const,
  },
];

export function HeroSection({ profile, projects }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const featured = projects.filter((p) => p.featured).slice(0, 5);
  const slides = featured.length > 0 ? featured : projects.slice(0, 4);

  const skillItems = useMemo(() => {
    if (profile.skills && profile.skills.length > 0) {
      return profile.skills.map((skill) => ({
        name: skill.name,
        note: skill.note,
        category: skill.category,
      }));
    }
    return FALLBACK_SPECIALTIES;
  }, [profile.skills]);

  // Single master clock keeps Hero specialties strip and Showcase carousel synchronized
  const [cycleTick, setCycleTick] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeIdx = slides.length > 0 ? cycleTick % slides.length : 0;
  const activeSkillIdx =
    skillItems.length > 0 ? cycleTick % skillItems.length : 0;

  const activeSlide = slides[activeIdx] ?? slides[0];
  const activeSkill = skillItems[activeSkillIdx] ?? skillItems[0];

  const handleStepCycle = (delta: 1 | -1) => {
    setCycleTick((prev) => {
      if (delta === 1) return prev + 1;
      const stepSpan = Math.max(slides.length, skillItems.length, 1);
      return prev > 0 ? prev - 1 : stepSpan - 1;
    });
  };

  const handleSelectSlide = (targetIdx: number) => {
    if (slides.length <= 1) return;
    const delta = (targetIdx - activeIdx + slides.length) % slides.length;
    setCycleTick((prev) => prev + (delta === 0 ? slides.length : delta));
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopMotion:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.desktopMotion) return;
        if (parallaxCardRef.current && sectionRef.current) {
          gsap.to(parallaxCardRef.current, {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.75,
            },
          });
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    if (slides.length <= 1 && skillItems.length <= 1) return;

    const id = window.setInterval(() => {
      setCycleTick((prev) => prev + 1);
    }, EDITORIAL_DURATIONS.heroCycleMs);

    return () => window.clearInterval(id);
  }, [paused, prefersReducedMotion, slides.length, skillItems.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--studio-bg)] bg-studio-grain border-b border-[var(--studio-border)] transition-colors"
    >
      {/* Ambient Studio Print Glows (static under reduced motion, gentle low-cost opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-4%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, #F59E0B 0%, rgba(245,158,11,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-[-6%] h-[380px] w-[380px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, #06B6D4 0%, rgba(6,182,212,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cmyk-grid opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Editorial Typography, Synchronized Skill Reveal & Packaging Positioning */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.01, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: EDITORIAL_DURATIONS.base, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: EDITORIAL_DURATIONS.base,
                delay: 0.04,
                ease: EDITORIAL_EASE,
              }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <Badge
                variant="default"
                className="py-1.5 px-3.5 font-mono text-[11px]"
              >
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
                </span>
                {profile.availability}
              </Badge>
              <Badge
                variant="cyan"
                className="py-1.5 px-3 font-mono text-[11px]"
              >
                {profile.experienceYears}+ Years • {profile.location}
              </Badge>
            </motion.div>

            {/* CMYK Registration Eyebrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.01, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: EDITORIAL_DURATIONS.base,
                delay: 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--studio-muted)]"
            >
              <span className="font-bold text-[#06B6D4]">C</span>
              <span>Rotogravure</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F43F5E]" />
              <span>Flexible Packaging</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              <span>Labels &amp; Brand Identity</span>
            </motion.div>

            {/* High-Contrast Editorial Serif Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: EDITORIAL_DURATIONS.slow,
                delay: 0.12,
                ease: EDITORIAL_EASE,
              }}
              className="max-w-[17ch] font-[family-name:var(--font-serif)] text-[2.9rem] font-normal tracking-[-0.015em] text-[var(--studio-text)] sm:text-[3.85rem] lg:text-[4.4rem] leading-[1.02]"
            >
              Packaging crafted for the{" "}
              <em className="relative inline-block italic text-[#D97706] dark:text-[#FCD34D]">
                press cylinder
                <motion.svg
                  viewBox="0 0 240 16"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full h-3"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 11 C 65 3, 165 3, 237 11"
                    stroke="#06B6D4"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.35,
                      ease: EDITORIAL_EASE,
                    }}
                  />
                </motion.svg>
              </em>{" "}
              &amp; built to win the shelf.
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: EDITORIAL_DURATIONS.base,
                delay: 0.16,
                ease: EDITORIAL_EASE,
              }}
              className="max-w-xl text-base leading-relaxed text-[var(--studio-muted)] sm:text-[17px]"
            >
              {profile.tagline}
            </motion.p>

            {/* Synchronized Specialty Type/Reveal Bar (Locked to Showcase Carousel Tick, Fixed-Height = Zero CLS) */}
            {activeSkill && (
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0.01, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: EDITORIAL_DURATIONS.base,
                  delay: 0.2,
                  ease: EDITORIAL_EASE,
                }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="max-w-xl overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)]/85 px-4 py-3 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                    <span>
                      {activeSkill.category === "craft"
                        ? "Print Craft Specialty"
                        : "Production Toolset"}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tabular-nums text-[var(--studio-muted)]">
                    {String(activeSkillIdx + 1).padStart(2, "0")}/
                    {String(skillItems.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Fixed-height single-line masked reveal container avoids layout shift */}
                <div className="mt-1.5 h-11 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeSkillIdx}-${activeSkill.name}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 0.01,
                              y: 6,
                              clipPath: "inset(0 100% 0 0)",
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        clipPath: "inset(0 0% 0 0)",
                      }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0.01 }
                          : { opacity: 0.01, y: -5 }
                      }
                      transition={{
                        duration: EDITORIAL_DURATIONS.base,
                        ease: EDITORIAL_EASE,
                      }}
                      className="space-y-0.5"
                    >
                      <div className="truncate font-[family-name:var(--font-syne)] text-sm sm:text-[15px] font-bold text-[#D97706] dark:text-[#FCD34D]">
                        {activeSkill.name}
                      </div>
                      <div className="truncate text-xs text-[var(--studio-muted)]">
                        {activeSkill.note}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Synced Subtle Progress Hairline */}
                <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--studio-border)]">
                  {!prefersReducedMotion && !paused ? (
                    <motion.div
                      key={`hero-sync-${cycleTick}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: EDITORIAL_DURATIONS.heroCycleMs / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="h-full w-full bg-gradient-to-r from-[#06B6D4] via-[#F59E0B] to-[#FCD34D]"
                    />
                  ) : (
                    <div
                      className="h-full bg-gradient-to-r from-[#06B6D4] to-[#F59E0B]"
                      style={{
                        width: `${((activeSkillIdx + 1) / skillItems.length) * 100}%`,
                      }}
                    />
                  )}
                </div>
              </motion.div>
            )}

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: EDITORIAL_DURATIONS.base,
                delay: 0.24,
                ease: EDITORIAL_EASE,
              }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button
                size="lg"
                onClick={() => scrollTo("work")}
                className="active:scale-[0.985]"
              >
                Explore Packaging Work
                <ArrowDownRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollTo("contact")}
                className="active:scale-[0.985]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4 text-[#06B6D4]" />
              </Button>
            </motion.div>

            {/* Vibrant Stats Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: EDITORIAL_DURATIONS.base,
                delay: 0.28,
                ease: EDITORIAL_EASE,
              }}
              className="grid grid-cols-3 gap-4 border-t border-[var(--studio-border)] pt-6 max-w-xl tabular-nums"
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{
                  duration: EDITORIAL_DURATIONS.fast,
                  ease: EDITORIAL_EASE,
                }}
              >
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#D97706] dark:text-[#FCD34D]">
                  {profile.experienceYears}+ Yrs
                </div>
                <div className="mt-1 text-xs text-[var(--studio-muted)]">
                  Rotogravure &amp; Print
                </div>
              </motion.div>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{
                  duration: EDITORIAL_DURATIONS.fast,
                  ease: EDITORIAL_EASE,
                }}
              >
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#E11D48] dark:text-[#FB7185]">
                  120+ SKUs
                </div>
                <div className="mt-1 text-xs text-[var(--studio-muted)]">
                  Pouches &amp; Labels
                </div>
              </motion.div>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{
                  duration: EDITORIAL_DURATIONS.fast,
                  ease: EDITORIAL_EASE,
                }}
              >
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#0891B2] dark:text-[#22D3EE]">
                  1-10 Color
                </div>
                <div className="mt-1 text-xs text-[var(--studio-muted)]">
                  Cylinder Separations
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Synchronized Product / Packaging Showcase Carousel (Grounded Editorial Frame) */}
          <div ref={parallaxCardRef} className="lg:col-span-5">
            {activeSlide && (
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0.01, y: 16 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: EDITORIAL_DURATIONS.slow,
                  delay: 0.14,
                  ease: EDITORIAL_EASE,
                }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="relative rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4 shadow-2xl"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--studio-muted)] tabular-nums">
                    <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>Packaging Showcase</span>
                    <span className="opacity-30">•</span>
                    <span className="text-[var(--studio-text)] font-semibold">
                      0{activeIdx + 1}/0{slides.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : editorialTap}
                      onClick={() => handleStepCycle(-1)}
                      aria-label="Previous project"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : editorialTap}
                      onClick={() => handleStepCycle(1)}
                      aria-label="Next project"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-bg)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0.01, x: 14 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0.01 }
                          : { opacity: 0.01, x: -14 }
                      }
                      transition={{
                        duration: EDITORIAL_DURATIONS.base,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Link
                        href={`/work/${activeSlide.slug}`}
                        className="group block"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--studio-elevated)]">
                          <img
                            src={
                              activeSlide.mockupImage ||
                              "/artworks/aroma-gold-mockup.svg"
                            }
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src =
                                "/artworks/aroma-gold-mockup.svg";
                            }}
                            alt={activeSlide.title}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                          />
                          <Badge
                            variant="default"
                            className="absolute left-3 top-3 bg-[var(--studio-surface)]/90 font-mono text-[10px] backdrop-blur-md"
                          >
                            {activeSlide.category}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between gap-3 border-t border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 py-3.5">
                          <div className="min-w-0">
                            <p className="truncate font-[family-name:var(--font-syne)] text-sm font-bold text-[var(--studio-text)] group-hover:text-[#F59E0B] transition-colors">
                              {activeSlide.title}
                            </p>
                            <p className="truncate font-mono text-[11px] text-[var(--studio-muted)]">
                              {activeSlide.printSpecs?.process ??
                                activeSlide.subtitle}
                            </p>
                          </div>
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Substrate + Synced Dots */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 text-xs text-[var(--studio-muted)] min-w-0">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                    <span className="truncate font-mono text-[11px]">
                      {activeSlide.printSpecs?.substrate ?? activeSlide.client}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSelectSlide(idx)}
                        aria-label={`Select ${s.title}`}
                        className={`h-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                          idx === activeIdx
                            ? "w-7 bg-gradient-to-r from-[#F59E0B] to-[#FCD34D]"
                            : "w-2 bg-[var(--studio-border)] hover:bg-[#F59E0B]/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-3 py-2 font-mono text-[11px] text-[var(--studio-muted)]">
                  <span className="flex items-center gap-1.5">
                    <Cylinder className="h-3.5 w-3.5 text-[#F59E0B]" />
                    Pre-Press &amp; Cylinder Ready
                  </span>
                  <Link
                    href={`/work/${activeSlide.slug}`}
                    className="font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:underline"
                  >
                    Case Study →
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Print Discipline Marquee (respects prefers-reduced-motion) */}
      <div className="relative z-10 overflow-hidden border-t border-[var(--studio-border)] bg-[var(--studio-surface)] py-3">
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap font-mono text-xs uppercase tracking-[0.28em] text-[var(--studio-muted)]"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-6">
              <span className="font-semibold text-[#D97706] dark:text-[#FCD34D]">
                Rotogravure Prepress
              </span>
              <span className="text-[#06B6D4]">•</span>
              <span>Flexible Pouches</span>
              <span className="text-[#F43F5E]">•</span>
              <span>FMCG Labels</span>
              <span className="text-[#06B6D4]">•</span>
              <span>Brand Identity</span>
              <span className="text-[#F59E0B]">•</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
