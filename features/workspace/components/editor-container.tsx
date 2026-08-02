"use client";

import React, { useRef } from "react";
import Editor, { OnMount, loader } from "@monaco-editor/react";
import type { EditorPosition } from "../types/workspace";

// Configure CDN for monaco editor
loader.config({
  paths: {
    vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.46.0/min/vs",
  },
});

interface EditorContainerProps {
  code: string;
  onChange: (newCode: string) => void;
  onPositionChange: (pos: EditorPosition) => void;
  onSaveShortcut: () => void;
  onRunShortcut: () => void;
  onVisualizeShortcut: () => void;
  settings: {
    fontSize: number;
    wordWrap: "on" | "off";
    lineNumbers: "on" | "off";
    minimap: boolean;
  };
}

export function EditorContainer({
  code,
  onChange,
  onPositionChange,
  onSaveShortcut,
  onRunShortcut,
  onVisualizeShortcut,
  settings,
}: EditorContainerProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const editorRef = useRef<any>(null);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Define custom dark theme matching Raycast/Linear aesthetic
    monaco.editor.defineTheme("code-visualizer-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "keyword", foreground: "C678DD", fontStyle: "bold" },
        { token: "string", foreground: "98C379" },
        { token: "number", foreground: "D19A66" },
        { token: "comment", foreground: "5C6370", fontStyle: "italic" },
        { token: "identifier", foreground: "E06C75" },
        { token: "delimiter", foreground: "ABB2BF" },
        { token: "type", foreground: "E5C07B" },
      ],
      colors: {
        "editor.background": "#0D1117",
        "editor.foreground": "#E6EDF3",
        "editor.lineHighlightBackground": "#161B22",
        "editorCursor.foreground": "#58A6FF",
        "editorLineNumber.foreground": "#484F58",
        "editorLineNumber.activeForeground": "#F0F6FC",
        "editor.selectionBackground": "#1F6FEB40",
        "editorIndentGuide.background": "#21262D",
        "editorIndentGuide.activeBackground": "#30363D",
      },
    });

    monaco.editor.setTheme("code-visualizer-dark");

    // Track cursor position
    editor.onDidChangeCursorPosition((e) => {
      onPositionChange({
        lineNumber: e.position.lineNumber,
        column: e.position.column,
      });
    });

    // Keyboard Shortcuts bindings
    // Ctrl + S / Cmd + S
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      onSaveShortcut();
    });

    // Ctrl + Enter / Cmd + Enter
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      onRunShortcut();
    });

    // Ctrl + Shift + V / Cmd + Shift + V
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyV,
      () => {
        onVisualizeShortcut();
      }
    );
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117]">
      {/* Editor Header Banner */}
      <div className="flex h-8 items-center justify-between border-b border-border/40 bg-[#161B22]/70 px-4">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="font-mono text-[11px] font-semibold text-slate-300">main.py</span>
          <span className="text-[10px] text-slate-500 font-mono">Python 3.12</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500">
          <span>Ctrl+Enter: Run</span>
          <span>Ctrl+S: Save</span>
          <span>Ctrl+Shift+V: Visualize</span>
        </div>
      </div>

      {/* Main Monaco Editor Workspace */}
      <div className="relative flex-1">
        <Editor
          height="100%"
          language="python"
          value={code}
          onChange={(val) => onChange(val || "")}
          onMount={handleEditorDidMount}
          theme="code-visualizer-dark"
          options={{
            fontSize: settings.fontSize,
            fontFamily: "var(--font-geist-mono), 'Fira Code', 'Courier New', monospace",
            wordWrap: settings.wordWrap,
            lineNumbers: settings.lineNumbers,
            minimap: { enabled: settings.minimap },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            autoIndent: "full",
            matchBrackets: "always",
            renderLineHighlight: "all",
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            padding: { top: 12, bottom: 12 },
            folding: true,
          }}
          loading={
            <div className="flex h-full w-full items-center justify-center bg-[#0D1117] text-slate-400">
              <div className="flex flex-col items-center gap-2">
                <div className="h-6 w-32 animate-pulse rounded bg-slate-800" />
                <p className="text-xs font-mono text-slate-500">Initializing Python Editor...</p>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
