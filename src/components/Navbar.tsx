"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, FileText, Layers } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { WORK_CATEGORIES } from "@/data/categories";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SteppedEmblem } from "@/components/SteppedEmblem";
import { cn } from "@/lib/utils";

interface NavbarProps {
  activeCategory?: string;
  onSelectCategory?: (slug: string) => void;
}

export function Navbar({ activeCategory, onSelectCategory }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(true);

  const isHome = pathname === "/";

  const handleCategoryPick = (slug: string) => {
    setMobileOpen(false);
    if (isHome && onSelectCategory) {
      onSelectCategory(slug);
      const el = document.getElementById("work");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    const query = slug === "all" ? "" : `?category=${encodeURIComponent(slug)}`;
    router.push(`/${query}#work`);
  };

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(hash.replace("#", ""));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`/${hash}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-canvas-dark/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand mark / wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <SteppedEmblem
            size={32}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-syne)] text-base font-bold tracking-tight text-ink-silver group-hover:text-white">
              Pulak Soren
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-slate">
              Rotogravure &amp; Packaging
            </span>
          </div>
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                  isHome
                    ? "text-ink-silver hover:bg-white/8 hover:text-palette-lime"
                    : "text-ink-silver hover:bg-white/8 hover:text-palette-lime"
                )}
              >
                Work
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-80">
              <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-slate">
                Browse by Discipline
              </div>
              {WORK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.slug;
                return (
                  <DropdownMenuItem
                    key={category.id}
                    onClick={() => handleCategoryPick(category.slug)}
                    className={cn(
                      isActive && "bg-palette-lime/12 text-palette-lime"
                    )}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium">{category.label}</span>
                      <span className="text-[11px] text-ink-slate line-clamp-1">
                        {category.shortLabel}
                      </span>
                    </div>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-accent-electric shrink-0" />
                    )}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            onClick={() => handleSectionLink("#craft")}
            className="rounded-full px-4 py-2 text-sm font-medium text-ink-silver transition-colors hover:bg-white/8 hover:text-palette-lime cursor-pointer"
          >
            Craft &amp; Print
          </button>

          <button
            type="button"
            onClick={() => handleSectionLink("#about")}
            className="rounded-full px-4 py-2 text-sm font-medium text-ink-silver transition-colors hover:bg-white/8 hover:text-palette-lime cursor-pointer"
          >
            About
          </button>

          <Link
            href="/cv"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              pathname === "/cv"
                ? "bg-white/10 text-palette-lime"
                : "text-ink-silver hover:bg-white/8 hover:text-palette-lime"
            )}
          >
            <FileText className="h-3.5 w-3.5" />
            CV
          </Link>
        </nav>

        {/* Right: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            onClick={() => handleSectionLink("#contact")}
            className="hidden sm:inline-flex"
          >
            Hire / Inquire
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-canvas-elevated text-ink-silver hover:border-palette-lime hover:text-palette-lime cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-canvas-charcoal"
          >
            <div className="space-y-2 px-4 py-4">
              {/* Mobile collapsible Work sub-items */}
              <div className="rounded-xl border border-white/10 bg-canvas-dark/70 p-2">
                <button
                  type="button"
                  onClick={() => setMobileWorkOpen((v) => !v)}
                  className="flex w-full items-center justify-between px-2 py-2 text-sm font-semibold text-ink-silver cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-palette-lime" />
                    Work Categories
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileWorkOpen && "rotate-180"
                    )}
                  />
                </button>
                {mobileWorkOpen && (
                  <div className="mt-1 space-y-1 pl-2">
                    {WORK_CATEGORIES.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => handleCategoryPick(category.slug)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                          activeCategory === category.slug
                            ? "bg-palette-lime/15 text-palette-lime font-semibold"
                            : "text-ink-slate hover:bg-white/5 hover:text-ink-silver"
                        )}
                      >
                        <span>{category.label}</span>
                        {activeCategory === category.slug && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSectionLink("#craft")}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink-silver hover:bg-white/5 cursor-pointer"
              >
                Craft &amp; Print
              </button>

              <button
                type="button"
                onClick={() => handleSectionLink("#about")}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink-silver hover:bg-white/5 cursor-pointer"
              >
                About
              </button>

              <Link
                href="/cv"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink-silver hover:bg-white/5"
              >
                CV / Resume
              </Link>

              <Button
                className="w-full mt-2"
                onClick={() => handleSectionLink("#contact")}
              >
                Hire / Inquire
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

