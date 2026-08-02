import { Quote } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { testimonials } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function Testimonials() {
  return (
    <section className="border-t border-border bg-card py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            The click is real
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Students, bootcamp grads, and self-taught developers on what
            changed when the code started moving.
          </p>
        </FadeIn>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} as="li" delay={index * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-6 shadow-card">
                <div>
                  <Quote
                    className="size-5 text-primary/50"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/90">
                    “{testimonial.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-[13px] font-semibold text-primary"
                  >
                    {initials(testimonial.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {testimonial.name}
                    </span>
                    <span className="block text-[13px] text-muted">
                      {testimonial.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { Testimonials };
