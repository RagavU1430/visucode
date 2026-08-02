import Link from "next/link";
import { SiteLogo } from "@/components/layout/site-logo";
import { footerColumns } from "@/lib/content";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <SiteLogo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Visualize every line of code with animations, AI explanations,
              and interactive learning.
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-muted">
            © {year} Code Visualizer. Built for people who want to actually
            understand code.
          </p>
          <div className="flex items-center gap-5 text-[13px] text-muted">
            <Link href="/docs" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="/docs" className="transition-colors hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
