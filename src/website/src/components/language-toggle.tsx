"use client";

import { useLocale } from "@/lib/locale-provider";
import { ui } from "@/content/dictionary";

export function LanguageToggle() {
  const { locale, toggle } = useLocale();

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent"
    >
      {ui.languageToggle[locale]}
    </button>
  );
}
