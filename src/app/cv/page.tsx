import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
} from "lucide-react";
import { DESIGNER_PROFILE, EXPERIENCE_TIMELINE, SKILLS } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PrintCvButton } from "@/components/PrintCvButton";

export const metadata: Metadata = {
  title: "CV & Experience — Pulak Soren",
  description:
    "Curriculum Vitae of Pulak Soren — Rotogravure Graphic Designer, Print & Packaging Specialist with 10+ years of experience.",
};

export default function CvPage() {
  return (
    <div className="min-h-screen flex flex-col bg-paper-warm text-ink-charcoal">
      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-ink-charcoal/15 bg-white px-4 py-1.5 text-xs font-semibold text-ink-charcoal hover:border-palette-cobalt hover:text-palette-cobalt"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-2">
            <PrintCvButton />
            <Button variant="default" size="sm" asChild>
              <Link href="/#contact">
                Hire / Inquire
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <article className="overflow-hidden rounded-3xl border border-ink-charcoal/15 bg-paper-white shadow-xl print:border-0 print:shadow-none">
          <div className="h-2 w-full bg-spectrum-gradient" />

          {/* Header */}
          <div className="border-b border-paper-border p-8 sm:p-10 bg-canvas-dark text-ink-silver">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <Badge variant="electric" className="font-mono text-[10px] uppercase">
                  {DESIGNER_PROFILE.experienceYears} Experience
                </Badge>
                <h1 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-white">
                  {DESIGNER_PROFILE.name}
                </h1>
                <p className="text-base font-medium text-palette-lime">
                  {DESIGNER_PROFILE.headlineRole}
                </p>
              </div>
              <div className="space-y-1.5 text-xs font-mono text-ink-slate sm:text-right">
                <div className="flex items-center gap-2 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5 text-palette-lime" />
                  <span>{DESIGNER_PROFILE.location}</span>
                </div>
                <div className="flex items-center gap-2 sm:justify-end">
                  <Mail className="h-3.5 w-3.5 text-palette-cerulean" />
                  <span>{DESIGNER_PROFILE.email}</span>
                </div>
                <div>{DESIGNER_PROFILE.availability}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 p-8 sm:p-10 lg:grid-cols-12">
            {/* Left / Main Experience */}
            <div className="lg:col-span-8 space-y-8">
              <section className="space-y-2">
                <h2 className="font-mono text-xs uppercase tracking-widest text-palette-cobalt">
                  Profile Summary
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {DESIGNER_PROFILE.bio}
                </p>
              </section>

              <section className="space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-palette-cobalt">
                  <Briefcase className="h-4 w-4" />
                  Work Experience
                </div>

                <div className="space-y-6">
                  {EXPERIENCE_TIMELINE.map((job) => (
                    <div
                      key={`${job.role}-${job.period}`}
                      className="rounded-2xl border border-paper-border bg-paper-warm p-5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-ink-charcoal">
                          {job.role}
                        </h3>
                        <span className="rounded-full bg-ink-charcoal px-3 py-0.5 font-mono text-[11px] text-palette-lime">
                          {job.period}
                        </span>
                      </div>
                      <div className="font-mono text-xs text-ink-muted">
                        {job.company} • {job.location}
                      </div>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink-muted">
                        {job.highlights.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right / Education & Core Competencies */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-paper-border bg-paper-warm p-5 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-palette-cobalt">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-ink-charcoal">
                  {DESIGNER_PROFILE.education.institution}
                </h3>
                <p className="text-xs font-semibold text-ink-muted">
                  {DESIGNER_PROFILE.education.degree}
                </p>
                <p className="text-xs text-ink-muted">
                  {DESIGNER_PROFILE.education.location}
                </p>
              </div>

              <div className="rounded-2xl border border-paper-border bg-paper-warm p-5 space-y-4">
                <div className="font-mono text-xs uppercase tracking-widest text-palette-cobalt">
                  Skills &amp; Software
                </div>
                <div className="space-y-3">
                  {SKILLS.map((s) => (
                    <div key={s.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-ink-charcoal">
                        <span>{s.name}</span>
                        <span className="font-mono text-ink-muted">{s.level}%</span>
                      </div>
                      <p className="text-[11px] text-ink-muted">{s.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}

