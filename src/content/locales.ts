export const localePaths = {
  en: "/",
  ru: "/ru/",
} as const;

export type Locale = keyof typeof localePaths;
