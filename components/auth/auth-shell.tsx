import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SiteLogo } from "@/components/layout/site-logo";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
}

function AuthShell({
  children,
  title,
  subtitle,
  backHref = "/login",
  backLabel = "Back to sign in",
  className,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      <div
        className="bg-dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link
            href="/"
            className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Code Visualizer home"
          >
            <SiteLogo />
          </Link>
        </div>

        <Card className={cn("p-8 shadow-lifted", className)}>
          <CardContent className="p-0">
            {title ? (
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            ) : null}
            {subtitle ? (
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                {subtitle}
              </p>
            ) : null}
            <div className="mt-7">{children}</div>
          </CardContent>
        </Card>

        <div className="mt-8 flex justify-center">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            {backLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}

export { AuthShell };
