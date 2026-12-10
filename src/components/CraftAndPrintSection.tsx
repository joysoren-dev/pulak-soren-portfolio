"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Cylinder, Layers, Ruler, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  editorialTap,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const SUBSTRATES = [
  {
    id: "met-pet",
    name: "MET-PET Barrier Laminate",
    code: "PET 12µm / MET-PET 12µm / LDPE 60µm",
    layers: [
      { label: "Reverse-Printed PET Film", thickness: "12 µm", color: "#F59E0B" },
      { label: "Opaque White Choke Layer", thickness: "0.25mm Trap", color: "#E5E7EB" },
      { label: "Metallized PET Core", thickness: "12 µm", color: "#FCD34D" },
      { label: "Heat-Seal Food LDPE", thickness: "60 µm", color: "#06B6D4" },
    ],
    trapping: "0.25mm white-underbase choke + selective matte varnish knockouts",
    cylinderSetup: "8–9 Cylinders (Shared CMYK + White + Variant Spot Cylinders)",
    highlight:
      "Selective white knockouts expose brushed metallic substrate for authentic foil shine without hot-stamping cost.",
    apps: ["Spice Stand-Up Pouches", "Coffee Gusset Bags", "Powder Mixes"],
  },
  {
    id: "bopp-pearl",
    name: "Pearlized BOPP Snack Film",
    code: "BOPP 20µm / Pearlized BOPP 25µm",
    layers: [
      { label: "High-Gloss Print BOPP", thickness: "20 µm", color: "#06B6D4" },
      { label: "Rotogravure Ink Film", thickness: "7-Color", color: "#F59E0B" },
      { label: "Cavitated Pearlized Core", thickness: "25 µm", color: "#F43F5E" },
    ],
    trapping: "14mm fin-seal & crimp-jaw ink-free zones + dot-gain curve tuning",
    cylinderSetup: "7 Cylinders (CMYK + High-Opacity White + 2 Brand Spots)",
    highlight:
      "Engineered for high-speed vertical form-fill-seal lines with crisp halftone highlights and zero jaw scuffing.",
    apps: ["VFFS Pillow Packs", "Extruded Snacks", "Confectionery"],
  },
  {
    id: "alu-foil",
    name: "Tri-Layer Alu-Foil Laminate",
    code: "PET 12µm / Alu-Foil 9µm / LDPE 75µm",
    layers: [
      { label: "Matte Lacquer + PET Carrier", thickness: "12 µm", color: "#FCD34D" },
      { label: "Double-Hit White + Gravure", thickness: "9-Color", color: "#E5E7EB" },
      { label: "Pure Aluminum Barrier", thickness: "9 µm", color: "#9CA3AF" },
      { label: "Heavy-Duty Sealant LDPE", thickness: "75 µm", color: "#06B6D4" },
    ],
    trapping: "0.30mm double-white trap + moisture-barrier edge margins",
    cylinderSetup: "9 Cylinders (Double White + CMYK + Spot Pantone + Matte Varnish)",
    highlight:
      "Maximum oxygen and moisture barrier paired with tactile matte-over-metallic contrast for export shelves.",
    apps: ["Export Estate Tea", "Pharma Sachets", "Instant Beverage Packs"],
  },
];

export function CraftAndPrintSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(SUBSTRATES[0].id);
  const active = SUBSTRATES.find((s) => s.id === selectedId) ?? SUBSTRATES[0];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        allowMotion: "(prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        if (context.conditions?.reduceMotion) {
          gsap.set(".craft-pillar-card", { clearProps: "opacity,transform" });
          return;
        }
        gsap.fromTo(
          ".craft-pillar-card",
          { y: 20, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: EDITORIAL_DURATIONS.base,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".craft-pillars-grid",
              start: "top 88%",
              once: true,
            },
          }
        );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative overflow-hidden bg-[var(--studio-elevated)]/65 bg-studio-grain border-b border-[var(--studio-border)] transition-colors"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={EDITORIAL_VIEWPORT}
          transition={{ duration: EDITORIAL_DURATIONS.base, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl space-y-3">
            <Badge variant="default" className="font-mono text-[11px] uppercase">
              <Sparkles className="h-3 w-3" />
              Craft &amp; Print Discipline
            </Badge>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight text-[var(--studio-text)] sm:text-5xl">
              Engineered beyond pixels—{" "}
              <em className="italic text-[#0891B2] dark:text-[#22D3EE]">
                built for the press.
              </em>
            </h2>
            <p className="text-sm sm:text-base text-[var(--studio-muted)] leading-relaxed">
              Every artwork is prepared around real film laminates, cylinder
              repeat math, ink trapping, and seal-jaw clearances so production
              runs cleanly on the first proof.
            </p>
          </div>

          {/* CMYK Swatch Bar */}
          <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-6 font-mono text-[10px] uppercase tracking-widest text-[var(--studio-muted)]">
              <span>CMYK + Spot Separation</span>
              <span className="text-[#D97706] dark:text-[#FCD34D]">
                Press Calibrated
              </span>
            </div>
            <div className="flex items-center gap-2">
              {[
                { label: "C", hex: "#06B6D4" },
                { label: "M", hex: "#F43F5E" },
                { label: "Y", hex: "#FCD34D" },
                { label: "K", hex: "#1B1B21" },
                { label: "Au", hex: "#F59E0B" },
                { label: "W", hex: "#F4F4F6" },
              ].map((ink) => (
                <motion.div
                  key={ink.label}
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -3, scale: 1.06 }
                  }
                  transition={{
                    duration: EDITORIAL_DURATIONS.micro,
                    ease: EDITORIAL_EASE,
                  }}
                  className="flex flex-col items-center gap-1"
                >
                  <span
                    className="h-7 w-7 rounded-lg border border-[var(--studio-border)]"
                    style={{ backgroundColor: ink.hex }}
                  />
                  <span className="font-mono text-[10px] text-[var(--studio-muted)]">
                    {ink.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            {SUBSTRATES.map((sub) => {
              const isSelected = sub.id === active.id;
              return (
                <motion.button
                  key={sub.id}
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  whileTap={prefersReducedMotion ? undefined : editorialTap}
                  transition={{
                    duration: EDITORIAL_DURATIONS.micro,
                    ease: EDITORIAL_EASE,
                  }}
                  onClick={() => setSelectedId(sub.id)}
                  className={cn(
                    "w-full rounded-2xl border p-4 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-[#F59E0B]/70 bg-[var(--studio-surface)] shadow-md"
                      : "border-[var(--studio-border)] bg-[var(--studio-surface)]/65 hover:border-[#F59E0B]/40"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-syne)] text-base font-bold text-[var(--studio-text)]">
                      {sub.name}
                    </span>
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full",
                        isSelected
                          ? "bg-[#F59E0B]"
                          : "bg-[var(--studio-border)]"
                      )}
                    />
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#0891B2] dark:text-[#22D3EE]">
                    {sub.code}
                  </p>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            initial={prefersReducedMotion ? false : { opacity: 0.01, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: EDITORIAL_DURATIONS.fast,
              ease: EDITORIAL_EASE,
            }}
            className="lg:col-span-7 rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-md"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#D97706] dark:text-[#FCD34D]">
                    Laminate Cross-Section
                  </span>
                  <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[var(--studio-text)]">
                    {active.name}
                  </h3>
                </div>
                <Badge variant="cyan" className="font-mono text-[11px]">
                  {active.code}
                </Badge>
              </div>

              <div className="space-y-2.5">
                {active.layers.map((layer, index) => (
                  <motion.div
                    key={layer.label}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.01, x: -8 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : index * 0.04,
                      duration: EDITORIAL_DURATIONS.fast,
                      ease: EDITORIAL_EASE,
                    }}
                    className="flex items-center justify-between rounded-xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3.5 w-3.5 rounded-sm shrink-0 border border-black/15"
                        style={{ backgroundColor: layer.color }}
                      />
                      <span className="font-mono text-[10px] text-[var(--studio-muted)]">
                        L0{index + 1}
                      </span>
                      <span className="text-sm font-medium text-[var(--studio-text)]">
                        {layer.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#D97706] dark:text-[#FCD34D]">
                      {layer.thickness}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="text-sm text-[var(--studio-muted)] leading-relaxed">
                {active.highlight}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[var(--studio-border)] pt-4">
              <div className="rounded-xl bg-[var(--studio-elevated)] p-3.5 border border-[var(--studio-border)]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--studio-muted)]">
                  Trapping &amp; Seal Zones
                </div>
                <div className="mt-1 text-xs text-[var(--studio-text)]">
                  {active.trapping}
                </div>
              </div>
              <div className="rounded-xl bg-[var(--studio-elevated)] p-3.5 border border-[var(--studio-border)]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--studio-muted)]">
                  Cylinder Setup
                </div>
                <div className="mt-1 text-xs text-[var(--studio-text)]">
                  {active.cylinderSetup}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {active.apps.map((app) => (
                <span
                  key={app}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-3 py-1 text-xs text-[var(--studio-text)]"
                >
                  <CheckCircle2 className="h-3 w-3 text-[#F59E0B]" />
                  {app}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="craft-pillars-grid mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              title: "Pre-Press & Trapping",
              detail:
                "0.20–0.30mm white-ink chokes, overprint knockouts, and crisp hairline minimums.",
              icon: Ruler,
            },
            {
              title: "Cylinder Repeat Math",
              detail:
                "Multi-up web layouts, photo-eye placement, and unwind direction specifications.",
              icon: Cylinder,
            },
            {
              title: "Multi-SKU Consistency",
              detail:
                "Modular cylinder sharing that lowers engraving cost across 14+ SKUs.",
              icon: Layers,
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="craft-pillar-card rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 shadow-sm"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FCD34D]">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[var(--studio-text)]">
                  {pillar.title}
                </h4>
                <p className="mt-1.5 text-sm text-[var(--studio-muted)] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
