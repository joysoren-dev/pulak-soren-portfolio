"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Layers, Ruler, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryFrame } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface CaseStudyGalleryProps {
  frames: GalleryFrame[];
  projectTitle: string;
}

const KIND_LABELS: Record<GalleryFrame["kind"], { label: string; icon: React.ElementType }> = {
  mockup: { label: "3D / Shelf Mockup", icon: Eye },
  artwork: { label: "Flat Mechanical", icon: Layers },
  dieline: { label: "Keyline & Separation", icon: Ruler },
  detail: { label: "Finish & Foil Detail", icon: Sparkles },
};

export function CaseStudyGallery({ frames, projectTitle }: CaseStudyGalleryProps) {
  const [activeId, setActiveId] = useState(frames[0]?.id ?? "");
  const [zoomed, setZoomed] = useState(false);

  const activeFrame = frames.find((f) => f.id === activeId) ?? frames[0];
  if (!activeFrame) return null;

  return (
    <div className="space-y-4">
      {/* Frame Switcher Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {frames.map((frame) => {
            const meta = KIND_LABELS[frame.kind];
            const Icon = meta.icon;
            const isActive = frame.id === activeFrame.id;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => {
                  setActiveId(frame.id);
                  setZoomed(false);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                  isActive
                    ? "bg-ink-charcoal text-palette-lime shadow-sm"
                    : "border border-ink-charcoal/15 bg-white text-ink-charcoal hover:border-palette-cobalt hover:text-palette-cobalt"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {frame.title}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          className="inline-flex items-center gap-1.5 rounded-full border border-ink-charcoal/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-charcoal hover:border-palette-cobalt cursor-pointer"
        >
          {zoomed ? (
            <>
              <ZoomOut className="h-3.5 w-3.5" /> Reset Zoom
            </>
          ) : (
            <>
              <ZoomIn className="h-3.5 w-3.5" /> Inspect 160%
            </>
          )}
        </button>
      </div>

      {/* Main Frame Canvas */}
      <div className="overflow-hidden rounded-3xl border border-ink-charcoal/12 bg-paper-white shadow-md">
        <div className="relative overflow-auto bg-paper-warm p-4 sm:p-8 flex items-center justify-center min-h-[340px] sm:min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeFrame.id}
              src={activeFrame.src}
              alt={`${projectTitle} - ${activeFrame.title}`}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: zoomed ? 1.6 : 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.25 }}
              onClick={() => setZoomed((z) => !z)}
              className={cn(
                "max-h-[540px] w-auto rounded-2xl shadow-sm transition-transform duration-300",
                zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              )}
            />
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper-border bg-paper-white px-6 py-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-palette-cobalt">
              {KIND_LABELS[activeFrame.kind].label}
            </span>
            <p className="text-sm font-medium text-ink-charcoal mt-0.5">
              {activeFrame.caption}
            </p>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            Frame {frames.findIndex((f) => f.id === activeFrame.id) + 1} /{" "}
            {frames.length}
          </span>
        </div>
      </div>
    </div>
  );
}

