"use client";

import { motion } from "framer-motion";

interface AnimatedCheckProps {
  className?: string;
  onComplete?: () => void;
}

function CheckPath({ onComplete }: { onComplete?: () => void }) {
  return (
    <motion.path
      d="M22 37.5 L32 47.5 L50 27"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.4, delay: 0.55, ease: "easeOut" }}
      onAnimationComplete={onComplete}
    />
  );
}

function AnimatedCheck({ className, onComplete }: AnimatedCheckProps) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.circle
        cx="36"
        cy="36"
        r="33"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
      <CheckPath onComplete={onComplete} />
    </svg>
  );
}

function SuccessfulCheck({ className, onComplete }: AnimatedCheckProps) {
  return (
    <div className={`relative ${className ?? ""}`} aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-success/20 blur-xl" />
      <div className="relative flex size-full items-center justify-center rounded-full bg-success-soft text-success">
        <AnimatedCheck className="size-3/4" onComplete={onComplete} />
      </div>
    </div>
  );
}

export { AnimatedCheck, SuccessfulCheck };
