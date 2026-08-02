"use client";

import { motion } from "framer-motion";

function FloatingChip({
  className,
  delay,
  children,
}: {
  className?: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function AuthIllustration() {
  return (
    <div
      className="relative hidden min-h-screen items-center justify-center overflow-hidden bg-foreground lg:flex"
      aria-hidden="true"
    >
      <div
        className="bg-dot-grid absolute inset-0 opacity-10"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-panel backdrop-blur-sm"
        >
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="ml-3 h-2 w-24 rounded-full bg-white/15" />
          </div>

          <div className="mt-6 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary">
                <span className="ml-0.5 size-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
              </span>
              <div className="h-2 w-40 rounded-full bg-white/25" />
            </div>
            <div className="ml-9 space-y-2.5 border-l-2 border-primary/50 pl-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-32 rounded-full bg-white/20" />
                <span className="size-3 rounded-full bg-warning" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-24 rounded-full bg-white/15" />
                <span className="size-3 rounded-full bg-success" />
              </div>
              <div className="h-2 w-36 rounded-full bg-white/25" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-white/10">
                <span className="size-2 rounded-full bg-success" />
              </span>
              <div className="h-2 w-24 rounded-full bg-white/20" />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
            <div className="h-2 w-16 rounded-full bg-white/15" />
            <div className="h-2 w-8 rounded-full bg-primary/70" />
            <div className="h-2 w-12 rounded-full bg-white/15" />
            <div className="h-2 w-6 rounded-full bg-success/70" />
          </div>
        </motion.div>

        <FloatingChip
          delay={0.7}
          className="absolute -right-2 top-16 rounded-xl border border-white/10 bg-white/[0.08] px-3.5 py-2.5 shadow-panel backdrop-blur-sm"
        >
          <p className="text-[11px] font-semibold text-white">Streak</p>
          <p className="text-[11px] text-white/60">12 days · keep going</p>
        </FloatingChip>

        <FloatingChip
          delay={0.9}
          className="absolute -left-2 bottom-24 rounded-xl border border-white/10 bg-white/[0.08] px-3.5 py-2.5 shadow-panel backdrop-blur-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-success/20 text-success">
              <svg viewBox="0 0 16 16" className="size-3" fill="none">
                <path
                  d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <p className="text-[11px] font-semibold text-white">
                Quiz passed
              </p>
              <p className="text-[11px] text-white/60">Recursion · 4/4</p>
            </div>
          </div>
        </FloatingChip>
      </div>
    </div>
  );
}

export { AuthIllustration };
