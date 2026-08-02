"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Save, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveAndContinue: () => void;
  onDiscardAndContinue: () => void;
  title: string;
}

export function SaveModal({
  isOpen,
  onClose,
  onSaveAndContinue,
  onDiscardAndContinue,
  title,
}: SaveModalProps) {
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
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl z-10"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                <AlertCircle className="size-5" />
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-muted hover:bg-background hover:text-foreground"
                aria-label="Close dialog"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-4">
              <h3 className="text-base font-bold text-foreground">Save unsaved changes?</h3>
              <p className="mt-1.5 text-xs text-muted leading-relaxed">
                You have unsaved changes in <span className="font-semibold text-foreground">&quot;{title}&quot;</span>. Would you like to save them before creating or loading another program?
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={onDiscardAndContinue}
                className="h-9 gap-1.5 text-xs border-border text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30"
              >
                <Trash2 className="size-3.5" />
                Discard Changes
              </Button>
              <Button
                size="sm"
                onClick={onSaveAndContinue}
                className="h-9 gap-1.5 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                <Save className="size-3.5" />
                Save &amp; Continue
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
