import { AmbientCanvas } from "@/components/ambient/AmbientCanvas";
import type { Locale } from "@/content/locales";
import { translations } from "@/content/translations";
import { LoadingScreen } from "./LoadingScreen";
import { PortfolioSections } from "./PortfolioSections";
import { LanguageNavigation, SectionNavigation } from "./SectionNavigation";
import { sectionIds } from "./sections";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Portfolio.module.css";

export function Portfolio({ locale }: { locale: Locale }) {
  const copy = translations[locale];

  return (
    <div className={styles.page}>
      {sectionIds.map((id) => (
        <a key={id} className={styles.skipLink} data-skip={id} href={"#" + id}>
          {copy.skip}
        </a>
      ))}

      <div className={styles.frame}>
        <AmbientCanvas />
        <LoadingScreen />
        <aside className={styles.sidebar}>
          <div className={styles.identity}>
            <h1 className={styles.name}>Bvitriak</h1>
            <span className={styles.role}>{copy.hero.role}</span>
          </div>

          <SectionNavigation locale={locale} />
        </aside>

        <main className={styles.stage}>
          <PortfolioSections locale={locale} />
        </main>
      </div>

      <div className={styles.sideControls}>
        <LanguageNavigation locale={locale} />
        <ThemeToggle locale={locale} />
      </div>

      <footer className={styles.footer}>
        <span>© 2026 Bvitriak</span>
      </footer>
    </div>
  );
}
