import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles, Layers, Cpu, Code2 } from "lucide-react";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Execution Trace Engine (Phase 4)",
  description: "Interactive visual execution trace and step debugger.",
};

export default async function VisualizePage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string; title?: string }>;
}) {
  const { code: rawCode, title: rawTitle } = await searchParams;
  const code = rawCode ? decodeURIComponent(rawCode) : `print("Welcome to Code Visualizer")`;
  const title = rawTitle ? decodeURIComponent(rawTitle) : "Python Script";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Header */}
      <header className="flex h-16 items-center justify-between border-b border-border px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/workspace"
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-card hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Workspace
          </Link>
          <div className="h-4 w-px bg-border" />
          <SiteLogo />
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft/50 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" />
            Phase 4 Preview
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 text-center max-w-4xl mx-auto w-full">
        <div className="flex size-16 items-center justify-center rounded-3xl bg-primary-soft text-primary shadow-xl shadow-primary/10 mb-6">
          <Sparkles className="size-8" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
          Visualization Engine
        </h1>
        <p className="mt-3 text-base font-semibold text-primary">
          Coming in Phase 4
        </p>

        <p className="mt-4 text-sm text-muted max-w-md leading-relaxed">
          The step-by-step AST execution timeline, call stack inspector, and animated memory map engine will be introduced in Phase 4.
        </p>

        {/* Code Preview Card */}
        <div className="mt-8 w-full rounded-2xl border border-border bg-card p-6 text-left shadow-lg">
          <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Code2 className="size-4 text-primary" />
              <span className="text-xs font-bold text-foreground">{title}</span>
            </div>
            <span className="text-[11px] font-mono text-muted">Python 3.12</span>
          </div>

          <pre className="overflow-x-auto rounded-xl bg-[#0D1117] p-4 font-mono text-xs text-slate-200 leading-relaxed border border-slate-800">
            {code}
          </pre>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500 mb-2">
              <Layers className="size-4" />
            </div>
            <h3 className="text-xs font-bold text-foreground">AST Trace Debugging</h3>
            <p className="mt-1 text-[11px] text-muted leading-tight">Step forward and backward through line executions.</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500 mb-2">
              <Cpu className="size-4" />
            </div>
            <h3 className="text-xs font-bold text-foreground">Memory Stack State</h3>
            <p className="mt-1 text-[11px] text-muted leading-tight">Live visual updates for variables, pointers, and frames.</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 mb-2">
              <Sparkles className="size-4" />
            </div>
            <h3 className="text-xs font-bold text-foreground">Algorithm Animations</h3>
            <p className="mt-1 text-[11px] text-muted leading-tight">Interactive array swaps, tree traversals, and recursion.</p>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/workspace">
            <Button size="lg" className="gap-2 bg-primary font-semibold text-primary-foreground hover:bg-primary-hover">
              <ArrowLeft className="size-4" />
              Return to Python Workspace
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
