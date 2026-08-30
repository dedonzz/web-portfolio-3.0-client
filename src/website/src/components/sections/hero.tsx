"use client";

import { useLocale } from "@/lib/locale-provider";
import { siteMeta, ui } from "@/content/dictionary";
import { SceneBackdrop } from "../scene-backdrop";
import { ContactButton } from "../contact-button";
import { FadeIn } from "../motion/fade-in";
import { Magnet } from "../motion/magnet";

export function Hero() {
  const { locale } = useLocale();

  return (
    <section id="top" className="relative flex h-screen flex-col overflow-hidden pt-20">
      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <h1 className="hero-heading text-[10vw] font-black uppercase leading-none tracking-tight sm:text-[8vw] md:text-[6.5vw] lg:text-[5.5vw]">
            {siteMeta.greeting[locale]} {siteMeta.name[locale]}
          </h1>
        </FadeIn>

        <FadeIn delay={0.6} y={30} className="w-full max-w-[420px] sm:max-w-[520px] md:max-w-[620px]">
          <Magnet padding={150} strength={12}>
            <SceneBackdrop />
          </Magnet>
        </FadeIn>
      </div>

      <div className="flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          delay={0.35}
          y={20}
          className="max-w-[160px] text-left font-light uppercase leading-snug tracking-wide text-foreground/70 sm:max-w-[220px] md:max-w-[260px]"
        >
          <p style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}>{siteMeta.tagline[locale]}</p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact">{ui.contactMe[locale]}</ContactButton>
        </FadeIn>
      </div>
    </section>
  );
}
