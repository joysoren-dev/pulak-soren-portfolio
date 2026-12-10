"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  editorialCardHover,
} from "@/lib/motion";
import type { ServiceItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative bg-[var(--studio-bg)] border-b border-[var(--studio-border)] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={EDITORIAL_VIEWPORT}
          transition={{ duration: EDITORIAL_DURATIONS.base, ease: EDITORIAL_EASE }}
          className="max-w-2xl space-y-3"
        >
          <Badge variant="default" className="font-mono text-[11px] uppercase">
            <Sparkles className="h-3 w-3" />
            Specialized Capabilities
          </Badge>
          <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight text-[var(--studio-text)] sm:text-5xl">
            End-to-End{" "}
            <em className="italic text-[#D97706] dark:text-[#FCD34D]">
              Design &amp; Pre-Press
            </em>{" "}
            Services
          </h2>
          <p className="text-sm sm:text-base text-[var(--studio-muted)] leading-relaxed">
            Tailored for FMCG manufacturers, packaging converters, agencies, and
            growing consumer brands worldwide.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, idx) => {
            const isCyan = service.accent === "cyan";
            const isCoral = service.accent === "coral";
            return (
              <motion.div
                key={service.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0.01, y: 14 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={EDITORIAL_VIEWPORT}
                transition={{
                  duration: EDITORIAL_DURATIONS.base,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={
                  prefersReducedMotion ? undefined : editorialCardHover
                }
                className={cn(
                  "rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 sm:p-8 shadow-sm transition-colors",
                  isCyan
                    ? "hover:border-[#06B6D4]/60"
                    : isCoral
                      ? "hover:border-[#F43F5E]/60"
                      : "hover:border-[#F59E0B]/60"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-widest",
                        isCyan
                          ? "text-[#0891B2] dark:text-[#22D3EE]"
                          : isCoral
                            ? "text-[#E11D48] dark:text-[#FB7185]"
                            : "text-[#D97706] dark:text-[#FCD34D]"
                      )}
                    >
                      0{idx + 1} • {service.subtitle}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-bold text-[var(--studio-text)]">
                      {service.title}
                    </h3>
                  </div>
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      isCyan
                        ? "bg-[#06B6D4]/15 text-[#0891B2] dark:text-[#22D3EE]"
                        : isCoral
                          ? "bg-[#F43F5E]/15 text-[#E11D48] dark:text-[#FB7185]"
                          : "bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FCD34D]"
                    )}
                  >
                    <Layers className="h-5 w-5" />
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--studio-border)] pt-4">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--studio-text)]"
                    >
                      <CheckCircle2
                        className={cn(
                          "h-4 w-4 shrink-0",
                          isCyan
                            ? "text-[#06B6D4]"
                            : isCoral
                              ? "text-[#F43F5E]"
                              : "text-[#F59E0B]"
                        )}
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
