"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "figure";
}

const motionElements = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  figure: motion.figure,
} as const;

function FadeIn({ children, className, delay = 0, as = "div" }: FadeInProps) {
  const Component = motionElements[as];
  return (
    <Component
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-64px" }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </Component>
  );
}

export { FadeIn };
