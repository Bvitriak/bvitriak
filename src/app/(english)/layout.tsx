import type { ReactNode } from "react";
import { Document } from "@/components/site/Document";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
