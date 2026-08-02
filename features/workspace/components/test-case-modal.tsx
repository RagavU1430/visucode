"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles, X, Sliders, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TestCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRun: (testCase1: string, testCase2: string) => void;
  defaultTestCase1?: string;
  defaultTestCase2?: string;
  programTitle?: string;
}

export function TestCaseModal({
  isOpen,
  onClose,
  onRun,
  defaultTestCase1 = "[64, 34, 25, 12, 22, 11, 90]",
  defaultTestCase2 = "23",
  programTitle = "Python Script",
}: TestCaseModalProps) {
  const [tc1, setTc1] = useState(defaultTestCase1);
  const [tc2, setTc2] = useState(defaultTestCase2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRun(tc1, tc2);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl z-10"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                  <Sliders className="size-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Configure Test Cases</h3>
                  <p className="text-xs text-muted">Provide test inputs before running {programTitle}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-muted hover:bg-background hover:text-foreground"
                aria-label="Close test cases modal"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Test Case Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Test Case 1 */}
              <div className="space-y-1.5">
                <label className="flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="flex size-4 items-center justify-center rounded bg-primary/20 text-[10px] font-bold text-primary">1</span>
                    Test Case 1 (Primary Input / Array / Value)
                  </span>
                  <span className="font-mono text-[10px] text-muted">test_case_1</span>
                </label>
                <input
                  type="text"
                  value={tc1}
                  onChange={(e) => setTc1(e.target.value)}
                  placeholder="e.g. [64, 34, 25, 12, 22, 11, 90] or 'hello'"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-mono text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-2xs"
                />
              </div>

              {/* Test Case 2 */}
              <div className="space-y-1.5">
                <label className="flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="flex size-4 items-center justify-center rounded bg-primary/20 text-[10px] font-bold text-primary">2</span>
                    Test Case 2 (Secondary Parameter / Target / Size)
                  </span>
                  <span className="font-mono text-[10px] text-muted">test_case_2</span>
                </label>
                <input
                  type="text"
                  value={tc2}
                  onChange={(e) => setTc2(e.target.value)}
                  placeholder="e.g. 23 or 5"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-mono text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-2xs"
                />
              </div>

              {/* Information Note */}
              <div className="rounded-xl border border-primary/30 bg-primary-soft/30 p-3 text-[11px] text-muted flex items-start gap-2">
                <Sparkles className="size-4 text-primary shrink-0 mt-0.5" />
                <p>
                  These test inputs will be injected as <code className="font-mono text-foreground">test_case_1</code> and <code className="font-mono text-foreground">test_case_2</code> into your Python environment and saved for execution visual trace.
                </p>
              </div>

              {/* Preset quick buttons */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] font-medium text-muted self-center mr-1">Presets:</span>
                <button
                  type="button"
                  onClick={() => { setTc1("[10, 20, 30, 40, 50]"); setTc2("30"); }}
                  className="rounded-lg border border-border bg-background px-2 py-1 text-[10px] font-mono text-muted hover:text-foreground hover:bg-card"
                >
                  [10, 20...], 30
                </button>
                <button
                  type="button"
                  onClick={() => { setTc1("'python'"); setTc2("5"); }}
                  className="rounded-lg border border-border bg-background px-2 py-1 text-[10px] font-mono text-muted hover:text-foreground hover:bg-card"
                >
                  &apos;python&apos;, 5
                </button>
                <button
                  type="button"
                  onClick={() => { setTc1("12"); setTc2("8"); }}
                  className="rounded-lg border border-border bg-background px-2 py-1 text-[10px] font-mono text-muted hover:text-foreground hover:bg-card"
                >
                  12, 8
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onClose}
                  className="h-9 text-xs border-border text-muted hover:text-foreground"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="h-9 gap-1.5 text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm"
                >
                  <Play className="size-3.5 fill-current" />
                  Run Script with Test Cases
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
