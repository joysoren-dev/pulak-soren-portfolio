"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { EDITORIAL_DURATIONS } from "@/lib/motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPathnameRef = useRef(pathname);

  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;

    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.01, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: EDITORIAL_DURATIONS.fast,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [pathname, prefersReducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={containerRef} className="flex min-h-full flex-1 flex-col">
        {children}
      </div>
    </MotionConfig>
  );
}
