"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodePlayground } from "@/components/landing/code-playground";
import { stats } from "@/lib/content";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[13px] font-medium text-muted shadow-card">
              <span className="size-1.5 rounded-full bg-success" />
              Learn by seeing, not memorizing
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl"
          >
            Understand Code.
            <br />
            <span className="text-primary">Don&apos;t Just Read It.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted"
          >
            Visualize every line of code with animations, AI explanations, and
            interactive learning.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href="/register">
                Start Learning
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#demo">
                <Play className="size-4 fill-current" />
                Watch Demo
              </a>
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-6"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </dd>
                <dd className="mt-0.5 text-[13px] text-muted">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
          id="demo"
          className="scroll-mt-24"
        >
          <CodePlayground />
        </motion.div>
      </div>
    </section>
  );
}

export { Hero };
