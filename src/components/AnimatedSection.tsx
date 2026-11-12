import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const AnimatedSection = ({ children, className = "", delay = 0, direction = "up" }: Props) => {
  const shouldReduceMotion = useReducedMotion();

  const getInitialPosition = () => {
    if (shouldReduceMotion || direction === "none") return { opacity: 0, x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { opacity: 0, y: 35, x: 0 };
      case "down":
        return { opacity: 0, y: -35, x: 0 };
      case "left":
        return { opacity: 0, x: -45, y: 0 };
      case "right":
        return { opacity: 0, x: 45, y: 0 };
      default:
        return { opacity: 0, y: 35, x: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0.3 : 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
