"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Play, 
  Save, 
  Sparkles, 
  User, 
  Check, 
  Edit2, 
  Menu, 
  PanelRight,
  Terminal,
  Code2
} from "lucide-react";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";

interface TopNavProps {
  title: string;
  onTitleChange: (newTitle: string) => void;
  onSave: () => void;
  onRun: () => void;
  onVisualize: () => void;
  isSaving: boolean;
  isExecuting: boolean;
  isDirty: boolean;
  onToggleSidebar: () => void;
  onToggleRightPanel: () => void;
  onToggleConsole: () => void;
  isRightPanelOpen: boolean;
  isConsoleOpen: boolean;
  userName?: string;
  userEmail?: string;
}

export function TopNav({
  title,
  onTitleChange,
  onSave,
  onRun,
  onVisualize,
  isSaving,
  isExecuting,
  isDirty,
  onToggleSidebar,
  onToggleRightPanel,
  onToggleConsole,
  isRightPanelOpen,
  isConsoleOpen,
  userName = "Learner",
}: TopNavProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(title);

  const handleTitleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (tempTitle.trim()) {
      onTitleChange(tempTitle.trim());
    } else {
      setTempTitle(title);
    }
    setIsEditingTitle(false);
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-border bg-card/90 px-3 backdrop-blur-md sm:px-4">
      {/* Left section: Toggle, Logo, Breadcrumb, File Name */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-1.5 text-muted transition-colors hover:bg-background hover:text-foreground"
          aria-label="Toggle Navigation Sidebar"
        >
          <Menu className="size-5" />
        </button>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/dashboard" className="flex items-center gap-1.5 transition-opacity hover:opacity-80">
            <SiteLogo />
          </Link>
          <span className="text-muted/40 font-mono text-sm">/</span>
          <span className="text-xs font-medium text-muted uppercase tracking-wider">Workspace</span>
          <span className="text-muted/40 font-mono text-sm">/</span>
        </div>

        {/* Editable Title */}
        <div className="flex items-center gap-1.5 min-w-0">
          {isEditingTitle ? (
            <form onSubmit={handleTitleSubmit} className="flex items-center gap-1">
              <input
                type="text"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onBlur={() => handleTitleSubmit()}
                autoFocus
                className="h-7 w-40 sm:w-56 rounded-md border border-primary bg-background px-2 text-xs font-semibold text-foreground outline-none shadow-sm"
              />
              <button
                type="submit"
                className="rounded-md p-1 text-primary hover:bg-primary-soft"
                aria-label="Confirm title edit"
              >
                <Check className="size-3.5" />
              </button>
            </form>
          ) : (
            <button
              onClick={() => {
                setTempTitle(title);
                setIsEditingTitle(true);
              }}
              className="group flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors hover:bg-background/80 text-left min-w-0"
              title="Click to rename program"
            >
              <Code2 className="size-4 text-primary shrink-0" />
              <span className="truncate text-xs font-semibold text-foreground sm:text-sm">
                {title}
              </span>
              {isDirty && (
                <span className="size-1.5 rounded-full bg-amber-500 shrink-0" title="Unsaved changes" />
              )}
              <Edit2 className="size-3 text-muted/0 transition-opacity group-hover:text-muted shrink-0" />
            </button>
          )}
        </div>
      </div>

      {/* Center section: Python Badge */}
      <div className="hidden items-center justify-center lg:flex">
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted shadow-2xs">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] font-semibold text-foreground">Python 3.12</span>
          <span className="text-muted/50">|</span>
          <span className="text-[11px]">Interactive Workspace</span>
        </div>
      </div>

      {/* Right section: Action Buttons & Profile */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Save button */}
        <Button
          variant="outline"
          size="sm"
          onClick={onSave}
          disabled={isSaving}
          className="h-8 gap-1.5 text-xs font-medium border-border/80 hover:bg-background hover:text-foreground"
          title="Save Program (Ctrl + S)"
        >
          <Save className="size-3.5 text-muted" />
          <span className="hidden sm:inline">Save</span>
        </Button>

        {/* Run button */}
        <Button
          size="sm"
          onClick={onRun}
          disabled={isExecuting}
          className="h-8 gap-1.5 bg-emerald-600 font-semibold text-white hover:bg-emerald-500 shadow-sm"
          title="Execute Code (Ctrl + Enter)"
        >
          <Play className={`size-3.5 fill-current ${isExecuting ? "animate-spin" : ""}`} />
          <span>{isExecuting ? "Running..." : "Run"}</span>
        </Button>

        {/* Visualize button */}
        <Button
          size="sm"
          onClick={onVisualize}
          className="h-8 gap-1.5 bg-gradient-to-r from-primary to-indigo-600 font-semibold text-white hover:opacity-95 shadow-sm"
          title="Visualize Execution Trace (Ctrl + Shift + V)"
        >
          <Sparkles className="size-3.5" />
          <span className="hidden sm:inline">Visualize</span>
        </Button>

        <div className="h-4 w-px bg-border/60 mx-0.5 hidden sm:block" />

        {/* Console Toggle */}
        <button
          onClick={onToggleConsole}
          className={`rounded-lg p-1.5 transition-colors ${
            isConsoleOpen
              ? "bg-primary-soft text-primary"
              : "text-muted hover:bg-background hover:text-foreground"
          }`}
          title="Toggle Terminal Console"
          aria-label="Toggle Terminal Console"
        >
          <Terminal className="size-4" />
        </button>

        {/* Right Info Panel Toggle */}
        <button
          onClick={onToggleRightPanel}
          className={`rounded-lg p-1.5 transition-colors ${
            isRightPanelOpen
              ? "bg-primary-soft text-primary"
              : "text-muted hover:bg-background hover:text-foreground"
          }`}
          title="Toggle Program Information"
          aria-label="Toggle Program Information"
        >
          <PanelRight className="size-4" />
        </button>

        {/* User Profile */}
        <Link
          href="/dashboard"
          className="ml-1 flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
          title={`Signed in as ${userName}`}
        >
          <User className="size-3.5" />
        </Link>
      </div>
    </header>
  );
}
