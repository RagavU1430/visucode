import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { features } from "@/lib/content";

function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to finally get it
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Code is a moving target. We freeze it, animate it, and let you poke
            at it until the mental model sticks.
          </p>
        </FadeIn>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} as="li" delay={index * 0.06}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}

          <FadeIn as="li" delay={0.3}>
            <Link
              href="/register"
              className="group flex h-full flex-col justify-between rounded-2xl border border-dashed border-border-strong bg-transparent p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary-soft/50"
            >
              <div>
                <h3 className="text-[17px] font-semibold tracking-tight">
                  See it for yourself
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  Create a free account and watch your first algorithm come to
                  life in under a minute.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Start visualizing
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </FadeIn>
        </ul>
      </div>
    </section>
  );
}

export { Features };
