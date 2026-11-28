import type { ReactNode } from "react";
import { Document } from "@/components/site/Document";

export default function RussianLayout({ children }: { children: ReactNode }) {
  return <Document locale="ru">{children}</Document>;
}
