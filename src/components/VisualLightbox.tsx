"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  Layers,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioProjectDTO } from "@/types/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface VisualLightboxProps {
  item: PortfolioProjectDTO | null;
  items: PortfolioProjectDTO[];
  onClose: () => void;
  onSelectItem: (item: PortfolioProjectDTO) => void;
}

export function VisualLightbox({
  item,
  items,
  onClose,
  onSelectItem,
}: VisualLightboxProps) {
  const [viewMode, setViewMode] = useState<"mockup" | "artwork" | "video">(
    "mockup"
  );
  const [zoom, setZoom] = useState(1);

  if (!item) return null;

  const activeVideoUrl = item.videoUrl?.trim() || item.mockupVideoUrl?.trim() || "";
  const hasVideo = Boolean(activeVideoUrl);
  const currentIdx = items.findIndex((p) => p.id === item.id);
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < items.length - 1;
  const activeSrc = viewMode === "artwork"
    ? item.artworkImage || "/artworks/aroma-gold-artwork.svg"
    : item.mockupImage || "/artworks/aroma-gold-mockup.svg";

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl border-[var(--studio-border)] bg-[var(--studio-surface)] p-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Viewport */}
          <div className="lg:col-span-8 flex flex-col bg-[var(--studio-bg)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 py-3">
              <div className="inline-flex rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("mockup");
                    setZoom(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                    viewMode === "mockup"
                      ? "bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12]"
                      : "text-[var(--studio-muted)] hover:text-[var(--studio-text)]"
                  )}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Mockup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("artwork");
                    setZoom(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                    viewMode === "artwork"
                      ? "bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12]"
                      : "text-[var(--studio-muted)] hover:text-[var(--studio-text)]"
                  )}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Flat Artwork
                </button>
                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("video");
                      setZoom(1);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                      viewMode === "video"
                        ? "bg-gradient-to-r from-[#F43F5E] to-[#FB7185] text-white"
                        : "text-[var(--studio-muted)] hover:text-[var(--studio-text)]"
                    )}
                  >
                    <Film className="h-3.5 w-3.5" />
                    Video (.mp4)
                  </button>
                )}
              </div>

              {viewMode !== "video" && (
                <div className="flex items-center gap-1.5 pr-8">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)))
                    }
                    disabled={zoom <= 1}
                    aria-label="Zoom out"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] hover:border-[#F59E0B] disabled:opacity-40 cursor-pointer"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[44px] text-center font-mono text-xs text-[var(--studio-text)]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.min(2.4, +(z + 0.35).toFixed(2)))
                    }
                    disabled={zoom >= 2.4}
                    aria-label="Zoom in"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] hover:border-[#F59E0B] disabled:opacity-40 cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  {zoom > 1 && (
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      aria-label="Reset zoom"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)] hover:border-[#F59E0B] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div
              className="relative flex-1 min-h-[340px] sm:min-h-[450px] max-h-[65vh] overflow-auto flex items-center justify-center p-4 select-none"
              onClick={() =>
                viewMode !== "video" && setZoom((z) => (z === 1 ? 1.65 : 1))
              }
            >
              <AnimatePresence mode="wait">
                {viewMode === "video" && activeVideoUrl ? (
                  <motion.video
                    key={`${item.id}-video`}
                    src={activeVideoUrl}
                    controls
                    muted
                    loop
                    playsInline
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    className="max-h-[56vh] w-full max-w-2xl rounded-xl shadow-lg bg-black"
                  />
                ) : (
                  <motion.img
                    key={`${item.id}-${viewMode}`}
                    src={activeSrc}
                    alt={`${item.title} (${viewMode})`}
                    initial={{ opacity: 0.4, scale: 0.97 }}
                    animate={{ opacity: 1, scale: zoom }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.2 }}
                    style={{ transformOrigin: "center center" }}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = viewMode === "artwork" ? "/artworks/aroma-gold-artwork.svg" : "/artworks/aroma-gold-mockup.svg"; }}
                    className={cn(
                      "max-h-[56vh] w-auto rounded-xl shadow-lg",
                      zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                    )}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-4 flex flex-col justify-between p-6 bg-[var(--studio-surface)]">
            <div className="space-y-4 pr-4">
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="cyan" className="font-mono text-[10px]">
                    {item.category}
                  </Badge>
                  <span className="font-mono text-xs text-[var(--studio-muted)]">
                    {item.year}
                  </span>
                </div>
                <DialogTitle className="font-[family-name:var(--font-syne)] text-xl font-bold pt-1">
                  {item.title}
                </DialogTitle>
                <DialogDescription className="text-xs font-mono text-[#D97706] dark:text-[#FCD34D]">
                  {item.subtitle}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2 border-t border-[var(--studio-border)] pt-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--studio-muted)]">
                  Design &amp; Print Note
                </div>
                <p className="text-sm leading-relaxed text-[var(--studio-text)]">
                  {item.conceptNote || item.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-3 text-xs">
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                    Client
                  </div>
                  <div className="font-medium text-[var(--studio-text)] mt-0.5">
                    {item.client}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--studio-muted)]">
                    Role
                  </div>
                  <div className="font-medium text-[var(--studio-text)] mt-0.5">
                    {item.role}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="muted" className="font-mono text-[10px]">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--studio-border)] pt-4">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => hasPrev && onSelectItem(items[currentIdx - 1])}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--studio-border)] px-3.5 py-1.5 text-xs text-[var(--studio-text)] hover:border-[#F59E0B] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <span className="font-mono text-xs text-[var(--studio-muted)]">
                {currentIdx + 1} / {items.length}
              </span>
              <button
                type="button"
                disabled={!hasNext}
                onClick={() => hasNext && onSelectItem(items[currentIdx + 1])}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--studio-border)] px-3.5 py-1.5 text-xs text-[var(--studio-text)] hover:border-[#F59E0B] disabled:opacity-35 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
