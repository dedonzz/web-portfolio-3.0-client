"use client";

import { useLocale } from "@/lib/locale-provider";
import { sections, resume as resumeLinks, contact, siteMeta } from "@/content/dictionary";
import { FadeIn } from "../motion/fade-in";
import { ContactButton } from "../contact-button";
import { GhostButton } from "../ghost-button";

export function ResumeContactSection() {
  const { locale } = useLocale();
  const resumeCopy = sections.resume;
  const contactCopy = sections.contact;

  return (
    <section id="contact" className="bg-background px-5 py-20 text-foreground sm:px-8 sm:py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{resumeCopy.title[locale]}</p>
          <p className="mt-2 text-foreground/70">{resumeCopy.subtitle[locale]}</p>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-foreground/60">Passenger</p>
              <p className="text-xl font-semibold">{siteMeta.name[locale]}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ContactButton href={resumeLinks.en} download>
                {resumeCopy.downloadEn[locale]}
              </ContactButton>
              <GhostButton href={resumeLinks.zh} download>
                {resumeCopy.downloadZh[locale]}
              </GhostButton>
            </div>
          </div>
          <div className="border-t border-dashed border-border" />
          <div className="flex items-center justify-between px-6 py-3 font-mono text-[0.65rem] uppercase tracking-widest text-foreground/50">
            <span>Gate — Portfolio</span>
            <span>Seat — Open</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{contactCopy.title[locale]}</p>
          <p className="mt-2 text-foreground/70">{contactCopy.subtitle[locale]}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <ContactButton href={`mailto:${contact.email}`}>{contact.email}</ContactButton>
            <GhostButton href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </GhostButton>
            <GhostButton href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </GhostButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
