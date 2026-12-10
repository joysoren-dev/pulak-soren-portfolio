"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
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
import type { PortfolioProjectDTO, ProfileDTO } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileDTO;
  projects: PortfolioProjectDTO[];
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({ profile, projects }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxCardRef = useRef<HTMLDivElement>(null);

  const featured = projects.filter((p) => p.featured).slice(0, 5);
  const slides = featured.length > 0 ? featured : projects.slice(0, 4);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSlide = slides[activeIdx] ?? slides[0];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (parallaxCardRef.current && sectionRef.current) {
        gsap.to(parallaxCardRef.current, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--studio-bg)] bg-studio-grain border-b border-[var(--studio-border)] transition-colors"
    >
      {/* Vibrant Studio Print Auras (Amber Gold, Vivid Cyan, Warm Coral) */}
      <motion.div
        animate={{ x: [0, 24, -14, 0], y: [0, -16, 14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-4%] h-[440px] w-[440px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, #F59E0B 0%, rgba(245,158,11,0) 70%)",
        }}
      />
      <motion.div
        animate={{ x: [0, -20, 14, 0], y: [0, 20, -14, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-[-6%] h-[400px] w-[400px] rounded-full opacity-15 blur-[130px]"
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
          {/* Left: Kinetic Typography & Packaging Positioning (No Portrait Here) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <Badge
                variant="default"
                className="py-1.5 px-3.5 font-mono text-[11px]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
                </span>
                {profile.availability}
              </Badge>
              <Badge variant="cyan" className="py-1.5 px-3 font-mono text-[11px]">
                {profile.experienceYears}+ Years • {profile.location}
              </Badge>
            </motion.div>

            {/* CMYK Registration Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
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
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
                  />
                </motion.svg>
              </em>{" "}
              &amp; built to win the shelf.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              className="max-w-xl text-base leading-relaxed text-[var(--studio-muted)] sm:text-[17px]"
            >
              {profile.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button size="lg" onClick={() => scrollTo("work")}>
                Explore Packaging Work
                <ArrowDownRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollTo("contact")}
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4 text-[#06B6D4]" />
              </Button>
            </motion.div>

            {/* Vibrant Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
              className="grid grid-cols-3 gap-4 border-t border-[var(--studio-border)] pt-6 max-w-xl"
            >
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#D97706] dark:text-[#FCD34D]">
                  {profile.experienceYears}+ Yrs
                </div>
                <div className="mt-1 text-xs text-[var(--studio-muted)]">
                  Rotogravure &amp; Print
                </div>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#E11D48] dark:text-[#FB7185]">
                  120+ SKUs
                </div>
                <div className="mt-1 text-xs text-[var(--studio-muted)]">
                  Pouches &amp; Labels
                </div>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                <div className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[#0891B2] dark:text-[#22D3EE]">
                  1-10 Color
                </div>
                <div className="mt-1 text-xs text-[var(--studio-muted)]">
                  Cylinder Separations
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Dynamic Product / Packaging Showcase Carousel (No Personal Portrait) */}
          <div ref={parallaxCardRef} className="lg:col-span-5">
            {activeSlide && (
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="relative rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4 shadow-2xl"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-3 flex items-center justify-between px-1"
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--studio-muted)]">
                    <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>Packaging Showcase</span>
                    <span className="opacity-30">•</span>
                    <span className="text-[var(--studio-text)] font-semibold">
                      0{activeIdx + 1}/0{slides.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx(
                          (prev) => (prev - 1 + slides.length) % slides.length
                        )
                      }
                      aria-label="Previous project"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] hover:border-[#F59E0B] hover:text-[#F59E0B] cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((prev) => (prev + 1) % slides.length)
                      }
                      aria-label="Next project"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] hover:border-[#F59E0B] hover:text-[#F59E0B] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>

                <div className="overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-bg)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <Link
                        href={`/work/${activeSlide.slug}`}
                        className="group block"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--studio-elevated)]">
                          <img
                            src={activeSlide.mockupImage || "/artworks/aroma-gold-mockup.svg"}
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/artworks/aroma-gold-mockup.svg"; }}
                            alt={activeSlide.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Substrate + Dots */}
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
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Select ${s.title}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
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

      {/* Vibrant CMYK Infinite Marquee */}
      <div className="relative z-10 overflow-hidden border-t border-[var(--studio-border)] bg-[var(--studio-surface)] py-3">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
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
