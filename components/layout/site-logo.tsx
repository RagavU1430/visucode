import { cn } from "@/lib/utils";

interface SiteLogoProps {
  className?: string;
  showWordmark?: boolean;
}

function SiteLogo({ className, showWordmark = true }: SiteLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        className="size-8 shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="9" fill="#2563EB" />
        <path
          d="M12.5 10.5 L22 16 L12.5 21.5 Z"
          fill="white"
        />
        <path
          d="M5 24 L9.5 27.5"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M9 25 L11 27"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      {showWordmark ? (
        <span className="text-[17px] font-semibold tracking-tight text-foreground">
          Code Visualizer
        </span>
      ) : null}
    </span>
  );
}

export { SiteLogo };
