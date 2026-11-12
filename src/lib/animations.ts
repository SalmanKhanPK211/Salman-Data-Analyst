import { Variants, Transition } from "framer-motion";

// Consistent easing curves
export const transitionSmooth: Transition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
};

export const transitionSlow: Transition = {
  duration: 0.85,
  ease: [0.22, 1, 0.36, 1],
};

export const transitionSpring: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 24,
};

// Fade up animation
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Fade in animation
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: "easeOut",
    },
  }),
};

// Slide in from left
export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -45 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Slide in from right
export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 45 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Scale up entrance
export const scaleUpVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Stagger container
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: (staggerDelay = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  }),
};

// Word / letter stagger for headings
export const wordStaggerVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};
