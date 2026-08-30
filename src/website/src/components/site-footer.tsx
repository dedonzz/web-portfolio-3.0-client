"use client";

import { useLocale } from "@/lib/locale-provider";
import { siteMeta } from "@/content/dictionary";

export function SiteFooter() {
  const { locale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8 text-center text-xs text-foreground/50">
      <p>
        © {year} {siteMeta.name[locale]} — {locale === "zh" ? "巡航高度，隨時歡迎降落聯繫。" : "Cruising altitude — feel free to reach out."}
      </p>
    </footer>
  );
}
