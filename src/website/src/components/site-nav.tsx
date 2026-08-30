"use client";

import { useLocale } from "@/lib/locale-provider";
import { nav, siteMeta } from "@/content/dictionary";
import { ThemeToggle } from "./theme-toggle";
import { LanguageToggle } from "./language-toggle";
import { FadeIn } from "./motion/fade-in";

const LINKS = [
  { href: "#about", key: "about" },
  { href: "#experience", key: "experience" },
  { href: "#education", key: "education" },
  { href: "#projects", key: "projects" },
  { href: "#contact", key: "contact" },
] as const;

export function SiteNav() {
  const { locale } = useLocale();

  return (
    <FadeIn as="div" y={-20} className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <header>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3 md:px-10 md:pt-4">
          <a href="#top" className="font-mono text-sm font-semibold tracking-wide">
            {siteMeta.name[locale]}
          </a>
          <nav className="hidden flex-1 items-center justify-start gap-5 overflow-x-auto md:flex">
            {LINKS.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium uppercase tracking-wider text-foreground/80 transition-opacity hover:opacity-70 lg:text-lg"
              >
                {nav[link.key][locale]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
        <nav className="flex gap-4 overflow-x-auto border-t border-border px-6 py-2 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium uppercase tracking-wider text-foreground/80"
            >
              {nav[link.key][locale]}
            </a>
          ))}
        </nav>
      </header>
    </FadeIn>
  );
}
