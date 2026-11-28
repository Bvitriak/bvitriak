import type { Metadata } from "next";
import { Document } from "@/components/site/Document";
import { NotFoundContent } from "@/components/site/NotFoundContent";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <NotFoundContent />
    </Document>
  );
}
