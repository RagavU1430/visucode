"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  FolderCode, 
  BookOpen, 
  Star, 
  Clock, 
  Settings, 
  Search, 
  X, 
  Trash2, 
  ChevronRight, 
  FileCode,
  Sparkles,
  Sliders
} from "lucide-react";
import type { Program, ExampleProgram, WorkspaceTab } from "../types/workspace";
import { EXAMPLE_PROGRAMS } from "../data/examples";

interface LeftSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onNewProgram: () => void;
  savedPrograms: Program[];
  currentProgramId: string | null;
  onLoadProgram: (program: Program) => void;
  onLoadExample: (example: ExampleProgram) => void;
  onDeleteProgram: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  editorSettings: {
    fontSize: number;
    wordWrap: "on" | "off";
    lineNumbers: "on" | "off";
    minimap: boolean;
  };
  onUpdateSettings: (settings: Partial<{ fontSize: number; wordWrap: "on" | "off"; lineNumbers: "on" | "off"; minimap: boolean }>) => void;
}

export function LeftSidebar({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  onNewProgram,
  savedPrograms,
  currentProgramId,
  onLoadProgram,
  onLoadExample,
  onDeleteProgram,
  onToggleFavorite,
  editorSettings,
  onUpdateSettings,
}: LeftSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPrograms = savedPrograms.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const favoritePrograms = savedPrograms.filter((p) => p.is_favorite);

  const filteredExamples = EXAMPLE_PROGRAMS.filter((ex) =>
    ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems: { id: WorkspaceTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: "saved", label: "Saved Programs", icon: FolderCode, badge: savedPrograms.length },
    { id: "examples", label: "Example Programs", icon: BookOpen, badge: EXAMPLE_PROGRAMS.length },
    { id: "favorites", label: "Favorites", icon: Star, badge: favoritePrograms.length },
    { id: "recent", label: "Recent", icon: Clock },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-30 bg-black lg:hidden"
          />

          {/* Sidebar Drawer */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 280 }}
            className="fixed inset-y-0 left-0 z-40 flex w-80 flex-col border-r border-border bg-card shadow-lg lg:static lg:z-10 shrink-0"
          >
            {/* Header */}
            <div className="flex h-14 items-center justify-between border-b border-border/80 px-4">
              <div className="flex items-center gap-2">
                <FileCode className="size-4 text-primary" />
                <h2 className="text-xs font-bold tracking-wider text-foreground uppercase">Explorer</h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-md p-1 text-muted hover:bg-background hover:text-foreground lg:hidden"
                aria-label="Close Explorer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* New Program Button */}
            <div className="p-3 border-b border-border/60">
              <button
                onClick={() => {
                  onNewProgram();
                  if (window.innerWidth < 1024) onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary-hover active:scale-[0.98]"
              >
                <Plus className="size-4" />
                <span>New Program</span>
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap border-b border-border/60 p-2 gap-1 bg-background/50">
              {navItems.map(({ id, label, icon: Icon, badge }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    onClick={() => onSelectTab(id)}
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-card text-primary font-semibold shadow-2xs border border-border/80"
                        : "text-muted hover:text-foreground hover:bg-card/50"
                    }`}
                  >
                    <Icon className="size-3.5" />
                    <span>{label}</span>
                    {badge !== undefined && (
                      <span className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] ${
                        isActive ? "bg-primary-soft text-primary font-bold" : "bg-muted/15 text-muted"
                      }`}>
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search Input for lists */}
            {(activeTab === "saved" || activeTab === "examples" || activeTab === "favorites" || activeTab === "recent") && (
              <div className="p-3 border-b border-border/40">
                <div className="relative flex items-center">
                  <Search className="absolute left-2.5 size-3.5 text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${activeTab}...`}
                    className="w-full rounded-lg border border-border bg-background py-1.5 left-8 pl-8 pr-3 text-xs text-foreground outline-none focus:border-primary placeholder:text-muted/70"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2 text-muted hover:text-foreground"
                    >
                      <X className="size-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Tab Content Body */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {/* Saved Programs Tab */}
              {activeTab === "saved" && (
                <div>
                  {filteredPrograms.length === 0 ? (
                    <div className="py-8 text-center px-4">
                      <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-muted/10 text-muted mb-3">
                        <FolderCode className="size-6 text-muted/60" />
                      </div>
                      <p className="text-xs font-semibold text-foreground">No Saved Programs</p>
                      <p className="mt-1 text-[11px] text-muted leading-relaxed">
                        {searchQuery ? "No results match your search." : "Save your code snippet using the Save button in the top bar."}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {filteredPrograms.map((prog) => {
                        const isSelected = prog.id === currentProgramId;
                        return (
                          <div
                            key={prog.id}
                            className={`group relative flex items-center justify-between rounded-xl p-2.5 transition-colors ${
                              isSelected
                                ? "bg-primary-soft/80 border border-primary/30 text-primary font-medium"
                                : "hover:bg-background/80 text-foreground border border-transparent"
                            }`}
                          >
                            <button
                              onClick={() => {
                                onLoadProgram(prog);
                                if (window.innerWidth < 1024) onClose();
                              }}
                              className="flex flex-1 items-center gap-2.5 min-w-0 text-left"
                            >
                              <FileCode className={`size-4 shrink-0 ${isSelected ? "text-primary" : "text-muted"}`} />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-medium leading-snug">{prog.title}</p>
                                <p className="text-[10px] text-muted truncate">
                                  {new Date(prog.updated_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                                </p>
                              </div>
                            </button>

                            <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                              <button
                                onClick={() => onToggleFavorite(prog.id)}
                                className={`rounded p-1 transition-colors ${
                                  prog.is_favorite ? "text-amber-500" : "text-muted/40 hover:text-amber-500"
                                }`}
                                title="Toggle favorite"
                              >
                                <Star className={`size-3.5 ${prog.is_favorite ? "fill-amber-500" : ""}`} />
                              </button>
                              <button
                                onClick={() => onDeleteProgram(prog.id)}
                                className="rounded p-1 text-muted/40 hover:text-error hover:bg-error-soft/30 transition-colors"
                                title="Delete program"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Example Programs Tab */}
              {activeTab === "examples" && (
                <div className="space-y-1.5">
                  <div className="px-1 pb-1">
                    <p className="text-[11px] font-medium text-muted">Click any starter example to load instantly:</p>
                  </div>
                  {filteredExamples.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => {
                        onLoadExample(ex);
                        if (window.innerWidth < 1024) onClose();
                      }}
                      className="w-full text-left group flex items-start gap-2.5 rounded-xl border border-border/60 bg-background/50 p-2.5 transition-all hover:bg-card hover:border-primary/40 hover:shadow-2xs"
                    >
                      <Sparkles className="size-4 text-primary shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <p className="truncate text-xs font-semibold text-foreground group-hover:text-primary">
                            {ex.title}
                          </p>
                          <span className="text-[9px] font-medium uppercase px-1.5 py-0.5 rounded bg-muted/15 text-muted shrink-0">
                            {ex.difficulty}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-muted line-clamp-2 leading-tight">
                          {ex.description}
                        </p>
                      </div>
                      <ChevronRight className="size-3.5 text-muted/40 group-hover:text-primary shrink-0 self-center" />
                    </button>
                  ))}
                </div>
              )}

              {/* Favorites Tab */}
              {activeTab === "favorites" && (
                <div>
                  {favoritePrograms.length === 0 ? (
                    <div className="py-8 text-center px-4">
                      <Star className="mx-auto size-8 text-muted/40 mb-2" />
                      <p className="text-xs font-semibold text-foreground">No Favorites</p>
                      <p className="mt-1 text-[11px] text-muted">Star programs in your saved list to access them quickly here.</p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {favoritePrograms.map((prog) => (
                        <button
                          key={prog.id}
                          onClick={() => {
                            onLoadProgram(prog);
                            if (window.innerWidth < 1024) onClose();
                          }}
                          className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border/50 bg-background/50 p-2.5 hover:bg-card"
                        >
                          <Star className="size-3.5 text-amber-500 fill-amber-500 shrink-0" />
                          <span className="truncate text-xs font-medium">{prog.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Recent Tab */}
              {activeTab === "recent" && (
                <div className="space-y-1">
                  {savedPrograms.slice(0, 5).map((prog) => (
                    <button
                      key={prog.id}
                      onClick={() => {
                        onLoadProgram(prog);
                        if (window.innerWidth < 1024) onClose();
                      }}
                      className="w-full text-left flex items-center gap-2.5 rounded-xl p-2.5 hover:bg-background text-xs font-medium text-foreground"
                    >
                      <Clock className="size-3.5 text-muted shrink-0" />
                      <span className="truncate flex-1">{prog.title}</span>
                      <span className="text-[10px] text-muted">
                        {new Date(prog.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <div className="space-y-4 p-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted border-b border-border/50 pb-2">
                    <Sliders className="size-3.5 text-primary" />
                    <span>Editor Options</span>
                  </div>

                  {/* Font size */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground flex justify-between">
                      <span>Font Size</span>
                      <span className="font-mono text-muted">{editorSettings.fontSize}px</span>
                    </label>
                    <input
                      type="range"
                      min={12}
                      max={24}
                      value={editorSettings.fontSize}
                      onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
                      className="w-full accent-primary"
                    />
                  </div>

                  {/* Word wrap */}
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-medium text-foreground">Word Wrap</span>
                    <button
                      onClick={() => onUpdateSettings({ wordWrap: editorSettings.wordWrap === "on" ? "off" : "on" })}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        editorSettings.wordWrap === "on"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/20 text-muted"
                      }`}
                    >
                      {editorSettings.wordWrap.toUpperCase()}
                    </button>
                  </div>

                  {/* Line Numbers */}
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-medium text-foreground">Line Numbers</span>
                    <button
                      onClick={() => onUpdateSettings({ lineNumbers: editorSettings.lineNumbers === "on" ? "off" : "on" })}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        editorSettings.lineNumbers === "on"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/20 text-muted"
                      }`}
                    >
                      {editorSettings.lineNumbers.toUpperCase()}
                    </button>
                  </div>

                  {/* Minimap */}
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-medium text-foreground">Code Minimap</span>
                    <button
                      onClick={() => onUpdateSettings({ minimap: !editorSettings.minimap })}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        editorSettings.minimap
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/20 text-muted"
                      }`}
                    >
                      {editorSettings.minimap ? "ON" : "OFF"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
