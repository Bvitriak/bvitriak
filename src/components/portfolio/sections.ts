export const sectionIds = ["home", "projects", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

export function sectionFromHash(hash: string): SectionId {
  switch (hash) {
    case "#projects":
      return "projects";
    case "#contact":
    case "#info":
      return "contact";
    default:
      return "home";
  }
}
