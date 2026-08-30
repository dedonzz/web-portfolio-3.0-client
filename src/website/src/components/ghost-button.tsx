import type { AnchorHTMLAttributes } from "react";

type GhostButtonProps = AnchorHTMLAttributes<HTMLAnchorElement>;

/** Outline pill button — e.g. "Live Project" / "View on GitHub" on a Featured Project card. */
export function GhostButton({ className = "", children, ...props }: GhostButtonProps) {
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center rounded-full border-2 border-foreground/70 px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:bg-foreground/10 sm:px-8 sm:py-3 sm:text-sm ${className}`}
    >
      {children}
    </a>
  );
}
