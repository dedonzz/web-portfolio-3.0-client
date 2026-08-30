"use client";

import { Compass, Gauge, Cloud, Plane } from "lucide-react";
import { useLocale } from "@/lib/locale-provider";
import { sections } from "@/content/dictionary";
import { FadeIn } from "../motion/fade-in";
import { AnimatedText } from "../motion/animated-text";
import { ContactButton } from "../contact-button";
import { ui } from "@/content/dictionary";

const CORNER_ICON_CLASS = "h-full w-full text-foreground/25";

export function AboutSection() {
  const { locale } = useLocale();
  const s = sections.about;

  return (
    <section id="about" className="relative min-h-screen overflow-hidden px-5 py-20 sm:px-8 md:px-10">
      <FadeIn delay={0.1} x={-80} duration={0.9} className="absolute left-[1%] top-[4%] w-[80px] sm:left-[2%] sm:w-[110px] md:left-[4%] md:w-[140px]">
        <Compass className={CORNER_ICON_CLASS} strokeWidth={1} />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} duration={0.9} className="absolute bottom-[8%] left-[3%] w-[70px] sm:left-[6%] sm:w-[95px] md:left-[10%] md:w-[120px]">
        <Gauge className={CORNER_ICON_CLASS} strokeWidth={1} />
      </FadeIn>
      <FadeIn delay={0.15} x={80} duration={0.9} className="absolute right-[1%] top-[4%] w-[80px] sm:right-[2%] sm:w-[110px] md:right-[4%] md:w-[140px]">
        <Cloud className={CORNER_ICON_CLASS} strokeWidth={1} />
      </FadeIn>
      <FadeIn delay={0.3} x={80} duration={0.9} className="absolute bottom-[8%] right-[3%] w-[85px] sm:right-[6%] sm:w-[115px] md:right-[10%] md:w-[145px]">
        <Plane className={CORNER_ICON_CLASS} strokeWidth={1} />
      </FadeIn>

      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
        <FadeIn y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            {s.title[locale]}
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText
            text={s.bio[locale]}
            className="max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-foreground/80"
          />
          <ContactButton href="#contact">{ui.contactMe[locale]}</ContactButton>
        </div>
      </div>
    </section>
  );
}
