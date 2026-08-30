"use client";

import { useEffect, useRef } from "react";
import {
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  Compass,
  Cloud,
  Navigation,
  Gauge,
  Wind,
  type LucideIcon,
} from "lucide-react";

const ROW_1: LucideIcon[] = [Plane, PlaneTakeoff, Compass, Cloud];
const ROW_2: LucideIcon[] = [PlaneLanding, Navigation, Gauge, Wind];

const GRADIENTS = [
  "linear-gradient(135deg, #1c2430 0%, #4f6c85 100%)",
  "linear-gradient(135deg, #4a2410 0%, #d76a3c 100%)",
  "linear-gradient(135deg, #0c0c0c 0%, #646973 100%)",
  "linear-gradient(135deg, #2b3444 0%, #8fb2c9 100%)",
];

function tripled(icons: LucideIcon[]) {
  return [...icons, ...icons, ...icons];
}

function MarqueeTile({ Icon, index }: { Icon: LucideIcon; index: number }) {
  return (
    <div
      className="flex h-[130px] w-[200px] shrink-0 items-center justify-center rounded-2xl sm:h-[180px] sm:w-[280px] md:h-[270px] md:w-[420px]"
      style={{ background: GRADIENTS[index % GRADIENTS.length] }}
      aria-hidden="true"
    >
      <Icon className="h-10 w-10 text-white/80 sm:h-14 sm:w-14 md:h-20 md:w-20" strokeWidth={1.25} />
    </div>
  );
}

/** Two rows of aviation icon tiles that scroll horizontally, in opposite directions, tied to page scroll position. */
export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const row1 = tripled(ROW_1);
  const row2 = tripled(ROW_2);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-background pb-10 pt-24 sm:pt-32 md:pt-40">
      <div ref={row1Ref} className="flex gap-3" style={{ willChange: "transform" }}>
        {row1.map((Icon, i) => (
          <MarqueeTile key={i} Icon={Icon} index={i} />
        ))}
      </div>
      <div ref={row2Ref} className="mt-3 flex gap-3" style={{ willChange: "transform" }}>
        {row2.map((Icon, i) => (
          <MarqueeTile key={i} Icon={Icon} index={i + 1} />
        ))}
      </div>
    </section>
  );
}
