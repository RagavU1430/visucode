"use client";

import React from "react";
import type { EditorPosition } from "../types/workspace";

interface StatusBarProps {
  position: EditorPosition;
  isDirty: boolean;
  isSaving: boolean;
}

export function StatusBar({ position, isDirty, isSaving }: StatusBarProps) {
  return (
    <footer className="flex h-6 w-full items-center justify-between border-t border-border/60 bg-card px-3 text-[11px] font-mono text-muted select-none">
      {/* Left side: Workspace environment status */}
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-foreground font-semibold">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Python Workspace
        </span>
        <span className="text-border">|</span>
        <span className="hidden sm:inline">Code Visualizer 1.0</span>
      </div>

      {/* Right side: Language, Encoding, Saved status, Line/Col */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Saved status */}
        <span className="flex items-center gap-1">
          {isSaving ? (
            <span className="text-amber-500 font-semibold animate-pulse">Saving...</span>
          ) : isDirty ? (
            <span className="text-amber-500 font-medium">● Unsaved</span>
          ) : (
            <span className="text-emerald-500 font-medium">✓ Saved</span>
          )}
        </span>

        <span className="text-border">|</span>

        {/* Encoding */}
        <span className="hidden xs:inline">UTF-8</span>

        <span className="text-border hidden xs:inline">|</span>

        {/* Language */}
        <span className="font-semibold text-foreground">Python</span>

        <span className="text-border">|</span>

        {/* Line & Column */}
        <span className="text-foreground font-semibold">
          Ln {position.lineNumber}, Col {position.column}
        </span>
      </div>
    </footer>
  );
}
