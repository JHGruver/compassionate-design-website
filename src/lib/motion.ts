import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion language for the whole site.
 * Every animation should pull its easing, duration and spring from here
 * so the site moves as one system.
 */

// Easings
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]; // expo-ish, soft landing
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
export const EASE_SOFT: [number, number, number, number] = [0.4, 0, 0.2, 1];

// Durations (seconds)
export const DURATION = {
  fast: 0.25,
  base: 0.5,
  slow: 0.8,
  page: 0.7,
} as const;

// Springs
export const SPRING = {
  soft: { type: "spring", stiffness: 180, damping: 24, mass: 0.9 } as Transition,
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.7 } as Transition,
  press: { type: "spring", stiffness: 600, damping: 30 } as Transition,
};

export const TRANSITION_BASE: Transition = { duration: DURATION.slow, ease: EASE_OUT };

// Reveal variants (delay is applied through `custom`).
// No CSS filters here: they are expensive on phones and break position:fixed children.
export const revealVariants: Record<string, Variants> = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: (d = 0) => ({ opacity: 1, transition: { duration: DURATION.slow, ease: EASE_OUT, delay: d } }),
  },
  fadeInUp: {
    hidden: { opacity: 0, y: 32 },
    visible: (d = 0) => ({
      opacity: 1, y: 0,
      transition: { duration: DURATION.slow, ease: EASE_OUT, delay: d },
    }),
  },
  fadeInDown: {
    hidden: { opacity: 0, y: -32 },
    visible: (d = 0) => ({
      opacity: 1, y: 0,
      transition: { duration: DURATION.slow, ease: EASE_OUT, delay: d },
    }),
  },
  fadeInLeft: {
    hidden: { opacity: 0, x: -32 },
    visible: (d = 0) => ({
      opacity: 1, x: 0,
      transition: { duration: DURATION.slow, ease: EASE_OUT, delay: d },
    }),
  },
  fadeInRight: {
    hidden: { opacity: 0, x: 32 },
    visible: (d = 0) => ({
      opacity: 1, x: 0,
      transition: { duration: DURATION.slow, ease: EASE_OUT, delay: d },
    }),
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: (d = 0) => ({
      opacity: 1, scale: 1,
      transition: { duration: DURATION.base + 0.1, ease: EASE_OUT, delay: d },
    }),
  },
};

// Reduced-motion version: no movement, quick fade only
export const reducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (d = 0) => ({ opacity: 1, transition: { duration: 0.2, delay: Math.min(d, 0.1) } }),
};

// Stagger container for lists / grids
export const staggerContainer = (stagger = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

// Page transition
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 18 },
  enter: {
    opacity: 1, y: 0,
    transition: { duration: DURATION.page, ease: EASE_OUT },
  },
};

// Modal / overlay
export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE_SOFT } },
  exit: { opacity: 0, transition: { duration: DURATION.fast, ease: EASE_SOFT } },
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { ...SPRING.soft } },
  exit: { opacity: 0, y: 16, scale: 0.98, transition: { duration: DURATION.fast, ease: EASE_SOFT } },
};

// Press / hover micro-interactions
export const tapPress = { scale: 0.97 };
export const hoverLift = { y: -4 };
