"use client";

import { motion, type Transition } from "framer-motion";
import type { ReactNode } from "react";

const EASE: Transition["ease"] = [0.25, 0.1, 0.25, 1];

const TAGS = {
  div: motion.div,
  span: motion.span,
  section: motion.section,
  li: motion.li,
} as const;

interface FadeInProps {
  children: ReactNode;
  as?: keyof typeof TAGS;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

export function FadeIn({
  children,
  as = "div",
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}: FadeInProps) {
  const Tag = TAGS[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay, duration, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
