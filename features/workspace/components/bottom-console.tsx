"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal, 
  AlertTriangle, 
  ListFilter, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Maximize2, 
  Minimize2,
  CheckCircle2
} from "lucide-react";
import type { ConsoleOutput, ExecutionState } from "../types/workspace";

interface BottomConsoleProps {
  isOpen: boolean;
  onToggle: () => void;
  outputs: ConsoleOutput[];
  onClear: () => void;
  executionState: ExecutionState;
}

export function BottomConsole({
  isOpen,
  onToggle,
  outputs,
  onClear,
  executionState,
}: BottomConsoleProps) {
  const [activeConsoleTab, setActiveConsoleTab] = useState<"output" | "errors" | "logs">("output");
  const [isExpanded, setIsExpanded] = useState(false);

  const errorOutputs = outputs.filter((o) => o.type === "error");

  return (
    <div className="relative border-t border-border bg-[#090D12] text-slate-200 transition-all">
      {/* Console Top Header Bar */}
      <div className="flex h-9 items-center justify-between border-b border-border/40 px-4 bg-[#0D1117]/90 select-none">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={onToggle}
            className="flex items-center gap-1.5 rounded px-1.5 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800"
          >
            {isOpen ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
            <Terminal className="size-3.5 text-primary" />
            <span className="font-mono uppercase tracking-wider text-[11px]">Console</span>
          </button>

          {/* Console Tabs */}
          {isOpen && (
            <div className="ml-2 flex items-center gap-1 border-l border-border/40 pl-3">
              <button
                onClick={() => setActiveConsoleTab("output")}
                className={`flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  activeConsoleTab === "output"
                    ? "bg-slate-800 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <span>Output</span>
                <span className="rounded-full bg-slate-700/60 px-1.5 py-0.2 text-[9px] font-mono">
                  {outputs.filter((o) => o.type === "output" || o.type === "system").length}
                </span>
              </button>

              <button
                onClick={() => setActiveConsoleTab("errors")}
                className={`flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  activeConsoleTab === "errors"
                    ? "bg-rose-950/80 text-rose-300 font-semibold"
                    : "text-slate-400 hover:text-rose-300"
                }`}
              >
                <AlertTriangle className="size-3 text-rose-400" />
                <span>Errors</span>
                {errorOutputs.length > 0 && (
                  <span className="rounded-full bg-rose-900/60 px-1.5 py-0.2 text-[9px] font-mono font-bold text-rose-300">
                    {errorOutputs.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveConsoleTab("logs")}
                className={`flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  activeConsoleTab === "logs"
                    ? "bg-slate-800 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <ListFilter className="size-3" />
                <span>Logs</span>
              </button>
            </div>
          )}
        </div>

        {/* Execution Metrics & Right Controls */}
        <div className="flex items-center gap-3">
          {executionState.executionTimeMs !== null && (
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <CheckCircle2 className="size-3 text-emerald-400" />
              {executionState.executionTimeMs}ms
            </span>
          )}

          {isOpen && (
            <>
              <button
                onClick={onClear}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-400 transition-colors"
                title="Clear Terminal Output"
                aria-label="Clear Terminal Output"
              >
                <Trash2 className="size-3.5" />
              </button>

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                title={isExpanded ? "Collapse Console Height" : "Maximize Console Height"}
                aria-label="Maximize Console Height"
              >
                {isExpanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Terminal Output Area */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: isExpanded ? 360 : 180 }}
            exit={{ height: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 280 }}
            className="overflow-y-auto p-4 font-mono text-xs leading-relaxed"
          >
            {activeConsoleTab === "output" && (
              <div className="space-y-1">
                {outputs.length === 0 ? (
                  <p className="text-slate-600 italic">Click &quot;Run&quot; (Ctrl+Enter) to execute your Python script.</p>
                ) : (
                  outputs.map((out) => {
                    if (out.type === "system") {
                      return (
                        <p key={out.id} className="text-slate-500 text-[11px] font-medium border-y border-slate-800/60 py-1 my-1">
                          {out.message}
                        </p>
                      );
                    }
                    if (out.type === "error") {
                      return (
                        <p key={out.id} className="text-rose-400 whitespace-pre-wrap font-mono">
                          {out.message}
                        </p>
                      );
                    }
                    return (
                      <div key={out.id} className="flex items-start gap-3 group">
                        <span className="text-[10px] text-slate-600 select-none">{out.timestamp}</span>
                        <span className="text-emerald-400 font-semibold select-none">&gt;</span>
                        <span className="text-slate-200 whitespace-pre-wrap flex-1">{out.message}</span>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeConsoleTab === "errors" && (
              <div className="space-y-2">
                {errorOutputs.length === 0 ? (
                  <p className="text-emerald-500/80 font-mono">No execution errors reported. Clean run!</p>
                ) : (
                  errorOutputs.map((err) => (
                    <div key={err.id} className="rounded-lg border border-rose-900/50 bg-rose-950/20 p-3 text-rose-300">
                      <p className="text-[10px] text-rose-400 font-bold uppercase tracking-wider mb-1">Traceback Error</p>
                      <pre className="whitespace-pre-wrap font-mono text-xs">{err.message}</pre>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeConsoleTab === "logs" && (
              <div className="space-y-1 text-slate-400 text-[11px]">
                {outputs.map((log) => (
                  <div key={log.id} className="flex items-center gap-2 border-b border-slate-900/40 py-1">
                    <span className="text-slate-600 font-mono">{log.timestamp}</span>
                    <span className={`uppercase font-bold text-[9px] px-1 rounded ${
                      log.type === "error" ? "bg-rose-950 text-rose-400" : "bg-slate-800 text-slate-300"
                    }`}>
                      {log.type}
                    </span>
                    <span className="truncate">{log.message}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
