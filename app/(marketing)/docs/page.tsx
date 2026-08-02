import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Learn how Code Visualizer works, what's supported, and how to get the most out of it.",
};

const sections = [
  {
    id: "getting-started",
    title: "Getting started",
    content: (
      <>
        <p>
          Code Visualizer teaches programming the way your brain actually
          learns: by watching mechanisms move. Every lesson pairs real code
          with a live visualization you can step through, scrub, and replay.
        </p>
        <p>
          Create a free account, then open any topic — loops, recursion,
          sorting, data structures — and press play. You can slow the animation
          down, jump to any frame, and click any value to inspect its state.
        </p>
      </>
    ),
  },
  {
    id: "how-visualization-works",
    title: "How visualization works",
    content: (
      <>
        <p>
          Each visualization is generated from an actual execution trace of the
          code. When you press step, you move to the next state the program
          really went through — variables, call stacks, and pointers are drawn
          from the values at that exact moment.
        </p>
        <p>
          The AI Tutor sees the same trace you see. Ask it about a specific
          line or state and the answer is grounded in that code, not in
          generic advice.
        </p>
      </>
    ),
  },
  {
    id: "languages",
    title: "Supported languages",
    content: (
      <>
        <p>
          Visualizations are available for JavaScript, Python, Java, C++,
          Go, and Rust. Choose a language at the top of any lesson — the
          animation stays identical, the syntax changes.
        </p>
        <p>
          New languages are added regularly. Request one from the dashboard
          and it goes on the roadmap.
        </p>
      </>
    ),
  },
  {
    id: "quizzes",
    title: "Quizzes and progress",
    content: (
      <>
        <p>
          After each lesson you get a short quiz generated from the
          visualization you just completed. Miss a question and you&apos;re
          dropped onto the exact frame that explains the answer.
        </p>
        <p>
          Progress is tracked per concept. Streaks build when you complete at
          least one lesson a day, and spaced review resurfaces concepts before
          you forget them.
        </p>
      </>
    ),
  },
  {
    id: "faq",
    title: "Frequently asked questions",
    content: (
      <>
        <p className="font-semibold text-foreground">
          Do I need to know programming already?
        </p>
        <p>
          No. The visualizations are built so absolute beginners can follow
          them — start with the fundamentals track.
        </p>
        <p className="font-semibold text-foreground">
          Is my code ever uploaded?
        </p>
        <p>
          No. Visualizations run entirely on your device. Your account only
          stores progress, streaks, and quiz results.
        </p>
        <p className="font-semibold text-foreground">
          Can teachers use it in classrooms?
        </p>
        <p>
          Yes — project a lesson, pause mid-swap, and ask the class what
          happens next. Classroom accounts are free for educators.
        </p>
      </>
    ),
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8">
      <FadeIn>
        <Badge variant="outline">Documentation</Badge>
        <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Documentation
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Everything you need to know about learning with Code Visualizer.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav
          aria-label="Documentation sections"
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <ul className="space-y-1">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-10">
          {sections.map((section, index) => (
            <FadeIn key={section.id} delay={index * 0.04}>
              <section
                id={section.id}
                className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
              >
                <h2 className="text-xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-muted">
                  {section.content}
                </div>
              </section>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
