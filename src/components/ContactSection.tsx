"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Check,
  Copy,
  Mail,
  MapPin,
  PackageCheck,
  Send,
} from "lucide-react";
import { DESIGNER_PROFILE } from "@/data/profile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type InquiryPurpose = "hiring" | "client";

export function ContactSection() {
  const [purpose, setPurpose] = useState<InquiryPurpose>("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleOrProjectType, setRoleOrProjectType] = useState(
    "Rotogravure / Flexible Packaging Series"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const clientOptions = [
    "Rotogravure / Flexible Packaging Series",
    "Labels & Folding Box Packaging",
    "Logo & Brand Identity System",
    "Print Catalog / Exhibition Collateral",
  ];

  const hiringOptions = [
    "Full-Time Packaging / Print Designer",
    "Remote Senior Visual Designer",
    "Pre-Press & Rotogravure Consultant",
    "Contract Brand & Packaging Lead",
  ];

  const currentOptions = purpose === "client" ? clientOptions : hiringOptions;

  const handlePurposeChange = (next: InquiryPurpose) => {
    setPurpose(next);
    setRoleOrProjectType(
      next === "client" ? clientOptions[0] : hiringOptions[0]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    // Ready to wire to POST /api/contact when backend persistence is added
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-canvas-dark bg-print-grain border-b border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Info & Availability */}
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="electric" className="font-mono text-[11px] uppercase">
              <span className="h-2 w-2 rounded-full bg-accent-electric" />
              Let&apos;s Collaborate
            </Badge>

            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-ink-silver sm:text-4xl">
              Have a packaging rollout or design role in mind?
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-ink-slate">
              Whether you&apos;re launching a multi-SKU FMCG pouch line or hiring an
              experienced rotogravure and visual communication specialist, send over
              your brief or opportunity details.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-canvas-charcoal p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-palette-lime/15 text-palette-lime">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-slate">
                      Direct Email
                    </div>
                    <div className="truncate text-sm font-semibold text-white">
                      {DESIGNER_PROFILE.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-canvas-elevated px-3 py-1.5 text-xs font-medium text-ink-silver transition-colors hover:border-palette-lime hover:text-palette-lime cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent-electric" />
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
                href={DESIGNER_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-canvas-charcoal p-4 transition-colors hover:border-palette-cerulean/60"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-palette-cerulean/15 text-palette-cerulean">
                    <svg
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-slate">
                      LinkedIn Profile
                    </div>
                    <div className="text-sm font-semibold text-white">
                      linkedin.com/in/pulak-soren
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-palette-cerulean">
                  Connect →
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-canvas-charcoal/50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-palette-seafoam/15 text-palette-seafoam">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-slate">
                    Location &amp; Remote Status
                  </div>
                  <div className="text-sm font-medium text-ink-silver">
                    Based in {DESIGNER_PROFILE.location} • Available Worldwide (Remote &amp; On-site)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-canvas-charcoal p-6 sm:p-8 shadow-2xl">
              {/* Purpose Toggle */}
              <div className="mb-6">
                <span className="mb-2.5 block font-mono text-[11px] uppercase tracking-widest text-ink-slate">
                  Select Inquiry Purpose
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-canvas-dark p-1.5">
                  <button
                    type="button"
                    onClick={() => handlePurposeChange("client")}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                      purpose === "client"
                        ? "bg-palette-lime text-canvas-dark shadow-sm"
                        : "text-ink-slate hover:text-ink-silver"
                    )}
                  >
                    <PackageCheck className="h-4 w-4" />
                    Client Design Project
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePurposeChange("hiring")}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                      purpose === "hiring"
                        ? "bg-palette-cerulean text-white shadow-sm"
                        : "text-ink-slate hover:text-ink-silver"
                    )}
                  >
                    <Briefcase className="h-4 w-4" />
                    Hiring / Job Opportunity
                  </button>
                </div>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-palette-lime/30 bg-palette-lime/8 p-8 text-center space-y-4"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-electric/20 text-accent-electric">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                    Inquiry Ready &amp; Captured
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-ink-slate">
                    Thank you, <strong className="text-white">{name}</strong>. Your{" "}
                    {purpose === "client"
                      ? "packaging & design project inquiry"
                      : "hiring opportunity"}{" "}
                    for <span className="text-palette-lime">{roleOrProjectType}</span> has been
                    formatted for Pulak Soren.
                  </p>
                  <Button variant="secondary" size="sm" onClick={resetForm}>
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs text-ink-slate"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariq Rahman"
                        className="w-full rounded-xl border border-white/15 bg-canvas-dark px-4 py-3 text-sm text-white placeholder:text-ink-slate/50 focus:border-palette-lime focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs text-ink-slate"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-canvas-dark px-4 py-3 text-sm text-white placeholder:text-ink-slate/50 focus:border-palette-lime focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-type"
                      className="block font-mono text-xs text-ink-slate"
                    >
                      {purpose === "client"
                        ? "Project Type"
                        : "Role / Opportunity Type"}
                    </label>
                    <select
                      id="contact-type"
                      value={roleOrProjectType}
                      onChange={(e) => setRoleOrProjectType(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-canvas-dark px-4 py-3 text-sm text-white focus:border-palette-lime focus:outline-none"
                    >
                      {currentOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-canvas-dark">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs text-ink-slate"
                    >
                      Brief / Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        purpose === "client"
                          ? "Share SKU count, substrate/pouch format, target timeline..."
                          : "Share team details, role scope, remote/full-time arrangement..."
                      }
                      className="w-full rounded-xl border border-white/15 bg-canvas-dark px-4 py-3 text-sm text-white placeholder:text-ink-slate/50 focus:border-palette-lime focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-mono text-[11px] text-ink-slate">
                      Typically responds within 24 hours.
                    </span>
                    <Button type="submit" size="lg">
                      Send Inquiry
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
