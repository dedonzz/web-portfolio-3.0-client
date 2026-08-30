"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/lib/locale-provider";
import { sections, ui } from "@/content/dictionary";
import { projects } from "@/content/data";
import type { ProjectEntry } from "@/lib/types";
import { GhostButton } from "../ghost-button";
import { FadeIn } from "../motion/fade-in";

function FeaturedCard({
  project,
  index,
  total,
}: {
  project: ProjectEntry;
  index: number;
  total: number;
}) {
  const { locale } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const images = project.images ?? [];

  return (
    <div
      ref={containerRef}
      className="sticky top-24 h-[85vh] md:top-32"
      style={{ marginTop: index === 0 ? 0 : `${index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="flex h-full flex-col gap-4 rounded-[40px] border-2 border-foreground/70 bg-background p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span
              className="font-black leading-none"
              style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              {project.context && (
                <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                  {project.context[locale]}
                </p>
              )}
              <p className="text-lg font-medium uppercase sm:text-2xl">{project.title[locale]}</p>
            </div>
          </div>
          <GhostButton href={project.demoUrl ?? project.githubUrl} target="_blank" rel="noreferrer">
            {project.demoUrl ? ui.viewDemo[locale] : ui.viewOnGithub[locale]}
          </GhostButton>
        </div>

        <div className="flex flex-1 gap-3">
          <div className="flex w-[40%] flex-col gap-3">
            {images[0] && (
              <img
                src={images[0]}
                alt=""
                className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: "clamp(130px, 16vw, 230px)" }}
              />
            )}
            {images[1] && (
              <img
                src={images[1]}
                alt=""
                className="w-full flex-1 rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ minHeight: "clamp(160px, 22vw, 340px)" }}
              />
            )}
          </div>
          {images[2] && (
            <img
              src={images[2]}
              alt=""
              className="w-[60%] rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const { locale } = useLocale();
  const s = sections.projects;

  const featured = projects.filter((p) => p.featured && p.images && p.images.length > 0).slice(0, 3);
  const rest = projects.filter((p) => !featured.includes(p));

  return (
    <section id="projects" className="-mt-10 rounded-t-[40px] bg-background px-5 pb-20 pt-20 text-foreground sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32">
      <FadeIn className="text-center">
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}>
          {s.title[locale]}
        </h2>
        <p className="mt-4 text-foreground/60">{s.subtitle[locale]}</p>
      </FadeIn>

      {featured.length > 0 && (
        <div className="mx-auto mt-16 max-w-4xl md:mt-24">
          {featured.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} total={featured.length} />
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <div className="relative z-10 mx-auto mt-20 max-w-4xl bg-background pt-4 sm:mt-24">
          <h3 className="text-center font-mono text-sm uppercase tracking-widest text-foreground/60">
            {s.moreTitle[locale]}
          </h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {rest.map((project) => (
              <article
                key={project.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                {project.context && (
                  <span className="mb-2 w-fit rounded-full bg-surface-muted px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wide text-foreground/60">
                    {project.context[locale]}
                  </span>
                )}
                <h4 className="text-lg font-semibold">{project.title[locale]}</h4>
                <p className="mt-1 flex-1 text-sm text-foreground/70">{project.description[locale]}</p>
                <div className="mt-4 flex gap-4 text-sm">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
                    {ui.viewOnGithub[locale]}
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
                      {ui.viewDemo[locale]}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
