"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_DURATIONS, EDITORIAL_EASE } from "@/lib/motion";
import type { ProfileDTO } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileDTO;
}

export function Footer({ profile }: FooterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="bg-[var(--studio-surface)] text-[var(--studio-muted)] transition-colors">
      <div className="h-1 w-full bg-cmyk-bar" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-[family-name:var(--font-syne)] text-base font-bold text-[var(--studio-text)]">
              {profile.name}
            </div>
            <div className="font-mono text-xs text-[var(--studio-muted)]">
              {profile.title} • {profile.location}
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-xs font-medium">
            {[
              { label: "Work", href: "/#work" },
              { label: "Craft & Print", href: "/#craft" },
              { label: "Services", href: "/#services" },
              { label: "About", href: "/#about" },
              { label: "CV", href: profile.cvUrl || "/cv" },
              { label: "Admin", href: "/admin" },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                transition={{
                  duration: EDITORIAL_DURATIONS.micro,
                  ease: EDITORIAL_EASE,
                }}
              >
                <Link
                  href={item.href}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--studio-border)] pt-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <span>Vibrant Studio Portfolio • CMYK Pre-Press Discipline</span>
        </div>
      </div>
    </footer>
  );
}
