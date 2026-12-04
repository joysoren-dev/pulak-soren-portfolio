"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { DESIGNER_PROFILE, SKILLS } from "@/data/profile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AboutPoster() {
  const steppedRings = [
    { color: "#CDDF54", scale: 1.0 },
    { color: "#B1D46D", scale: 0.89 },
    { color: "#94C97F", scale: 0.78 },
    { color: "#78BB97", scale: 0.67 },
    { color: "#5AA1AD", scale: 0.56 },
    { color: "#3395C1", scale: 0.45 },
    { color: "#377BBF", scale: 0.34 },
  ];

  // Exact stepped polygon geometry inspired by the signature color palette motif
  const basePoints = [
    [-26, -54],
    [26, -54],
    [64, -26],
    [74, 16],
    [54, 52],
    [20, 74],
    [0, 42],
    [-20, 74],
    [-54, 52],
    [-74, 16],
    [-64, -26],
  ];

  const barColors = [
    "#CDDF54",
    "#B1D46D",
    "#94C97F",
    "#78BB97",
    "#5AA1AD",
    "#3395C1",
  ];

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="about"
      className="relative bg-paper-warm bg-paper-grain text-ink-charcoal border-b border-paper-border"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Top Poster Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink-charcoal/15 pb-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-palette-cobalt" />
            Designer Profile • 3-Column Poster Sheet
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-palette-cobalt" />
            {DESIGNER_PROFILE.location}
          </div>
        </div>

        {/* 3-Column Designer Poster Grid */}
        <div className="grid grid-cols-1 items-stretch gap-8 rounded-[32px] border border-ink-charcoal/15 bg-paper-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          {/* LEFT COLUMN: Stacked Bold Name/Role + Bio + Availability Pill */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <Badge variant="paperAccent" className="font-mono text-[11px]">
                <Sparkles className="h-3 w-3" />
                {DESIGNER_PROFILE.experienceYears} Experience
              </Badge>

              <div className="space-y-1">
                <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink-charcoal sm:text-5xl">
                  PULAK
                  <br />
                  SOREN
                </h2>
                <p className="pt-2 font-mono text-xs font-semibold uppercase tracking-wider text-palette-cobalt">
                  {DESIGNER_PROFILE.posterRole}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted">
                {DESIGNER_PROFILE.bio}
              </p>
            </div>

            <div className="space-y-3 border-t border-paper-border pt-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-ink-charcoal/15 bg-paper-warm px-3.5 py-1.5 text-xs font-medium text-ink-charcoal">
                <span className="h-2 w-2 rounded-full bg-accent-electric" />
                {DESIGNER_PROFILE.availability}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button variant="paper" size="sm" onClick={scrollToContact}>
                  Hire Pulak
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
                <Button variant="paperOutline" size="sm" asChild>
                  <Link href="/cv">Full CV &amp; Timeline</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Signature Stepped Geometric Backdrop + Portrait Cutout Slot */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center relative py-4">
            <div className="relative flex w-full max-w-[340px] flex-col items-center justify-end overflow-hidden rounded-3xl border border-ink-charcoal/10 bg-paper-warm px-4 pt-8 pb-0 min-h-[390px]">
              {/* Registration corner ticks */}
              <span className="absolute left-3 top-3 font-mono text-[10px] text-ink-muted">
                + REG 01
              </span>
              <span className="absolute right-3 top-3 font-mono text-[10px] text-ink-muted">
                7-INK
              </span>

              {/* Signature Stepped Geometric Backdrop SVG */}
              <svg
                viewBox="-82 -62 164 148"
                className="absolute inset-x-0 top-6 mx-auto w-[92%] max-w-[300px]"
                aria-hidden="true"
              >
                {steppedRings.map((ring) => {
                  const anchorY = 74;
                  const pts = basePoints
                    .map(([x, y]) => {
                      const sx = x * ring.scale;
                      const sy = anchorY - (anchorY - y) * ring.scale;
                      return `${sx.toFixed(1)},${sy.toFixed(1)}`;
                    })
                    .join(" ");
                  return <polygon key={ring.color} points={pts} fill={ring.color} />;
                })}
              </svg>

              {/* Portrait Cutout Slot (Ready for transparent PNG portrait or editorial cutout) */}
              <div className="relative z-10 mt-14 flex flex-col items-center">
                <svg
                  viewBox="0 0 240 280"
                  className="h-[270px] w-auto drop-shadow-[0_14px_24px_rgba(11,13,14,0.28)]"
                  role="img"
                  aria-label="Pulak Soren portrait cutout slot"
                >
                  <defs>
                    <linearGradient id="suitGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1A1E21" />
                      <stop offset="100%" stopColor="#0B0D0E" />
                    </linearGradient>
                  </defs>
                  {/* Stylized clean studio portrait silhouette cutout */}
                  <path
                    d="M42,280 C44,218 68,184 120,184 C172,184 196,218 198,280 Z"
                    fill="url(#suitGrad)"
                  />
                  {/* Collar / shirt detail */}
                  <polygon points="102,186 120,224 138,186" fill="#F7F5F0" />
                  <polygon points="116,204 124,204 126,252 120,260 114,252" fill="#CDDF54" />
                  {/* Neck */}
                  <rect x="105" y="152" width="30" height="40" rx="12" fill="#C99874" />
                  {/* Head */}
                  <path
                    d="M84,108 C84,72 156,72 156,108 C156,142 142,166 120,166 C98,166 84,142 84,108 Z"
                    fill="#D4A37E"
                  />
                  {/* Hair */}
                  <path
                    d="M82,106 C80,72 100,56 122,56 C146,56 160,74 158,104 C150,86 132,80 114,82 C96,84 88,94 82,106 Z"
                    fill="#111315"
                  />
                  {/* Glasses frame (editorial designer detail) */}
                  <rect
                    x="92"
                    y="106"
                    width="22"
                    height="14"
                    rx="4"
                    fill="none"
                    stroke="#111315"
                    strokeWidth="2.4"
                  />
                  <rect
                    x="126"
                    y="106"
                    width="22"
                    height="14"
                    rx="4"
                    fill="none"
                    stroke="#111315"
                    strokeWidth="2.4"
                  />
                  <line
                    x1="114"
                    y1="112"
                    x2="126"
                    y2="112"
                    stroke="#111315"
                    strokeWidth="2.2"
                  />
                </svg>

                <div className="mb-3 -mt-3 rounded-full border border-ink-charcoal/15 bg-ink-charcoal px-3.5 py-1 font-mono text-[10px] tracking-wider text-palette-lime shadow-md">
                  PORTRAIT CUTOUT SLOT • PULAK SOREN
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Education (BRAC University) + Skills Badges & Proficiency Bars */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            {/* Education Block */}
            <div className="rounded-2xl border border-paper-border bg-paper-warm p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-palette-cobalt">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-bold text-ink-charcoal">
                {DESIGNER_PROFILE.education.institution}
              </h3>
              <p className="text-xs font-semibold text-ink-muted">
                {DESIGNER_PROFILE.education.degree}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {DESIGNER_PROFILE.education.note}
              </p>
            </div>

            {/* Skills Block */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Core Tools &amp; Craft Proficiency
                </span>
              </div>

              {/* Tool / Craft Badges */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Adobe Illustrator",
                  "Photoshop",
                  "InDesign",
                  "Rotogravure & Packaging",
                ].map((badge) => (
                  <Badge key={badge} variant="paper" className="text-[11px]">
                    {badge}
                  </Badge>
                ))}
              </div>

              {/* Clean Proficiency Bars */}
              <div className="space-y-3 pt-1">
                {SKILLS.map((skill, idx) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink-charcoal">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-paper-warm border border-ink-charcoal/8">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: idx * 0.06 }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: barColors[idx % barColors.length],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

