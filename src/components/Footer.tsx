import React from "react";
import Link from "next/link";
import { SteppedEmblem } from "@/components/SteppedEmblem";
import { DESIGNER_PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-canvas-dark text-ink-slate">
      {/* Signature 7-step spectrum hairline */}
      <div className="h-1 w-full bg-spectrum-gradient" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <SteppedEmblem size={30} />
            <div>
              <div className="font-[family-name:var(--font-syne)] text-sm font-bold text-ink-silver">
                Pulak Soren
              </div>
              <div className="font-mono text-[11px] text-ink-slate">
                Rotogravure, Print &amp; Packaging Specialist • {DESIGNER_PROFILE.location}
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <Link href="/#work" className="hover:text-palette-lime transition-colors">
              Work
            </Link>
            <Link href="/#craft" className="hover:text-palette-lime transition-colors">
              Craft &amp; Print
            </Link>
            <Link href="/#about" className="hover:text-palette-lime transition-colors">
              About
            </Link>
            <Link href="/cv" className="hover:text-palette-lime transition-colors">
              CV
            </Link>
            <Link href="/#contact" className="hover:text-palette-lime transition-colors">
              Hire / Inquire
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between font-mono">
          <span>© 2026 Pulak Soren. All rights reserved.</span>
          <span className="text-ink-slate/80">
            Crafted for print precision &amp; digital clarity.
          </span>
        </div>
      </div>
    </footer>
  );
}

