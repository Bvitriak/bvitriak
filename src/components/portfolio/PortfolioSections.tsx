import type { Locale } from "@/content/locales";
import { formatProjectDate, projects, socialLinks } from "@/content/projects";
import { translations } from "@/content/translations";
import styles from "./Portfolio.module.css";

export function PortfolioSections({ locale }: { locale: Locale }) {
  const copy = translations[locale];

  return (
    <>
      <section
        id="home"
        tabIndex={-1}
        className={styles.panelSection + " " + styles.homePanel}
        aria-labelledby="home-title"
      >
        <h2 className={styles.visuallyHidden} id="home-title">
          {copy.navigation.home}
        </h2>
        <p className={styles.homeStatement} data-motion>
          {copy.hero.statement}
        </p>
      </section>

      <section id="projects" tabIndex={-1} className={styles.panelSection} aria-labelledby="projects-title">
        <h2 className={styles.visuallyHidden} id="projects-title">
          {copy.navigation.projects}
        </h2>
        <ol className={styles.projectList} role="list">
          {projects.map((project) => {
            const date = formatProjectDate(project.date, copy.projects.months);
            return (
              <li key={project.href} className={styles.projectRow} data-motion>
                <a
                  className={styles.projectLink}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={project.name + ": " + copy.projects.open}
                >
                  {project.name}
                </a>
                <span className={styles.projectMeta}>
                  <time dateTime={date.iso}>{date.label}</time>
                  <span aria-hidden="true">/</span>
                  <span>{copy.projects.roles[project.role]}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section
        id="contact"
        tabIndex={-1}
        className={styles.panelSection + " " + styles.contactPanel}
        aria-labelledby="contact-title"
      >
        <h2 className={styles.visuallyHidden} id="contact-title">
          {copy.navigation.contact}
        </h2>
        <span id="info" tabIndex={-1} className={styles.visuallyHidden} aria-labelledby="contact-title" />
        <nav className={styles.contactSocials} aria-label={copy.contact.linksLabel}>
          {socialLinks.map(({ label, href }) => (
            <a
              key={href}
              className={styles.socialLink}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              data-motion
            >
              {label}
            </a>
          ))}
        </nav>
      </section>
    </>
  );
}
