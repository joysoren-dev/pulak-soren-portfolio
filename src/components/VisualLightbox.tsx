"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioProject } from "@/types/portfolio";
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
  item: PortfolioProject | null;
  items: PortfolioProject[];
  onClose: () => void;
  onSelectItem: (item: PortfolioProject) => void;
}

export function VisualLightbox({
  item,
  items,
  onClose,
  onSelectItem,
}: VisualLightboxProps) {
  const [viewMode, setViewMode] = useState<"mockup" | "artwork">("mockup");
  const [zoom, setZoom] = useState(1);

  if (!item) return null;

  const currentIdx = items.findIndex((p) => p.id === item.id);
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < items.length - 1;

  const activeSrc =
    viewMode === "mockup" ? item.mockupImage : item.artworkImage;

  const handleZoomIn = () => setZoom((z) => Math.min(2.4, +(z + 0.35).toFixed(2)));
  const handleZoomOut = () => setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)));
  const handleResetZoom = () => setZoom(1);

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl border-white/15 bg-canvas-charcoal p-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left / Main Canvas */}
          <div className="lg:col-span-8 flex flex-col bg-paper-warm text-ink-charcoal">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper-border bg-paper-white px-4 py-3">
              {/* Mockup vs Flat Artwork Toggle */}
              <div className="inline-flex rounded-full border border-ink-charcoal/15 bg-paper-warm p-1">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("mockup");
                    setZoom(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                    viewMode === "mockup"
                      ? "bg-ink-charcoal text-palette-lime shadow-sm"
                      : "text-ink-muted hover:text-ink-charcoal"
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
                      ? "bg-ink-charcoal text-palette-lime shadow-sm"
                      : "text-ink-muted hover:text-ink-charcoal"
                  )}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Flat Artwork
                </button>
              </div>

              {/* Zoom Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-charcoal/15 bg-white text-ink-charcoal hover:border-palette-cobalt disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-xs font-semibold text-ink-charcoal">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= 2.4}
                  aria-label="Zoom in"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-charcoal/15 bg-white text-ink-charcoal hover:border-palette-cobalt disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    aria-label="Reset zoom"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-charcoal/15 bg-white text-ink-charcoal hover:border-palette-cobalt cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Viewport */}
            <div
              className="relative flex-1 min-h-[340px] sm:min-h-[450px] max-h-[65vh] overflow-auto flex items-center justify-center p-4 select-none"
              onClick={() => setZoom((z) => (z === 1 ? 1.7 : 1))}
              title="Click to toggle zoom"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${item.id}-${viewMode}`}
                  src={activeSrc}
                  alt={`${item.title} (${viewMode})`}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: zoom }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.2 }}
                  style={{ transformOrigin: "center center" }}
                  className={cn(
                    "max-h-[58vh] w-auto rounded-xl shadow-md transition-transform duration-200",
                    zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                  )}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Concept Note & Metadata */}
          <div className="lg:col-span-4 flex flex-col justify-between p-6 text-ink-silver bg-canvas-charcoal">
            <div className="space-y-4 pr-6">
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="teal" className="font-mono text-[10px] uppercase">
                    Visual Collection
                  </Badge>
                  <span className="font-mono text-xs text-ink-slate">
                    {item.year}
                  </span>
                </div>
                <DialogTitle className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white pt-1">
                  {item.title}
                </DialogTitle>
                <DialogDescription className="text-xs font-mono text-palette-lime">
                  {item.subtitle}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink-slate">
                  Concept &amp; Print Note
                </div>
                <p className="text-sm leading-relaxed text-ink-silver">
                  {item.conceptNote ?? item.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-canvas-dark/60 p-3 text-xs">
                <div>
                  <div className="font-mono text-[10px] uppercase text-ink-slate">
                    Client
                  </div>
                  <div className="font-medium text-white mt-0.5">
                    {item.client}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-ink-slate">
                    Role
                  </div>
                  <div className="font-medium text-white mt-0.5">
                    {item.role}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="darkMuted"
                    className="text-[11px] font-mono"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Bottom Prev / Next Navigation */}
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => hasPrev && onSelectItem(items[currentIdx - 1])}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-ink-silver hover:border-palette-lime hover:text-palette-lime disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <span className="font-mono text-xs text-ink-slate">
                {currentIdx + 1} / {items.length}
              </span>
              <button
                type="button"
                disabled={!hasNext}
                onClick={() => hasNext && onSelectItem(items[currentIdx + 1])}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-ink-silver hover:border-palette-lime hover:text-palette-lime disabled:opacity-35 cursor-pointer"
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
