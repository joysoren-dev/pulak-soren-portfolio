import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { getPortfolioData } from "@/lib/db/seed";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PrintCvButton } from "@/components/PrintCvButton";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "CV & Experience — Pulak Soren",
  description:
    "Curriculum Vitae of Pulak Soren — Senior Rotogravure, Packaging, Print, Logo & Label Designer.",
};

export default async function CvPage() {
  const { profile } = await getPortfolioData();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--studio-bg)] text-[var(--studio-text)]">
      <div className="print:hidden">
        <Navbar cvUrl={profile.cvUrl} />
      </div>

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Button variant="secondary" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <PrintCvButton />
            <Button size="sm" asChild>
              <Link href="/#contact">
                Hire / Inquire
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        <article className="overflow-hidden rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] shadow-2xl print:border-0 print:shadow-none">
          <div className="h-1.5 w-full bg-cmyk-bar" />

          <div className="border-b border-[var(--studio-border)] p-8 sm:p-10 bg-[var(--studio-elevated)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <Badge variant="default" className="font-mono text-[10px] uppercase">
                  {profile.experienceYears}+ Years Experience
                </Badge>
                <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl text-[var(--studio-text)]">
                  {profile.name}
                </h1>
                <p className="text-base font-medium text-[#D97706] dark:text-[#FCD34D]">
                  {profile.title}
                </p>
              </div>
              <div className="space-y-1.5 text-xs font-mono text-[var(--studio-muted)] sm:text-right">
                <div className="flex items-center gap-2 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2 sm:justify-end">
                  <Mail className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>{profile.email}</span>
                </div>
                <div>{profile.whatsapp}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <section className="space-y-2">
                <h2 className="font-mono text-xs uppercase tracking-widest text-[#0891B2] dark:text-[#22D3EE]">
                  Executive Summary
                </h2>
                <p className="text-sm leading-relaxed text-[var(--studio-muted)]">
                  {profile.bio}
                </p>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#0891B2] dark:text-[#22D3EE]">
                  <Briefcase className="h-4 w-4" />
                  Core Career Highlights
                </div>

                {[
                  {
                    role: "Senior Rotogravure & Packaging Designer",
                    org: "Flexible Packaging & FMCG Studio",
                    period: "2019 — Present",
                    points: [
                      "Delivered 120+ SKU pouches, snack wrappers, and barrier laminates across 6-to-9 color rotogravure lines.",
                      "Engineered modular cylinder sharing architectures cutting client engraving tooling spend by up to 32%.",
                    ],
                  },
                  {
                    role: "Graphic & Packaging Designer",
                    org: "Brand & Print Communication Agency",
                    period: "2016 — 2019",
                    points: [
                      "Designed folding cartons, PP wrap labels, shrink sleeves, and cohesive brand identity systems.",
                    ],
                  },
                  {
                    role: "Junior Visual & Pre-Press Designer",
                    org: "Commercial Print House",
                    period: "2014 — 2016",
                    points: [
                      "Managed press-ready mechanicals, trapping, barcode quiet zones, and regulatory packaging layouts.",
                    ],
                  },
                ].map((job) => (
                  <div
                    key={job.role}
                    className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[var(--studio-text)]">
                        {job.role}
                      </h3>
                      <span className="rounded-full bg-[#F59E0B]/15 px-3 py-0.5 font-mono text-[11px] text-[#D97706] dark:text-[#FCD34D]">
                        {job.period}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-[var(--studio-muted)]">
                      {job.org}
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--studio-muted)]">
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-5 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#0891B2] dark:text-[#22D3EE]">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[var(--studio-text)]">
                  {profile.educationInstitution}
                </h3>
                <p className="text-xs text-[var(--studio-muted)]">
                  {profile.educationDegree}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-5 space-y-3">
                <div className="font-mono text-xs uppercase tracking-widest text-[#D97706] dark:text-[#FCD34D]">
                  Skills &amp; Software
                </div>
                {profile.skills.map((sk) => (
                  <div key={sk.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-[var(--studio-text)]">
                      <span>{sk.name}</span>
                      <span className="font-mono text-[var(--studio-muted)]">
                        {sk.level}%
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--studio-muted)]">
                      {sk.note}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </article>
      </main>

      <div className="print:hidden">
        <Footer profile={profile} />
      </div>
    </div>
  );
}
