"use client";

import { useEffect, useState } from "react";
import { localePaths, type Locale } from "@/content/locales";
import { translations } from "@/content/translations";
import styles from "./NotFoundContent.module.css";

export function NotFoundContent() {
  const [locale, setLocale] = useState<Locale | null>(null);

  useEffect(() => {
    const russianPath = window.location.pathname === "/ru" || window.location.pathname.startsWith(localePaths.ru);
    const activeLocale = russianPath ? "ru" : "en";
    document.documentElement.lang = activeLocale;

    // The shared 404 retains both languages in static HTML for requests without hydration.
    const frame = window.requestAnimationFrame(() => setLocale(activeLocale));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const title = locale ? "404 – " + translations[locale].notFound.title + " | Bvitriak" : "404 | Bvitriak";

  return (
    <>
      <title>{title}</title>
      <main className={styles.page}>
        <span className={styles.code} aria-hidden="true">404</span>
        {(["en", "ru"] as const).map((language) => {
          const copy = translations[language].notFound;
          return (
            <section key={language} lang={language} hidden={locale !== null && locale !== language}>
              <h1>{copy.title}</h1>
              <p>{copy.description}</p>
            </section>
          );
        })}
        <nav className={styles.links}>
          {(["en", "ru"] as const).map((language) => (
            <a key={language} lang={language} hrefLang={language} href={localePaths[language]}>
              {translations[language].notFound.home}
            </a>
          ))}
        </nav>
      </main>
    </>
  );
}
