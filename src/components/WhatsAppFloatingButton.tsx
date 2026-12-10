"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import {
  EDITORIAL_DURATIONS,
  EDITORIAL_EASE,
  editorialTap,
} from "@/lib/motion";

interface WhatsAppFloatingButtonProps {
  whatsapp: string;
  designerName: string;
}

export function WhatsAppFloatingButton({
  whatsapp,
  designerName,
}: WhatsAppFloatingButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const digits = whatsapp.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    `Hello ${designerName}, I'd like to discuss a packaging / design project.`
  );
  const href = `https://wa.me/${digits}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quick inquiry on WhatsApp"
      initial={prefersReducedMotion ? false : { opacity: 0.01, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : editorialTap}
      transition={{ duration: EDITORIAL_DURATIONS.fast, ease: EDITORIAL_EASE }}
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 rounded-full border border-[#06B6D4]/45 bg-[var(--studio-surface)]/95 px-4 py-3 text-sm font-semibold text-[var(--studio-text)] shadow-2xl backdrop-blur-xl hover:border-[#F59E0B]"
    >
      <span className="relative flex h-3 w-3">
        {!prefersReducedMotion && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
      </span>
      <MessageCircle className="h-5 w-5 text-emerald-500 transition-transform group-hover:rotate-6" />
      <span className="hidden sm:inline font-mono text-xs tracking-wide group-hover:text-[#F59E0B]">
        WhatsApp
      </span>
    </motion.a>
  );
}
