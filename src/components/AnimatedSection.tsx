import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ultraSmoothEase } from "@/lib/animations";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const AnimatedSection = ({ children, className = "", delay = 0, direction = "up" }: Props) => {
  const shouldReduceMotion = useReducedMotion();

  const getInitialPosition = () => {
    if (shouldReduceMotion || direction === "none") {
      return { opacity: 0, x: 0, y: 0, filter: "none" };
    }
    switch (direction) {
      case "up":
        return { opacity: 0, y: 35, x: 0, filter: "blur(6px)" };
      case "down":
        return { opacity: 0, y: -35, x: 0, filter: "blur(6px)" };
      case "left":
        return { opacity: 0, x: -45, y: 0, filter: "blur(6px)" };
      case "right":
        return { opacity: 0, x: 45, y: 0, filter: "blur(6px)" };
      default:
        return { opacity: 0, y: 35, x: 0, filter: "blur(6px)" };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0.35 : 0.8,
        delay,
        ease: ultraSmoothEase,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
