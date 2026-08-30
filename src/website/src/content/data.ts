import type { EducationEntry, ExperienceEntry, ProjectEntry } from "@/lib/types";

// PLACEHOLDER DATA — replace every entry below with real content.
// See CONTEXT.md for the meaning of each field.

export const education: EducationEntry[] = [
  {
    id: "edu-1",
    school: { en: "PLACEHOLDER University", zh: "【佔位】某某大學" },
    degree: { en: "B.S. in Computer Science", zh: "資訊工程學系 學士" },
    period: "2016 – 2020",
    description: {
      en: "PLACEHOLDER — relevant coursework, honors, or activities.",
      zh: "【佔位】相關課程、榮譽或社團活動。",
    },
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "exp-1",
    org: { en: "PLACEHOLDER Company", zh: "【佔位】某某公司" },
    role: { en: "Software Engineer", zh: "軟體工程師" },
    period: "2020 – Present",
    description: {
      en: "PLACEHOLDER — what you owned and shipped in this role.",
      zh: "【佔位】在這個職位負責與完成的事項。",
    },
  },
];

export const projects: ProjectEntry[] = [
  {
    id: "proj-1",
    title: { en: "PLACEHOLDER Project One", zh: "【佔位】專案一" },
    description: {
      en: "PLACEHOLDER — one or two sentences on what this project does.",
      zh: "【佔位】一兩句話描述這個專案做什麼。",
    },
    githubUrl: "https://github.com/PLACEHOLDER/PLACEHOLDER-one",
    context: { en: "Personal project", zh: "個人專案" },
    images: [
      "/projects/placeholder-1.svg",
      "/projects/placeholder-2.svg",
      "/projects/placeholder-3.svg",
    ],
    featured: true,
  },
  {
    id: "proj-2",
    title: { en: "PLACEHOLDER Project Two", zh: "【佔位】專案二" },
    description: {
      en: "PLACEHOLDER — one or two sentences on what this project does.",
      zh: "【佔位】一兩句話描述這個專案做什麼。",
    },
    githubUrl: "https://github.com/PLACEHOLDER/PLACEHOLDER-two",
    context: { en: "PLACEHOLDER Company", zh: "【佔位】某某公司" },
    images: [
      "/projects/placeholder-2.svg",
      "/projects/placeholder-3.svg",
      "/projects/placeholder-1.svg",
    ],
    featured: true,
  },
  {
    id: "proj-3",
    title: { en: "PLACEHOLDER Project Three", zh: "【佔位】專案三" },
    description: {
      en: "PLACEHOLDER — one or two sentences on what this project does.",
      zh: "【佔位】一兩句話描述這個專案做什麼。",
    },
    githubUrl: "https://github.com/PLACEHOLDER/PLACEHOLDER-three",
    context: { en: "Personal project", zh: "個人專案" },
    images: [
      "/projects/placeholder-3.svg",
      "/projects/placeholder-1.svg",
      "/projects/placeholder-2.svg",
    ],
    featured: true,
  },
  {
    id: "proj-4",
    title: { en: "PLACEHOLDER Project Four", zh: "【佔位】專案四" },
    description: {
      en: "PLACEHOLDER — no images yet, shown in the plain list below the showcase.",
      zh: "【佔位】還沒有圖片，顯示在精選卡片下方的純文字清單。",
    },
    githubUrl: "https://github.com/PLACEHOLDER/PLACEHOLDER-four",
    context: { en: "Personal project", zh: "個人專案" },
  },
];
