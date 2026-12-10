"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Send,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
} from "@/lib/motion";
import type { ProfileDTO } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ContactSectionProps {
  profile: ProfileDTO;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [purpose, setPurpose] = useState<"client" | "hiring">("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(
    "Rotogravure / Flexible Packaging"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const clientOpts = [
    "Rotogravure / Flexible Packaging",
    "FMCG Pouches & Labels",
    "Brand Identity & Logo System",
    "Print & Exhibition Collateral",
  ];
  const hiringOpts = [
    "Full-Time Senior Packaging Designer",
    "Remote Packaging / Print Specialist",
    "Pre-Press & Separation Consultant",
  ];
  const options = purpose === "client" ? clientOpts : hiringOpts;

  const whatsappDigits = profile.whatsapp.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${profile.name}, I'd like to inquire about a design project.`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unsupported
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const socialItems = [
    { label: "LinkedIn", url: profile.socials.linkedin },
    { label: "Behance", url: profile.socials.behance },
    { label: "Facebook", url: profile.socials.facebook },
    { label: "Instagram", url: profile.socials.instagram },
  ].filter((s) => Boolean(s.url));

  return (
    <section
      id="contact"
      className="relative bg-[var(--studio-bg)] border-b border-[var(--studio-border)] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.01, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={EDITORIAL_VIEWPORT}
            transition={{ duration: EDITORIAL_DURATIONS.base, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <Badge variant="default" className="font-mono text-[11px] uppercase">
              Let&apos;s Work Together
            </Badge>

            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight text-[var(--studio-text)] sm:text-5xl">
              Ready to launch your next{" "}
              <em className="italic text-[#D97706] dark:text-[#FCD34D]">
                packaging line
              </em>
              ?
            </h2>

            <p className="text-sm sm:text-base text-[var(--studio-muted)] leading-relaxed">
              Reach out directly via email, WhatsApp, or the project brief form
              for full-time roles, remote collaborations, or multi-SKU packaging
              assignments.
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FCD34D]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-[var(--studio-text)]">
                      {profile.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-3 py-1.5 text-xs text-[var(--studio-text)] hover:border-[#F59E0B] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4 transition-colors hover:border-emerald-500/60"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                      WhatsApp Direct
                    </div>
                    <div className="text-sm font-semibold text-[var(--studio-text)]">
                      {profile.whatsapp}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  Chat →
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)]/75 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#0891B2] dark:text-[#22D3EE]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                    Base &amp; Availability
                  </div>
                  <div className="text-sm text-[var(--studio-text)]">
                    {profile.location} • Remote Worldwide
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {socialItems.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 py-2 text-xs font-medium text-[var(--studio-text)] transition-colors hover:border-[#06B6D4] hover:text-[#0891B2] dark:hover:text-[#22D3EE]"
                >
                  {soc.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.01, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={EDITORIAL_VIEWPORT}
            transition={{
              duration: EDITORIAL_DURATIONS.base,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 sm:p-8 shadow-xl">
              <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setPurpose("client");
                    setProjectType(clientOpts[0]);
                  }}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                    purpose === "client"
                      ? "bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12]"
                      : "text-[var(--studio-muted)] hover:text-[var(--studio-text)]"
                  )}
                >
                  <PackageCheck className="h-4 w-4" />
                  Client Design Project
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPurpose("hiring");
                    setProjectType(hiringOpts[0]);
                  }}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                    purpose === "hiring"
                      ? "bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] text-[#0D0E12]"
                      : "text-[var(--studio-muted)] hover:text-[var(--studio-text)]"
                  )}
                >
                  <Briefcase className="h-4 w-4" />
                  Hiring / Job Role
                </button>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[var(--studio-text)]">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-[var(--studio-muted)] max-w-md mx-auto">
                    Thank you, <strong>{name}</strong>. Your inquiry for{" "}
                    <span className="font-semibold text-[#D97706] dark:text-[#FCD34D]">
                      {projectType}
                    </span>{" "}
                    has been prepared. You can also connect immediately via
                    WhatsApp.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setName("");
                        setEmail("");
                        setMessage("");
                        setSubmitted(false);
                      }}
                    >
                      Send Another
                    </Button>
                    <Button size="sm" asChild>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-[var(--studio-muted)]">
                        Your Name *
                      </label>
                      <Input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariq Rahman"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-[var(--studio-muted)]">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-[var(--studio-muted)]">
                      {purpose === "client" ? "Project Scope" : "Role Type"}
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="flex h-10 w-full rounded-xl border border-[var(--studio-border)] bg-[var(--studio-bg)] px-3.5 text-sm text-[var(--studio-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                    >
                      {options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-[var(--studio-muted)]">
                      Project Brief / Message *
                    </label>
                    <Textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share SKU count, substrate/pouch dimensions, or role expectations..."
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-mono text-[11px] text-[var(--studio-muted)]">
                      Typically replies within 24 hours.
                    </span>
                    <Button type="submit" size="lg" className="active:scale-[0.985]">
                      Send Inquiry
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
