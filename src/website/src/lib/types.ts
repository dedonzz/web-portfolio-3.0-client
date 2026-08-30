export type Locale = "en" | "zh";

export type Localized<T = string> = Record<Locale, T>;

export interface EducationEntry {
  id: string;
  school: Localized;
  degree: Localized;
  period: string;
  description: Localized;
}

export interface ExperienceEntry {
  id: string;
  org: Localized;
  role: Localized;
  period: string;
  description: Localized;
}

export interface ProjectEntry {
  id: string;
  title: Localized;
  description: Localized;
  githubUrl: string;
  demoUrl?: string;
  context?: Localized;
  /** Up to three images. Only an entry with at least one image can be `featured`. */
  images?: string[];
  /** Shown in the stacking-card showcase instead of the plain GitHub-link list. Requires `images`. */
  featured?: boolean;
}
