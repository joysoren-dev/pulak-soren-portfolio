"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Cylinder, Layers, Ruler, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DESIGNER_PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

interface SubstrateSpec {
  id: string;
  name: string;
  code: string;
  layers: { label: string; thickness: string; color: string }[];
  applications: string[];
  trapping: string;
  cylinderSetup: string;
  highlight: string;
}

const SUBSTRATES: SubstrateSpec[] = [
  {
    id: "met-pet",
    name: "MET-PET Barrier Laminate",
    code: "PET 12µm / MET-PET 12µm / LDPE 60µm",
    layers: [
      { label: "Reverse-Printed PET Film", thickness: "12 µm", color: "#CDDF54" },
      { label: "Opaque White Choke Layer", thickness: "0.25mm Trap", color: "#D8DCE0" },
      { label: "Metallized PET Core", thickness: "12 µm", color: "#78BB97" },
      { label: "Heat-Seal Food LDPE", thickness: "60 µm", color: "#3395C1" },
    ],
    applications: ["Spice Stand-Up Pouches", "Coffee Gusset Bags", "Powder Mixes"],
    trapping: "0.25mm white-underbase choke + selective matte varnish knockouts",
    cylinderSetup: "8–9 Cylinders (Shared CMYK + White + Variant Spot Cylinders)",
    highlight:
      "Selective white knockouts expose brushed metallic substrate for authentic foil shine without hot-stamping cost.",
  },
  {
    id: "bopp-pearl",
    name: "Pearlized BOPP Snack Film",
    code: "BOPP 20µm / Pearlized BOPP 25µm",
    layers: [
      { label: "High-Gloss Print BOPP", thickness: "20 µm", color: "#94C97F" },
      { label: "Rotogravure Ink Film", thickness: "7-Color", color: "#5AA1AD" },
      { label: "Cavitated Pearlized Core", thickness: "25 µm", color: "#377BBF" },
    ],
    applications: ["VFFS Pillow Packs", "Chips & Extruded Snacks", "Confectionery"],
    trapping: "14mm fin-seal & crimp-jaw ink-free zones + dot-gain curve tuning",
    cylinderSetup: "7 Cylinders (CMYK + High-Opacity White + 2 Brand Spots)",
    highlight:
      "Engineered for high-speed vertical form-fill-seal lines with crisp halftone snack highlights and zero jaw scuffing.",
  },
  {
    id: "alu-foil",
    name: "Tri-Layer Alu-Foil Laminate",
    code: "PET 12µm / Alu-Foil 9µm / LDPE 75µm",
    layers: [
      { label: "Matte Lacquer + PET Carrier", thickness: "12 µm", color: "#B1D46D" },
      { label: "Double-Hit White + Gravure", thickness: "9-Color", color: "#78BB97" },
      { label: "Pure Aluminum Barrier", thickness: "9 µm", color: "#5AA1AD" },
      { label: "Heavy-Duty Sealant LDPE", thickness: "75 µm", color: "#377BBF" },
    ],
    applications: ["Export Estate Tea", "Pharma Sachets", "Instant Drink Packs"],
    trapping: "0.30mm double-white trap + moisture-barrier edge margins",
    cylinderSetup: "9 Cylinders (Double White + CMYK + Spot Pantone + Matte Varnish)",
    highlight:
      "Maximum oxygen and moisture barrier paired with crisp matte-over-metallic visual contrast for export shelves.",
  },
  {
    id: "carton-label",
    name: "SBS Folding Carton & PP Wrap",
    code: "350gsm Virgin SBS + 60µm White PP",
    layers: [
      { label: "Spot UV / Hot Foil Finish", thickness: "Raised", color: "#CDDF54" },
      { label: "Soft-Touch Matte BOPP Lam", thickness: "18 µm", color: "#78BB97" },
      { label: "350gsm SBS Virgin Board", thickness: "450 µm", color: "#3395C1" },
    ],
    applications: ["Elixir Cartons", "Beverage Shrink Sleeves", "Cosmetic Boxes"],
    trapping: "0.18mm offset trap + 3mm die-cut bleed & crease clearance",
    cylinderSetup: "6-Color Offset / Gravure Sleeve + CAD Structural Die",
    highlight:
      "Structural dielines calibrated for automated carton erectors and pre-distorted shrink sleeves.",
  },
];

const CRAFT_DISCIPLINES = [
  {
    title: "Pre-Press & Trapping",
    detail: "0.20–0.30mm white-ink chokes, overprint knockouts, and clean hairline minimums.",
    icon: Ruler,
  },
  {
    title: "Cylinder Repeat Math",
    detail: "Multi-up web layouts, photo-eye mark placement, and unwind direction specs.",
    icon: Cylinder,
  },
  {
    title: "Multi-SKU Consistency",
    detail: "Modular cylinder sharing that cuts engraving spend while keeping 14+ SKUs cohesive.",
    icon: Layers,
  },
];

export function PrintCraftSpotlight() {
  const [selectedId, setSelectedId] = useState(SUBSTRATES[0].id);
  const active = SUBSTRATES.find((s) => s.id === selectedId) ?? SUBSTRATES[0];

  return (
    <section
      id="craft"
      className="relative overflow-hidden bg-canvas-dark bg-print-grain border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-[-8%] h-[420px] w-[420px] rounded-full opacity-15 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #3395C1 0%, #CDDF54 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge variant="default" className="font-mono text-[11px] uppercase">
              <Sparkles className="h-3 w-3" />
              Rotogravure &amp; Print Craft Spotlight
            </Badge>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-ink-silver sm:text-4xl lg:text-5xl">
              Designed beyond the screen—{" "}
              <span className="text-spectrum-gradient">built for the press.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-slate">
              Great packaging fails if cylinder separations drift, white underbases halo, or
              seal jaws crush key text. Every artwork is engineered around real film
              substrates, laminate structures, and multi-SKU press economics.
            </p>
          </div>

          {/* Ink Ramp Card */}
          <div className="rounded-2xl border border-white/10 bg-canvas-charcoal/90 p-4">
            <div className="mb-2 flex items-center justify-between gap-6 font-mono text-[10px] uppercase tracking-widest text-ink-slate">
              <span>Signature Ink Ramp</span>
              <span className="text-palette-lime">7-Step Calibration</span>
            </div>
            <div className="flex items-center gap-1.5">
              {DESIGNER_PROFILE.signaturePalette.map((swatch) => (
                <div key={swatch.hex} className="group flex flex-col items-center gap-1">
                  <div
                    className="h-7 w-7 sm:w-8 rounded-lg border border-white/15 transition-transform group-hover:-translate-y-0.5"
                    style={{ backgroundColor: swatch.hex }}
                    title={`${swatch.name} (${swatch.hex})`}
                  />
                  <span className="font-mono text-[9px] text-ink-slate hidden sm:block">
                    {swatch.hex.replace("#", "")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Substrate Explorer Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Substrate Tabs */}
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-ink-slate mb-3">
              Select Substrate Architecture
            </div>
            {SUBSTRATES.map((sub) => {
              const isSelected = sub.id === active.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedId(sub.id)}
                  className={cn(
                    "w-full rounded-2xl border p-4 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-palette-lime/60 bg-canvas-elevated shadow-[0_0_24px_rgba(205,223,84,0.1)]"
                      : "border-white/10 bg-canvas-charcoal/60 hover:border-white/25"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-syne)] text-base font-bold text-ink-silver">
                      {sub.name}
                    </span>
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full transition-colors",
                        isSelected ? "bg-accent-electric" : "bg-white/20"
                      )}
                    />
                  </div>
                  <p className="mt-1 font-mono text-xs text-palette-seafoam">
                    {sub.code}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Laminate Stack & Print Discipline */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-7 rounded-3xl border border-white/12 bg-canvas-charcoal p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-palette-lime">
                    Laminate Cross-Section
                  </span>
                  <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white mt-0.5">
                    {active.name}
                  </h3>
                </div>
                <Badge variant="cobalt" className="font-mono text-[11px]">
                  {active.code}
                </Badge>
              </div>

              {/* Layer Stack Visual */}
              <div className="space-y-2.5">
                {active.layers.map((layer, index) => (
                  <div
                    key={layer.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-canvas-dark/80 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3.5 w-3.5 rounded-sm shrink-0"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div>
                        <span className="font-mono text-[10px] text-ink-slate mr-2">
                          L0{index + 1}
                        </span>
                        <span className="text-sm font-medium text-ink-silver">
                          {layer.label}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-palette-lime">
                      {layer.thickness}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-sm leading-relaxed text-ink-slate">
                {active.highlight}
              </p>
            </div>

            {/* Bottom Technical Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-5">
              <div className="rounded-xl bg-canvas-dark/70 p-3.5 border border-white/8">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-slate">
                  Trapping &amp; Seal Discipline
                </div>
                <div className="mt-1 text-xs leading-relaxed text-ink-silver">
                  {active.trapping}
                </div>
              </div>
              <div className="rounded-xl bg-canvas-dark/70 p-3.5 border border-white/8">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-slate">
                  Cylinder Configuration
                </div>
                <div className="mt-1 text-xs leading-relaxed text-ink-silver">
                  {active.cylinderSetup}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {active.applications.map((app) => (
                <span
                  key={app}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ink-silver"
                >
                  <CheckCircle2 className="h-3 w-3 text-palette-lime" />
                  {app}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3 Core Craft Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CRAFT_DISCIPLINES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-canvas-charcoal/70 p-5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-palette-lime/12 text-palette-lime">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-[family-name:var(--font-syne)] text-lg font-bold text-ink-silver">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-slate">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

