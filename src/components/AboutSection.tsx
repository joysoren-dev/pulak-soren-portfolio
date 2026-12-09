"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProfileDTO } from "@/types/portfolio";

interface AboutSectionProps {
  profile: ProfileDTO;
}

const DEFAULT_PORTRAIT = "/images/pulak-soren.svg";

function normalizeCvUrl(value?: string) {
  const url = value?.trim() ?? "";
  const path = url.toLowerCase().split(/[?#]/)[0];
  const isHttp = /^https?:\/\//i.test(url);
  const isSafeLocal = url.startsWith("/") && !url.startsWith("//");
  return !url || (!isHttp && !isSafeLocal && !path.endsWith(".pdf")) ? "/cv" : url;
}

function isExternalCvUrl(url: string) {
  return url !== "/cv" && (/^https?:\/\//i.test(url) || url.toLowerCase().split(/[?#]/)[0].endsWith(".pdf"));
}

export function AboutSection({ profile }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [portraitUrl, setPortraitUrl] = useState(profile.portraitUrl || DEFAULT_PORTRAIT);

  useEffect(() => {
    setPortraitUrl(profile.portraitUrl || DEFAULT_PORTRAIT);
  }, [profile.portraitUrl]);

  const cvUrl = normalizeCvUrl(profile.cvUrl);
  const externalCv = isExternalCvUrl(cvUrl);
  const cvDownload = externalCv && cvUrl.toLowerCase().split(/[?#]/)[0].endsWith(".pdf");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".skill-bar-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-panel",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-[#141418] bg-studio-grain border-b border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-[32px] border border-white/12 bg-[#0A0A0C] p-6 sm:p-10 lg:grid-cols-12 shadow-2xl">
          {/* Left Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default" className="font-mono text-[11px]">
                  <Award className="h-3 w-3" />
                  {profile.experienceYears}+ Years Experience
                </Badge>
                <Badge variant="cyan" className="font-mono text-[11px]">
                  <MapPin className="h-3 w-3" />
                  {profile.location}
                </Badge>
              </div>

              <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
                {profile.name}
              </h2>

              <p className="font-mono text-xs uppercase tracking-wider text-[#FCD34D]">
                {profile.title}
              </p>

              <img
                src={portraitUrl}
                alt={`${profile.name} portrait`}
                width={240}
                height={288}
                onError={() => {
                  if (portraitUrl !== DEFAULT_PORTRAIT) setPortraitUrl(DEFAULT_PORTRAIT);
                }}
                className="h-48 w-40 rounded-2xl border border-white/10 bg-[#141418] object-cover"
              />

              <p className="text-sm sm:text-base leading-relaxed text-gray-300">
                {profile.bio}
              </p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-5">
              <div className="rounded-2xl border border-white/10 bg-[#141418] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#06B6D4]">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </div>
                <div className="mt-1 font-[family-name:var(--font-syne)] text-lg font-bold text-white">
                  {profile.educationInstitution}
                </div>
                <div className="text-xs text-gray-400">
                  {profile.educationDegree}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button size="sm" onClick={scrollToContact}>
                  Hire Pulak
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
                <Button size="sm" variant="secondary" asChild>
                  {externalCv ? (
                    <a href={cvUrl} target="_blank" rel="noopener noreferrer" download={cvDownload}>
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
          </motion.div>

          {/* Right Skills & Tools Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="skills-panel lg:col-span-7 flex flex-col justify-between space-y-6 rounded-3xl border border-white/10 bg-[#141418] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#06B6D4]">
                  Technical Arsenal
                </span>
                <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white mt-0.5">
                  Skills &amp; Production Software
                </h3>
              </div>
              <span className="font-mono text-xs text-gray-400">
                Print-Ready Mastery
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.skills.map((skill, idx) => {
                const isCyan = idx % 2 === 1;
                return (
                  <motion.div
                    key={skill.id}
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-white/10 bg-[#0A0A0C]/80 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">
                        {skill.name}
                      </span>
                      <span
                        className={
                          isCyan
                            ? "font-mono text-xs text-[#06B6D4]"
                            : "font-mono text-xs text-[#FCD34D]"
                        }
                      >
                        {skill.level}%
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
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

                    <p className="text-[11px] leading-relaxed text-gray-400">
                      {skill.note}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
