"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingHireBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 520) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHireClick = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2 w-[92vw] max-w-xl"
        >
          <div className="flex items-center justify-between gap-3 rounded-full border border-white/15 bg-canvas-charcoal/92 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-electric opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-electric" />
              </span>
              <p className="truncate text-xs sm:text-sm font-medium text-ink-silver">
                Available for hire / packaging &amp; branding projects
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Button size="sm" onClick={handleHireClick}>
                Hire Pulak
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss availability bar"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink-slate transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

