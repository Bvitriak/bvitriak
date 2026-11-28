import type { MonthKey, ProjectRoleKey } from "./translations";

type ProjectDate = {
  year: number;
  month: MonthKey;
  day: number;
};

type Project = {
  name: string;
  href: string;
  date: ProjectDate;
  role: ProjectRoleKey;
};

export const projects: readonly Project[] = [
  {
    name: "STOLBYPC",
    href: "https://stolbypc.ru/",
    date: { year: 2026, month: "10", day: 1 },
    role: "designDevelopment",
  },
  {
    name: "ORANGY",
    href: "https://bvitriak.github.io/Orangy/",
    date: { year: 2026, month: "08", day: 20 },
    role: "designDevelopment",
  },
];

export const socialLinks = [
  { label: "X", href: "https://x.com/Bitriak" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bvitriak" },
  { label: "GitHub", href: "https://github.com/Bvitriak" },
  { label: "Figma", href: "https://www.figma.com/@bitriak" },
];

export function formatProjectDate(date: ProjectDate, months: Record<MonthKey, string>) {
  const { year, month, day } = date;
  const iso = String(year) + "-" + month + "-" + String(day).padStart(2, "0");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || year === 0) {
    throw new Error("Invalid project date: " + iso);
  }
  const utcDate = new Date(iso);
  if (!Number.isFinite(utcDate.getTime()) || utcDate.toISOString().slice(0, 10) !== iso) {
    throw new Error("Invalid project date: " + iso);
  }

  return { iso, label: months[month] + "." + String(year).slice(-2) };
}
