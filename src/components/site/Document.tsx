import type { ReactNode } from "react";
import type { Locale } from "@/content/locales";
import { fontVariables } from "@/styles/fonts";
import "@/styles/tokens.css";
import "@/app/globals.css";

export function Document({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale} data-theme="dark" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
