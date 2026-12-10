"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Download,
  GraduationCap,
  MapPin,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EDITORIAL_DURATIONS, EDITORIAL_EASE } from "@/lib/motion";
import type { ProfileDTO } from "@/types/portfolio";

interface AboutSectionProps {
  profile: ProfileDTO;
}

function normalizeCvUrl(value?: string) {
  const url = value?.trim() ?? "";
  const path = url.toLowerCase().split(/[?#]/)[0];
  const isHttp = /^https?:\/\//i.test(url);
  const isSafeLocal = url.startsWith("/") && !url.startsWith("//");
  return !url || (!isHttp && !isSafeLocal && !path.endsWith(".pdf"))
    ? "/cv"
    : url;
}

function isExternalCvUrl(url: string) {
  return (
    url !== "/cv" &&
    (/^https?:\/\//i.test(url) ||
      url.toLowerCase().split(/[?#]/)[0].endsWith(".pdf"))
  );
}

export function AboutSection({ profile }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [failedPortraitUrl, setFailedPortraitUrl] = useState<string | null>(
    null
  );

  const portraitUrl = (profile.portraitUrl ?? "").trim();
  const hasPortrait = Boolean(
    portraitUrl && failedPortraitUrl !== portraitUrl
  );

  const cvUrl = normalizeCvUrl(profile.cvUrl);
  const externalCv = isExternalCvUrl(cvUrl);
  const cvDownload =
    externalCv && cvUrl.toLowerCase().split(/[?#]/)[0].endsWith(".pdf");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        allowMotion: "(prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        if (context.conditions?.reduceMotion) return;

        gsap.fromTo(
          ".skill-bar-fill",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.8,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".skills-panel",
              start: "top 86%",
              once: true,
            },
          }
        );

        if (portraitWrapRef.current) {
          gsap.fromTo(
            portraitWrapRef.current,
            { scale: 1.05 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: portraitWrapRef.current,
                start: "top 90%",
                end: "bottom 20%",
                scrub: 0.7,
              },
            }
          );
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, [portraitUrl]);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-[var(--studio-elevated)]/60 bg-studio-grain border-b border-[var(--studio-border)] transition-colors"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="rounded-[32px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 sm:p-10 lg:p-12 shadow-2xl space-y-10">
          {/* Top Editorial Split: Bio + Large Editorial Portrait Card */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Bio, Credentials & Actions */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="default"
                    className="font-mono text-[11px] tabular-nums"
                  >
                    <Award className="h-3 w-3" />
                    {profile.experienceYears}+ Years Experience
                  </Badge>
                  <Badge variant="cyan" className="font-mono text-[11px]">
                    <MapPin className="h-3 w-3" />
                    {profile.location}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D97706] dark:text-[#FCD34D]">
                    {profile.title}
                  </p>
                  <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase leading-[0.96] tracking-tight text-[var(--studio-text)] sm:text-5xl lg:text-6xl">
                    {profile.name}
                  </h2>
                </div>

                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--studio-muted)]">
                  {profile.bio}
                </p>
              </div>

              <div className="flex flex-col gap-5 border-t border-[var(--studio-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-5 py-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-syne)] text-lg font-bold text-[var(--studio-text)]">
                    {profile.educationInstitution}
                  </div>
                  <div className="text-xs text-[var(--studio-muted)]">
                    {profile.educationDegree}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    size="sm"
                    onClick={scrollToContact}
                    className="active:scale-[0.985]"
                  >
                    Hire Pulak
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    asChild
                    className="active:scale-[0.985]"
                  >
                    {externalCv ? (
                      <a
                        href={cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={cvDownload}
                      >
                        <Download className="h-3.5 w-3.5" />
                        View / Download CV
                      </a>
                    ) : (
                      <Link href={cvUrl}>
                        <Download className="h-3.5 w-3.5" />
                        View / Download CV
                      </Link>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: Large Editorial Portrait Card with Subtle Zoom Motion */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="w-full max-w-[360px] sm:max-w-[400px] rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-3 shadow-xl">
                <div className="mb-2.5 flex items-center justify-between px-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--studio-muted)]">
                  <span>Editorial Portrait</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-1"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                    <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                    <span className="h-2 w-2 rounded-full bg-[#F43F5E]" />
                  </span>
                </div>

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-bg)]">
                  {hasPortrait ? (
                    <motion.div
                      ref={portraitWrapRef}
                      whileHover={
                        prefersReducedMotion ? undefined : { scale: 1.035 }
                      }
                      transition={{
                        duration: EDITORIAL_DURATIONS.base,
                        ease: EDITORIAL_EASE,
                      }}
                      className="h-full w-full will-change-transform"
                    >
                      <img
                        key={portraitUrl}
                        src={portraitUrl}
                        alt={`${profile.name} — ${profile.title}`}
                        onError={() => setFailedPortraitUrl(portraitUrl)}
                        className="h-full w-full object-cover object-top"
                      />
                    </motion.div>
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      {/* Editorial corner registration marks */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-[#F59E0B]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#06B6D4]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#06B6D4]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#F59E0B]/50"
                      />

                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] shadow-inner">
                        {initials ? (
                          <span className="font-[family-name:var(--font-syne)] text-2xl font-extrabold tracking-tight text-[#D97706] dark:text-[#FCD34D]">
                            {initials}
                          </span>
                        ) : (
                          <UserRound className="h-8 w-8 text-[var(--studio-muted)]" />
                        )}
                      </div>
                      <p className="mt-5 font-[family-name:var(--font-syne)] text-base font-bold text-[var(--studio-text)]">
                        {profile.name}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[var(--studio-muted)]">
                        Studio Portrait Frame
                      </p>
                      <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[var(--studio-muted)]">
                        Portrait not set. Upload a portrait photo anytime from
                        the Admin dashboard.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between px-1.5">
                  <span className="text-xs font-semibold text-[var(--studio-text)]">
                    {profile.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--studio-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                    Print &amp; Packaging Lead
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Skills & Production Software Matrix */}
          <div className="skills-panel flex flex-col justify-between space-y-6 rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#0891B2] dark:text-[#22D3EE]">
                  Technical Arsenal
                </span>
                <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[var(--studio-text)] mt-0.5">
                  Skills &amp; Production Software
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--studio-muted)]">
                Print-Ready Mastery
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.skills.map((skill, idx) => {
                const isCyan = idx % 2 === 1;
                return (
                  <motion.div
                    key={skill.id}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    transition={{
                      duration: EDITORIAL_DURATIONS.fast,
                      ease: EDITORIAL_EASE,
                    }}
                    className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--studio-text)]">
                        {skill.name}
                      </span>
                      <span
                        className={
                          isCyan
                            ? "font-mono text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE] tabular-nums"
                            : "font-mono text-xs font-semibold text-[#D97706] dark:text-[#FCD34D] tabular-nums"
                        }
                      >
                        {skill.level}%
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--studio-elevated)]">
                      <div
                        className="skill-bar-fill h-full rounded-full"
                        style={{
                          width: `${skill.level}%`,
                          background: isCyan
                            ? "linear-gradient(90deg, #06B6D4, #38BDF8)"
                            : "linear-gradient(90deg, #F59E0B, #FCD34D)",
                        }}
                      />
                    </div>

                    <p className="text-[11px] leading-relaxed text-[var(--studio-muted)]">
                      {skill.note}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
