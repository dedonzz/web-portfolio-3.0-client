import type { AnchorHTMLAttributes } from "react";

type ContactButtonProps = AnchorHTMLAttributes<HTMLAnchorElement>;

/** Amber/runway-light gradient pill CTA, echoing the site's accent color rather than an unrelated palette. */
export function ContactButton({ className = "", children, ...props }: ContactButtonProps) {
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white outline outline-2 outline-offset-[-3px] outline-white/90 transition-transform hover:scale-[1.03] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{
        background: "linear-gradient(123deg, #4a2410 7%, #d76a3c 45%, #f2a65a 72%, #ffd166 100%)",
        boxShadow: "0px 4px 4px rgba(215, 106, 60, 0.25), inset 4px 4px 12px rgba(215, 106, 60, 0.5)",
      }}
    >
      {children}
    </a>
  );
}
