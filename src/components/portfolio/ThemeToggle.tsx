"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import type { Locale } from "@/content/translations";
import { translations } from "@/content/translations";
import styles from "./Portfolio.module.css";

type Theme = "dark" | "light";

function subscribeToTheme(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== "bvitriak-theme") return;
    document.documentElement.dataset.theme = event.newValue === "light" ? "light" : "dark";
    callback();
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener("bvitriak-theme-change", callback);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("bvitriak-theme-change", callback);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event("bvitriak-theme-change"));
  try {
    window.localStorage.setItem("bvitriak-theme", theme);
  } catch {
    return;
  }
}

function switchTheme(theme: Theme) {
  if (theme === getThemeSnapshot() && !document.activeViewTransition) return;

  if (
    typeof document.startViewTransition !== "function" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    applyTheme(theme);
    return;
  }

  document.startViewTransition(() => {
    flushSync(() => applyTheme(theme));
  });
}

export function ThemeToggle({ locale }: { locale: Locale }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const copy = translations[locale];

  return (
    <div className={styles.themeOptions} role="group" aria-label={copy.theme.label}>
      {(["dark", "light"] as const).map((option) => (
        <button
          className={styles.themeOption}
          key={option}
          type="button"
          aria-pressed={theme === option}
          onClick={() => switchTheme(option)}
        >
          <span className={styles.themeSwatch} aria-hidden="true" />
          <span>{copy.theme[option]}</span>
        </button>
      ))}
    </div>
  );
}
