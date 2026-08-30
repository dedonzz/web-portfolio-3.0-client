"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function AnimatedChar({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

/** Reveals `text` character-by-character as the reader scrolls the paragraph through view. */
export function AnimatedText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = Array.from(text);
  const total = characters.length;

  return (
    <p ref={ref} className={className}>
      {characters.map((char, i) => (
        <AnimatedChar
          key={i}
          char={char === " " ? " " : char}
          progress={scrollYProgress}
          range={[i / total, (i + 1) / total]}
        />
      ))}
    </p>
  );
}
