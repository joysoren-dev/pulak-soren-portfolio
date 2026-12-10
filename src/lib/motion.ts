import type { Transition, Variants } from "framer-motion";

/**
 * Shared Print-Editorial Motion Language
 * Crisp deceleration curve modeled after precision press registration.
 */
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.85,
};

export const EDITORIAL_DURATIONS = {
  micro: 0.18,
  fast: 0.28,
  base: 0.44,
  slow: 0.62,
  heroCycleMs: 4600,
} as const;

export const EDITORIAL_TRANSITION: Transition = {
  duration: EDITORIAL_DURATIONS.base,
  ease: EDITORIAL_EASE,
};

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 0.12 as const,
};

export const editorialRevealVariants: Variants = {
  hidden: { opacity: 0.01, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: EDITORIAL_DURATIONS.base,
      ease: EDITORIAL_EASE,
    },
  },
};

export const editorialStaggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

export const editorialTap = {
  scale: 0.985,
};

export const editorialCardHover = {
  y: -4,
  transition: {
    duration: EDITORIAL_DURATIONS.fast,
    ease: EDITORIAL_EASE,
  },
};
