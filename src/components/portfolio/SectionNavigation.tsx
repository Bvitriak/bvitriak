"use client";

import { useSyncExternalStore } from "react";
import { localePaths, type Locale } from "@/content/locales";
import { translations } from "@/content/translations";
import { PageMotion } from "./PageMotion";
import { sectionFromHash, sectionIds } from "./sections";
import styles from "./Portfolio.module.css";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function getHash() {
  return window.location.hash;
}

function getInitialHash() {
  return null;
}

export function SectionNavigation({ locale }: { locale: Locale }) {
  const hash = useSyncExternalStore(subscribe, getHash, getInitialHash);
  const section = sectionFromHash(hash ?? "");
  const copy = translations[locale].navigation;

  return (
    <>
      <nav className={styles.navigation} aria-label={copy.label}>
        {sectionIds.map((id) => (
          <a
            key={id}
            className={styles.navigationLink}
            data-section-link={id}
            href={"#" + id}
            aria-current={hash !== null && section === id ? "location" : undefined}
          >
            <span>{copy[id]}</span>
          </a>
        ))}
      </nav>
      {hash !== null && <PageMotion hash={hash} />}
    </>
  );
}

export function LanguageNavigation({ locale }: { locale: Locale }) {
  const section = sectionFromHash(useSyncExternalStore(subscribe, getHash, getInitialHash) ?? "");
  const copy = translations[locale].language;

  return (
    <nav className={styles.language} aria-label={copy.label}>
      {(["en", "ru"] as const).map((language) => (
        <a
          key={language}
          hrefLang={language}
          href={localePaths[language] + (section === "home" ? "" : "#" + section)}
          aria-label={copy[language]}
          aria-current={locale === language ? "page" : undefined}
        >
          {language.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
