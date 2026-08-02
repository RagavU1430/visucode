"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Info, 
  Clock, 
  FileText, 
  Code2, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  X,
  Cpu
} from "lucide-react";
import type { ExecutionState } from "../types/workspace";

interface RightPanelProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  lastSaved: string | null;
  executionState: ExecutionState;
}

export function RightPanel({
  isOpen,
  onClose,
  code,
  lastSaved,
  executionState,
}: RightPanelProps) {
  // Statistics calculation
  const linesCount = code ? code.split("\n").length : 0;
  const charCount = code ? code.length : 0;
  const wordCount = code.trim() ? code.trim().split(/\s+/).length : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 280 }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 280 }}
          className="relative flex h-full flex-col border-l border-border bg-card overflow-hidden shrink-0"
        >
          {/* Header */}
          <div className="flex h-12 items-center justify-between border-b border-border/80 px-4">
            <div className="flex items-center gap-2">
              <Info className="size-4 text-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Program Info</h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-md p-1 text-muted hover:bg-background hover:text-foreground"
              aria-label="Close Info Panel"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Quick Metrics */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                <FileText className="size-3.5 text-primary" />
                <span>Code Statistics</span>
              </h4>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                  <p className="text-[10px] text-muted uppercase font-medium">Lines</p>
                  <p className="text-base font-bold font-mono text-foreground mt-0.5">{linesCount}</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                  <p className="text-[10px] text-muted uppercase font-medium">Words</p>
                  <p className="text-base font-bold font-mono text-foreground mt-0.5">{wordCount}</p>
                </div>
                <div className="col-span-2 rounded-xl border border-border/70 bg-background/60 p-2.5">
                  <p className="text-[10px] text-muted uppercase font-medium">Characters</p>
                  <p className="text-base font-bold font-mono text-foreground mt-0.5">{charCount}</p>
                </div>
              </div>
            </div>

            {/* Program Details */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                <Code2 className="size-3.5 text-primary" />
                <span>Environment Specs</span>
              </h4>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-background/40 p-2 border border-border/50">
                  <span className="text-muted">Language</span>
                  <span className="font-mono font-semibold text-foreground">Python 3.12</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-background/40 p-2 border border-border/50">
                  <span className="text-muted">Encoder</span>
                  <span className="font-mono text-foreground">UTF-8</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-background/40 p-2 border border-border/50">
                  <span className="text-muted">Last Saved</span>
                  <span className="font-mono text-[11px] text-foreground flex items-center gap-1">
                    <Clock className="size-3 text-muted" />
                    {lastSaved ? new Date(lastSaved).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Not saved yet"}
                  </span>
                </div>
              </div>
            </div>

            {/* Execution Status */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                <Cpu className="size-3.5 text-primary" />
                <span>Execution Status</span>
              </h4>

              <div className="rounded-xl border border-border/70 bg-background/60 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">Status</span>
                  {executionState.status === "idle" && (
                    <span className="text-xs font-semibold text-muted font-mono">Idle</span>
                  )}
                  {executionState.status === "running" && (
                    <span className="text-xs font-semibold text-amber-500 font-mono flex items-center gap-1">
                      <span className="size-2 rounded-full bg-amber-500 animate-ping" />
                      Running...
                    </span>
                  )}
                  {executionState.status === "success" && (
                    <span className="text-xs font-semibold text-emerald-500 font-mono flex items-center gap-1">
                      <CheckCircle2 className="size-3.5 text-emerald-500" />
                      Passed
                    </span>
                  )}
                  {executionState.status === "error" && (
                    <span className="text-xs font-semibold text-rose-500 font-mono flex items-center gap-1">
                      <AlertCircle className="size-3.5 text-rose-500" />
                      Error
                    </span>
                  )}
                </div>

                {executionState.executionTimeMs !== null && (
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-border/40">
                    <span className="text-muted">Exec Time</span>
                    <span className="font-mono font-semibold text-foreground">{executionState.executionTimeMs}ms</span>
                  </div>
                )}
              </div>
            </div>

            {/* Prepared Space for Phase 4 Execution Trace Plugin */}
            <div className="rounded-2xl border border-dashed border-primary/40 bg-primary-soft/30 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <Sparkles className="size-4 shrink-0" />
                <span>Phase 4 Plug-in Ready</span>
              </div>
              <p className="text-[11px] text-muted leading-relaxed">
                This panel is designed for the visual execution trace engine coming in Phase 4. Call stacks, variable inspect windows, and AST step timelines will render here naturally.
              </p>
              <div className="flex items-center gap-1.5 pt-1 text-[10px] font-mono text-primary/80">
                <Layers className="size-3" />
                <span>AST & Stack Trace Ready</span>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
