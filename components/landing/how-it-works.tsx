import { FadeIn } from "@/components/motion/fade-in";
import { steps } from "@/lib/content";

function HowItWorks() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How it works
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Three steps from confused to confident
          </h2>
        </FadeIn>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <FadeIn key={step.number} as="li" delay={index * 0.08}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-6 pt-8 shadow-card">
                <span className="absolute -top-4 left-6 flex size-8 items-center justify-center rounded-full border border-border bg-card font-mono text-[13px] font-semibold text-primary shadow-card">
                  {step.number}
                </span>
                <h3 className="text-[17px] font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}

export { HowItWorks };
