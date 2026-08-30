import type { Localized } from "@/lib/types";

export const siteMeta = {
  name: { en: "Your Name", zh: "你的名字" } satisfies Localized,
  greeting: { en: "Hi, I'm", zh: "嗨，我是" } satisfies Localized,
  tagline: {
    en: "Grounded in code today, cleared for takeoff tomorrow.",
    zh: "現在腳踏實地寫程式，未來要往天空起飛。",
  } satisfies Localized,
};

export const nav = {
  about: { en: "About", zh: "關於我" } satisfies Localized,
  experience: { en: "Experience", zh: "經歷" } satisfies Localized,
  education: { en: "Education", zh: "學歷" } satisfies Localized,
  projects: { en: "Projects", zh: "作品" } satisfies Localized,
  contact: { en: "Contact", zh: "聯絡" } satisfies Localized,
};

export const sections = {
  about: {
    title: { en: "About Me", zh: "關於我" } satisfies Localized,
    bio: {
      en: "PLACEHOLDER — replace with a longer bio: a few years into building software, now working toward a commercial pilot license. This paragraph is long enough to demonstrate the scroll-driven, character-by-character reveal — swap it for your real story once it's ready.",
      zh: "【佔位文字】——請替換成完整的自我介紹：寫程式幾年了，現在正朝著考取商業飛機駕駛執照努力。這段文字刻意寫長一點，用來展示捲動時逐字淡入的效果，準備好之後再換成你真正的故事。",
    } satisfies Localized,
  },
  experience: {
    eyebrow: { en: "01", zh: "01" },
    title: { en: "Experience", zh: "經歷" } satisfies Localized,
    subtitle: {
      en: "Roles and organizations, in order.",
      zh: "職涯時間軸。",
    } satisfies Localized,
  },
  education: {
    title: { en: "Education", zh: "學歷" } satisfies Localized,
    subtitle: {
      en: "Where the training began.",
      zh: "養成訓練的起點。",
    } satisfies Localized,
  },
  projects: {
    title: { en: "Projects", zh: "作品" } satisfies Localized,
    subtitle: {
      en: "A few featured builds, and everything else on GitHub.",
      zh: "幾個精選作品，其餘都在 GitHub 上。",
    } satisfies Localized,
    moreTitle: {
      en: "More on GitHub",
      zh: "其他作品",
    } satisfies Localized,
  },
  resume: {
    title: { en: "Resume", zh: "履歷下載" } satisfies Localized,
    subtitle: {
      en: "Download the full resume for your language.",
      zh: "下載對應語言的完整履歷。",
    } satisfies Localized,
    downloadEn: { en: "Download (English)", zh: "下載英文版" } satisfies Localized,
    downloadZh: { en: "Download (Chinese)", zh: "下載中文版" } satisfies Localized,
  },
  contact: {
    title: { en: "Contact", zh: "聯絡方式" } satisfies Localized,
    subtitle: {
      en: "Cleared to reach out — pick a channel below.",
      zh: "歡迎透過以下方式聯絡我。",
    } satisfies Localized,
  },
};

export const contact = {
  email: "PLACEHOLDER-your-email@example.com",
  github: "https://github.com/PLACEHOLDER",
  linkedin: "https://www.linkedin.com/in/PLACEHOLDER",
};

export const resume = {
  en: "/resume/resume-en.pdf",
  zh: "/resume/resume-zh.pdf",
};

export const ui = {
  themeToggleLight: { en: "Switch to light mode", zh: "切換至淺色模式" } satisfies Localized,
  themeToggleDark: { en: "Switch to dark mode", zh: "切換至深色模式" } satisfies Localized,
  languageToggle: { en: "中文", zh: "English" } satisfies Localized,
  contextLabel: { en: "Context", zh: "情境" } satisfies Localized,
  viewOnGithub: { en: "View on GitHub", zh: "查看原始碼" } satisfies Localized,
  viewDemo: { en: "Live Project", zh: "專案連結" } satisfies Localized,
  contactMe: { en: "Contact Me", zh: "聯絡我" } satisfies Localized,
};
