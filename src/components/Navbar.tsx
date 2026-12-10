"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ChevronDown,
  Download,
  Lock,
  Menu,
  X,
  Layers,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
} from "@/lib/motion";
import type { ProjectCategory } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface NavbarProps {
  cvUrl?: string;
  activeCategory?: string;
  onSelectCategory?: (category: "All" | ProjectCategory) => void;
}

const CRAFT_DROPDOWN_ITEMS: {
  label: string;
  subtitle: string;
  category: "All" | ProjectCategory;
  targetId: string;
}[] = [
  {
    label: "Rotogravure Prepress",
    subtitle: "6–9 color separations, trapping & cylinder repeats",
    category: "Rotogravure Packaging",
    targetId: "craft",
  },
  {
    label: "Packaging",
    subtitle: "Stand-up pouches, laminated wrappers & cartons",
    category: "Rotogravure Packaging",
    targetId: "work",
  },
  {
    label: "Labels",
    subtitle: "Shrink sleeves, PP bottle wraps & die-cut seals",
    category: "FMCG Pouches & Labels",
    targetId: "work",
  },
  {
    label: "Brand Identity",
    subtitle: "Print-durable logos, monograms & visual systems",
    category: "Brand Identity & Logos",
    targetId: "work",
  },
  {
    label: "Print Collateral",
    subtitle: "InDesign catalogs, POS displays & trade booths",
    category: "Print Collateral",
    targetId: "work",
  },
];

export function Navbar({
  cvUrl = "/cv",
  activeCategory,
  onSelectCategory,
}: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCraftOpen, setMobileCraftOpen] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  });

  const isHome = pathname === "/";

  const scrollToId = (id: string) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push(`/#${id}`);
  };

  const handleCraftSelect = (
    item: (typeof CRAFT_DROPDOWN_ITEMS)[number]
  ) => {
    setMobileOpen(false);
    if (isHome) {
      if (onSelectCategory) onSelectCategory(item.category);
      const el = document.getElementById(item.targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push(
      `/?category=${encodeURIComponent(item.category)}#${item.targetId}`
    );
  };

  const requestedCvUrl = cvUrl.trim();
  const cvPath = requestedCvUrl.toLowerCase().split(/[?#]/)[0];
  const isPdf = cvPath.endsWith(".pdf");
  const isHttpUrl = /^https?:\/\//i.test(requestedCvUrl);
  const isSafeLocalUrl = requestedCvUrl.startsWith("/") && !requestedCvUrl.startsWith("//");
  const normalizedCvUrl = !requestedCvUrl || (!isHttpUrl && !isSafeLocalUrl && !isPdf) ? "/cv" : requestedCvUrl;
  const isGeneratedCv = normalizedCvUrl.toLowerCase().split(/[?#]/)[0] === "/cv";
  const isExternalCv = !isGeneratedCv && (isHttpUrl || isPdf);
  const cvDownload = isExternalCv && (isPdf || !isHttpUrl);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--studio-border)] bg-[var(--studio-nav)] backdrop-blur-xl transition-colors">
      {/* Scroll-Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-cmyk-bar"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
            transition={EDITORIAL_SPRING}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] shadow-sm"
          >
            <div className="grid grid-cols-2 gap-0.5">
              <span className="h-2 w-2 rounded-[2px] bg-[#06B6D4]" />
              <span className="h-2 w-2 rounded-[2px] bg-[#F59E0B]" />
              <span className="h-2 w-2 rounded-[2px] bg-[#F43F5E]" />
              <span className="h-2 w-2 rounded-[2px] bg-[#FCD34D]" />
            </div>
          </motion.div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-syne)] text-base font-bold tracking-tight text-[var(--studio-text)] group-hover:text-[#F59E0B] transition-colors">
              Pulak Soren
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--studio-muted)]">
              Rotogravure &amp; Packaging
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={() => scrollToId("work")}
            className="rounded-full px-4 py-2 text-sm font-medium text-[var(--studio-muted)] transition-colors hover:bg-[var(--studio-elevated)] hover:text-[var(--studio-text)] cursor-pointer"
          >
            Work
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[var(--studio-muted)] transition-colors hover:bg-[var(--studio-elevated)] hover:text-[var(--studio-text)] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                Craft &amp; Print
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-80">
              <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--studio-muted)]">
                Print &amp; Design Disciplines
              </div>
              {CRAFT_DROPDOWN_ITEMS.map((item) => {
                const isSelected = activeCategory === item.category;
                return (
                  <DropdownMenuItem
                    key={item.label}
                    onClick={() => handleCraftSelect(item)}
                    className={cn(
                      isSelected && "bg-[#F59E0B]/12 text-[#F59E0B]"
                    )}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-[11px] text-[var(--studio-muted)]">
                        {item.subtitle}
                      </span>
                    </div>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            onClick={() => scrollToId("services")}
            className="rounded-full px-4 py-2 text-sm font-medium text-[var(--studio-muted)] transition-colors hover:bg-[var(--studio-elevated)] hover:text-[var(--studio-text)] cursor-pointer"
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => scrollToId("about")}
            className="rounded-full px-4 py-2 text-sm font-medium text-[var(--studio-muted)] transition-colors hover:bg-[var(--studio-elevated)] hover:text-[var(--studio-text)] cursor-pointer"
          >
            About
          </button>

          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="rounded-full px-4 py-2 text-sm font-medium text-[var(--studio-muted)] transition-colors hover:bg-[var(--studio-elevated)] hover:text-[var(--studio-text)] cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Right Actions + Light/Dark Toggle */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isExternalCv ? (
            <Button size="sm" asChild className="hidden sm:inline-flex active:scale-[0.985]">
              <a href={normalizedCvUrl} target="_blank" rel="noopener noreferrer" download={cvDownload}>
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
            </Button>
          ) : (
            <Button size="sm" asChild className="hidden sm:inline-flex active:scale-[0.985]">
              <Link href={normalizedCvUrl}>
                <Download className="h-3.5 w-3.5" />
                Download CV
              </Link>
            </Button>
          )}

          <Button
            size="sm"
            variant="secondary"
            asChild
            className="hidden sm:inline-flex active:scale-[0.985]"
          >
            <Link href="/admin">
              <Lock className="h-3.5 w-3.5 text-[#06B6D4]" />
              Admin
            </Link>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:border-[#F59E0B] cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.01, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, height: 0 }
            }
            transition={{
              duration: EDITORIAL_DURATIONS.fast,
              ease: EDITORIAL_EASE,
            }}
            className="lg:hidden overflow-hidden border-t border-[var(--studio-border)] bg-[var(--studio-surface)]"
          >
            <div className="space-y-2 px-4 py-4">
              <button
                type="button"
                onClick={() => scrollToId("work")}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--studio-text)] hover:bg-[var(--studio-elevated)] cursor-pointer"
              >
                Work
              </button>

              <div className="rounded-xl border border-[var(--studio-border)] bg-[var(--studio-bg)] p-2">
                <button
                  type="button"
                  onClick={() => setMobileCraftOpen((v) => !v)}
                  className="flex w-full items-center justify-between px-2 py-2 text-sm font-semibold text-[var(--studio-text)] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#F59E0B]" />
                    Craft &amp; Print
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileCraftOpen && "rotate-180"
                    )}
                  />
                </button>
                {mobileCraftOpen && (
                  <div className="mt-1 space-y-1 pl-2">
                    {CRAFT_DROPDOWN_ITEMS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleCraftSelect(item)}
                        className="block w-full rounded-lg px-3 py-2 text-left text-xs text-[var(--studio-muted)] hover:bg-[var(--studio-elevated)] hover:text-[#F59E0B] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToId("services")}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--studio-text)] hover:bg-[var(--studio-elevated)] cursor-pointer"
              >
                Services
              </button>

              <button
                type="button"
                onClick={() => scrollToId("about")}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--studio-text)] hover:bg-[var(--studio-elevated)] cursor-pointer"
              >
                About
              </button>

              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--studio-text)] hover:bg-[var(--studio-elevated)] cursor-pointer"
              >
                Contact
              </button>

              <div className="grid grid-cols-2 gap-2 pt-2">
                {isExternalCv ? (
                  <Button size="sm" asChild>
                    <a href={normalizedCvUrl} target="_blank" rel="noopener noreferrer" download={cvDownload}>
                      <Download className="h-3.5 w-3.5" />
                      Download CV
                    </a>
                  </Button>
                ) : (
                  <Button size="sm" asChild>
                    <Link href={normalizedCvUrl} onClick={() => setMobileOpen(false)}>
                      <Download className="h-3.5 w-3.5" />
                      Download CV
                    </Link>
                  </Button>
                )}
                <Button size="sm" variant="secondary" asChild>
                  <Link href="/admin" onClick={() => setMobileOpen(false)}>
                    <Lock className="h-3.5 w-3.5 text-[#06B6D4]" />
                    Admin
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
