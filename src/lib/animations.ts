import { Variants, Transition } from "framer-motion";

// Ultra-smooth Apple-grade easing curve
export const ultraSmoothEase = [0.16, 1, 0.3, 1];

// Default smooth transition
export const transitionSmooth: Transition = {
  duration: 0.75,
  ease: ultraSmoothEase,
};

// Gentle slow transition for large elements
export const transitionSlow: Transition = {
  duration: 1.0,
  ease: ultraSmoothEase,
};

// Fluid, cushioned spring physics for interactive elements (hover, tap, toggles)
export const transitionFluidSpring: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 22,
  mass: 0.8,
};

// Snappy spring for small icons and active pills
export const transitionSnappySpring: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
};

// Fade up with soft blur (eliminates harsh pop-ins)
export const fadeUpBlurVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      delay: custom * 0.1,
      ease: ultraSmoothEase,
    },
  }),
};

// Slide in from left with soft blur
export const slideLeftBlurVariants: Variants = {
  hidden: { opacity: 0, x: -50, filter: "blur(6px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      delay,
      ease: ultraSmoothEase,
    },
  }),
};

// Slide in from right with soft blur
export const slideRightBlurVariants: Variants = {
  hidden: { opacity: 0, x: 50, filter: "blur(6px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      delay,
      ease: ultraSmoothEase,
    },
  }),
};

// Scale up entrance with blur
export const scaleUpBlurVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, filter: "blur(8px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      delay,
      ease: ultraSmoothEase,
    },
  }),
};

// Stagger container
export const staggerContainer = (staggerDelay = 0.08, delayChildren = 0.05): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

// Card hover animation variant with smooth lift
export const smoothCardHover = {
  rest: { y: 0, transition: { duration: 0.4, ease: ultraSmoothEase } },
  hover: {
    y: -6,
    transition: { duration: 0.4, ease: ultraSmoothEase },
  },
};
