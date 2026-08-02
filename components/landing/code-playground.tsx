"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import {
  BUBBLE_SORT_CODE,
  DEFAULT_ARRAY,
  buildBubbleSortSteps,
  type SortStep,
} from "@/lib/simulator/bubble-sort";
import { cn } from "@/lib/utils";

type Token = { text: string; className?: string };

const KEYWORDS = new Set(["def", "for", "in", "range", "if", "not", "break", "return"]);

function tokenize(line: string): Token[] {
  return line
    .split(/(\b\w+\b|[=<>+!:,()\[\].])/g)
    .filter((part) => part.length > 0)
    .map((part) => {
      let className: string | undefined;
      if (KEYWORDS.has(part)) className = "text-primary";
      else if (/^[a-zA-Z_]\w*$/.test(part)) className = "text-[#b45309]";
      else if (/^\d+$/.test(part)) className = "text-[#15803d]";
      return { text: part, className };
    });
}

const tokenLines = BUBBLE_SORT_CODE.map(tokenize);

function CodePanel({ currentLine }: { currentLine: number }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-background/40" aria-hidden="true">
      <div className="overflow-hidden px-2 py-3">
        {tokenLines.map((tokens, lineIndex) => {
          const isCurrent = lineIndex === currentLine;
          return (
            <div
              key={lineIndex}
              className={cn(
                "relative flex items-center gap-4 rounded-md px-2 py-[3px] font-mono text-[11.5px] leading-5 transition-colors duration-200 sm:text-xs",
                isCurrent ? "bg-primary/[0.08] text-foreground" : "text-foreground/75"
              )}
            >
              <span
                className={cn(
                  "w-4 select-none text-right tabular-nums",
                  isCurrent ? "font-semibold text-primary" : "text-muted/70"
                )}
              >
                {lineIndex + 1}
              </span>
              {isCurrent ? (
                <motion.span
                  layoutId="code-caret"
                  className="absolute -left-0.5 top-1/2 size-1 -translate-y-1/2 rounded-full bg-primary"
                />
              ) : null}
              <span className="flex whitespace-pre">
                {tokens.map((token, i) => (
                  <span key={i} className={token.className}>
                    {token.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function barColor(step: SortStep, index: number, isDone: boolean) {
  if (isDone) return "bg-success";
  if (step.sorted.includes(index)) return "bg-success";
  if (step.comparing?.includes(index)) {
    return step.swapped ? "bg-primary" : "bg-warning";
  }
  return "bg-foreground/15";
}

function Bars({ step, isDone }: { step: SortStep; isDone: boolean }) {
  const max = Math.max(...step.array);
  return (
    <div className="flex h-full items-end justify-center gap-1.5 px-3 sm:gap-2 sm:px-4" aria-hidden="true">
      {step.array.map((value, index) => {
        const label = step.comparing?.includes(index) ? value : undefined;
        return (
          <div
            key={index}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
          >
            <AnimatePresence>
              {label !== undefined ? (
                <motion.span
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="font-mono text-[10px] font-semibold tabular-nums text-foreground"
                >
                  {label}
                </motion.span>
              ) : null}
            </AnimatePresence>
            <motion.div
              layout
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={cn(
                "w-full rounded-t-[4px] transition-colors duration-300",
                barColor(step, index, isDone)
              )}
              style={{ height: `${Math.round((value / max) * 100)}%` }}
            />
          </div>
        );
      })}
    </div>
  );
}

function Controls({
  playing,
  atStart,
  onToggle,
  onStep,
  onReset,
}: {
  playing: boolean;
  atStart: boolean;
  onToggle: () => void;
  onStep: () => void;
  onReset: () => void;
}) {
  return (
    <div className="flex items-center gap-1 border-t border-border bg-card px-2.5 py-2">
      <button
        type="button"
        onClick={onReset}
        disabled={atStart}
        className="inline-flex size-8 items-center justify-center rounded-full text-muted transition-all duration-200 hover:bg-foreground/[0.06] hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        aria-label="Reset animation"
      >
        <RotateCcw className="size-3.5" />
      </button>
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex size-8 items-center justify-center rounded-full text-muted transition-all duration-200 hover:bg-foreground/[0.06] hover:text-foreground"
        aria-label={playing ? "Pause animation" : "Play animation"}
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
      <button
        type="button"
        onClick={onStep}
        disabled={playing}
        className="inline-flex size-8 items-center justify-center rounded-full text-muted transition-all duration-200 hover:bg-foreground/[0.06] hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        aria-label="Step forward"
      >
        <StepForward className="size-3.5" />
      </button>
    </div>
  );
}

function CodePlayground() {
  const reduceMotion = useReducedMotion();
  const steps = useMemo(() => buildBubbleSortSteps(DEFAULT_ARRAY).steps, []);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(!reduceMotion);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const step = steps[stepIndex];
  const isDone = stepIndex === steps.length - 1;

  const clearIntervalRef = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!playing) {
      clearIntervalRef();
      return;
    }
    intervalRef.current = setInterval(() => {
      setStepIndex((index) =>
        index >= steps.length - 1 ? 0 : index + 1
      );
    }, reduceMotion ? 300 : 1500);
    return clearIntervalRef;
  }, [playing, steps.length, reduceMotion, clearIntervalRef]);

  const togglePlay = useCallback(() => setPlaying((value) => !value), []);
  const stepForward = useCallback(() => {
    setStepIndex((index) => (index >= steps.length - 1 ? 0 : index + 1));
  }, [steps.length]);
  const reset = useCallback(() => {
    setPlaying(false);
    setStepIndex(0);
  }, []);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-panel">
        <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-error/80" />
            <span className="size-2.5 rounded-full bg-warning/80" />
            <span className="size-2.5 rounded-full bg-success/80" />
          </div>
          <span className="font-mono text-xs text-muted">bubble_sort.py</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-medium text-primary">
            <span
              className={cn(
                "size-1.5 rounded-full bg-primary transition-opacity",
                playing && "animate-pulse"
              )}
            />
            {isDone ? "Complete" : playing ? "Running" : "Paused"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1.05fr_1fr]">
          <CodePanel currentLine={step.codeLine} />
          <div className="flex h-44 flex-col border-t border-border bg-card sm:h-auto sm:border-l sm:border-t-0">
            <div className="flex items-center justify-between border-b border-border px-3 py-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Array
              </span>
              <span className="font-mono text-[11px] tabular-nums text-muted">
                step {stepIndex + 1}/{steps.length}
              </span>
            </div>
            <div className="min-h-0 flex-1 py-3">
              <Bars step={step} isDone={isDone} />
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-card px-4 py-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18 }}
              className="text-[13px] leading-snug text-foreground/85"
            >
              {step.explanation || "Press play to watch the sort run."}
            </motion.p>
          </AnimatePresence>
        </div>

        <Controls
          playing={playing}
          atStart={stepIndex === 0}
          onToggle={togglePlay}
          onStep={stepForward}
          onReset={reset}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-lifted sm:flex"
      >
        <span className="flex size-6 items-center justify-center rounded-lg bg-success-soft text-success">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
            <path
              d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div className="leading-tight">
          <p className="text-[11px] font-semibold text-foreground">
            Quiz unlocked
          </p>
          <p className="text-[11px] text-muted">Now prove it — 5 questions</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="absolute -right-3 -top-4 hidden rounded-xl border border-border bg-card px-3 py-2 shadow-lifted sm:block"
      >
        <p className="text-[11px] font-semibold text-foreground">
          AI Tutor
        </p>
        <p className="text-[11px] leading-snug text-muted">
          “Why did <span className="font-mono">5</span> swap there?”
        </p>
      </motion.div>
    </div>
  );
}

export { CodePlayground };
