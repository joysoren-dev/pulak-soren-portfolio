"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Eye,
  Film,
  Layers,
  Ruler,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { GalleryFrame } from "@/types/portfolio";
import { EDITORIAL_DURATIONS, EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CaseStudyGalleryProps {
  frames: GalleryFrame[];
  projectTitle: string;
  videoUrl?: string;
  mockupVideoUrl?: string;
}

const KIND_LABELS: Record<
  GalleryFrame["kind"],
  { label: string; icon: React.ElementType }
> = {
  mockup: { label: "3D / Shelf Mockup", icon: Eye },
  artwork: { label: "Flat Mechanical", icon: Layers },
  dieline: { label: "Keyline & Separation", icon: Ruler },
  detail: { label: "Finish & Foil Detail", icon: Sparkles },
};

export function CaseStudyGallery({
  frames,
  projectTitle,
  videoUrl,
  mockupVideoUrl,
}: CaseStudyGalleryProps) {
  const activeVideoUrl = videoUrl?.trim() || mockupVideoUrl?.trim() || "";
  const hasVideo = Boolean(activeVideoUrl);
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(frames[0]?.id ?? "");
  const [zoomed, setZoomed] = useState(false);

  const isVideoSelected = activeId === "__video__" && hasVideo;
  const activeFrame = frames.find((f) => f.id === activeId) ?? frames[0];
  if (!activeFrame && !hasVideo) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {frames.map((frame) => {
            const meta = KIND_LABELS[frame.kind];
            const Icon = meta.icon;
            const isActive = !isVideoSelected && frame.id === activeFrame?.id;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => {
                  setActiveId(frame.id);
                  setZoomed(false);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-[0.985] cursor-pointer",
                  isActive
                    ? "bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12]"
                    : "border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:border-[#F59E0B]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {frame.title}
              </button>
            );
          })}

          {hasVideo && (
            <button
              type="button"
              onClick={() => {
                setActiveId("__video__");
                setZoomed(false);
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-[0.985] cursor-pointer",
                isVideoSelected
                  ? "bg-gradient-to-r from-[#F43F5E] to-[#FB7185] text-white"
                  : "border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:border-[#F43F5E]"
              )}
            >
              <Film className="h-3.5 w-3.5" />
              Motion Mockup (.mp4)
            </button>
          )}
        </div>

        {!isVideoSelected && (
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--studio-text)] hover:border-[#06B6D4] active:scale-[0.985] transition-transform cursor-pointer"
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
        )}
      </div>

      <div className="overflow-hidden rounded-3xl border border-[var(--studio-border)] bg-[var(--studio-surface)] shadow-2xl">
        <div className="relative overflow-auto bg-[var(--studio-elevated)] p-4 sm:p-8 flex items-center justify-center min-h-[340px] sm:min-h-[480px]">
          <AnimatePresence mode="wait">
            {isVideoSelected && activeVideoUrl ? (
              <motion.video
                key="video-frame"
                src={activeVideoUrl}
                controls
                muted
                loop
                playsInline
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                className="max-h-[540px] w-full max-w-3xl rounded-2xl shadow-lg bg-black"
              />
            ) : (
              activeFrame && (
                <motion.img
                  key={activeFrame.id}
                  src={activeFrame.src || (activeFrame.kind === "artwork" ? "/artworks/aroma-gold-artwork.svg" : "/artworks/aroma-gold-mockup.svg")}
                  alt={`${projectTitle} - ${activeFrame.title}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0.4, scale: 0.985 }
                  }
                  animate={{ opacity: 1, scale: zoomed ? 1.6 : 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{
                    duration: EDITORIAL_DURATIONS.fast,
                    ease: EDITORIAL_EASE,
                  }}
                  onClick={() => setZoomed((z) => !z)}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = activeFrame.kind === "artwork" ? "/artworks/aroma-gold-artwork.svg" : "/artworks/aroma-gold-mockup.svg"; }}
                  className={cn(
                    "max-h-[540px] w-auto rounded-2xl shadow-lg transition-transform duration-300",
                    zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  )}
                />
              )
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--studio-border)] bg-[var(--studio-surface)] px-6 py-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#0891B2] dark:text-[#22D3EE]">
              {isVideoSelected
                ? "Motion Packaging Mockup"
                : activeFrame
                  ? KIND_LABELS[activeFrame.kind].label
                  : ""}
            </span>
            <p className="text-sm font-medium text-[var(--studio-text)] mt-0.5">
              {isVideoSelected
                ? "360° packaging showcase motion preview."
                : activeFrame?.caption}
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--studio-muted)]">
            {isVideoSelected
              ? "MP4 Video"
              : `Frame ${frames.findIndex((f) => f.id === activeFrame?.id) + 1} / ${frames.length}`}
          </span>
        </div>
      </div>
    </div>
  );
}
