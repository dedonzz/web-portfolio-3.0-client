import type { ReactNode } from "react";
import { FadeIn } from "./motion/fade-in";

interface NumberedItemProps {
  number: number;
  delay?: number;
  children: ReactNode;
}

/** One row of a "big number + content" list, shared by the Experience and Education sections. */
export function NumberedItem({ number, delay = 0, children }: NumberedItemProps) {
  return (
    <FadeIn
      as="li"
      delay={delay}
      y={20}
      className="flex items-start gap-4 border-b border-current/15 py-8 last:border-b-0 sm:gap-8 sm:py-10 md:py-12"
    >
      <span
        className="shrink-0 font-black leading-none text-current"
        style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
      >
        {String(number).padStart(2, "0")}
      </span>
      <div className="flex flex-col gap-1 pt-2 sm:pt-4">{children}</div>
    </FadeIn>
  );
}
