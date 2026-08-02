import { Eye, MessageCircleQuestion, Target } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";

const reasons = [
  {
    icon: Eye,
    title: "See it move",
    description:
      "Reading a loop tells you what it does. Watching the counter, the stack, and the swap happen in real time tells you why. Your brain keeps the picture.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Ask the why",
    description:
      "Every visualization carries the code it came from. Ask the AI tutor about that exact line, that exact state — no guessing, no generic advice.",
  },
  {
    icon: Target,
    title: "Prove it to yourself",
    description:
      "Quizzes are generated from the visualization you just completed. Answer wrong, and you're dropped back onto the exact frame that explains it.",
  },
];

function Why() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-border bg-card py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            About
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Why Code Visualizer?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Most tutorials show you code and hope you figure it out. We built
            the opposite: show the mechanism first, and let the code be the
            documentation.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <FadeIn key={reason.title} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-background p-6 shadow-card">
                <div className="flex size-11 items-center justify-center rounded-xl bg-foreground text-primary-foreground">
                  <reason.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-tight">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {reason.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Why };
