"use client";

import { useLocale } from "@/lib/locale-provider";
import { sections } from "@/content/dictionary";
import { education } from "@/content/data";
import { NumberedItem } from "../numbered-item";
import { FadeIn } from "../motion/fade-in";

export function EducationSection() {
  const { locale } = useLocale();
  const s = sections.education;

  return (
    <section
      id="education"
      className="bg-punch px-5 py-20 text-punch-foreground sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      <FadeIn className="text-center">
        <h2
          className="font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          {s.title[locale]}
        </h2>
        <p className="mt-4 text-current/60">{s.subtitle[locale]}</p>
      </FadeIn>

      <ol className="mx-auto mt-16 max-w-5xl sm:mt-20 md:mt-28">
        {education.map((entry, i) => (
          <NumberedItem key={entry.id} number={i + 1} delay={i * 0.1}>
            <p className="uppercase" style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}>
              {entry.school[locale]}
            </p>
            <p className="font-mono text-sm text-current/60">
              {entry.degree[locale]} · {entry.period}
            </p>
            <p
              className="max-w-2xl font-light leading-relaxed text-current/60"
              style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
            >
              {entry.description[locale]}
            </p>
          </NumberedItem>
        ))}
      </ol>
    </section>
  );
}
