import type { Locale } from "./locales";
export type ProjectRoleKey = "designDevelopment";
export type MonthKey =
  | "01"
  | "02"
  | "03"
  | "04"
  | "05"
  | "06"
  | "07"
  | "08"
  | "09"
  | "10"
  | "11"
  | "12";

export type Translation = {
  metadata: {
    title: string;
    description: string;
    openGraphLocale: string;
  };
  skip: string;
  navigation: {
    label: string;
    home: string;
    projects: string;
    contact: string;
  };
  hero: {
    role: string;
    statement: string;
  };
  notFound: {
    title: string;
    description: string;
    home: string;
  };
  projects: {
    open: string;
    roles: Record<ProjectRoleKey, string>;
    months: Record<MonthKey, string>;
  };
  contact: {
    linksLabel: string;
  };
  theme: {
    label: string;
    dark: string;
    light: string;
  };
  language: {
    label: string;
    en: string;
    ru: string;
  };
};

export const translations: Record<Locale, Translation> = {
  en: {
    metadata: {
      title: "Bvitriak – Designer & Developer",
      description:
        "Portfolio of Bvitriak, designer and developer. Explore selected work and find links to professional profiles.",
      openGraphLocale: "en_US",
    },
    skip: "Skip to content",
    navigation: {
      label: "Main navigation",
      home: "Home",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      role: "Designer & Developer",
      statement:
        "Born in 2007 in Krasnoyarsk, Russia. I create considered digital interfaces and interactive web experiences, bringing visual precision together with clean code.",
    },
    notFound: {
      title: "Page not found",
      description: "The address may have changed. Return to the portfolio.",
      home: "English portfolio",
    },
    projects: {
      open: "Open project",
      roles: {
        designDevelopment: "Design & Development",
      },
      months: {
        "01": "Jan",
        "02": "Feb",
        "03": "Mar",
        "04": "Apr",
        "05": "May",
        "06": "Jun",
        "07": "Jul",
        "08": "Aug",
        "09": "Sep",
        "10": "Oct",
        "11": "Nov",
        "12": "Dec",
      },
    },
    contact: {
      linksLabel: "Find me on",
    },
    theme: {
      label: "Toggle color theme",
      dark: "Dark",
      light: "Light",
    },
    language: {
      label: "Choose language",
      en: "EN (English)",
      ru: "RU (Russian)",
    },
  },
  ru: {
    metadata: {
      title: "Bvitriak – дизайнер и разработчик",
      description:
        "Портфолио дизайнера и разработчика Bvitriak. Избранные проекты и ссылки на профессиональные профили.",
      openGraphLocale: "ru_RU",
    },
    skip: "Перейти к содержимому",
    navigation: {
      label: "Основная навигация",
      home: "Главная",
      projects: "Проекты",
      contact: "Контакты",
    },
    hero: {
      role: "Дизайнер и разработчик",
      statement:
        "Родился в 2007 году в Красноярске, Россия. Создаю продуманные цифровые интерфейсы и интерактивный веб, соединяя визуальную точность с чистым кодом.",
    },
    notFound: {
      title: "Страница не найдена",
      description: "Возможно, адрес изменился. Вернитесь в портфолио.",
      home: "Портфолио на русском",
    },
    projects: {
      open: "Открыть проект",
      roles: {
        designDevelopment: "Дизайн и разработка",
      },
      months: {
        "01": "Янв",
        "02": "Фев",
        "03": "Мар",
        "04": "Апр",
        "05": "Май",
        "06": "Июн",
        "07": "Июл",
        "08": "Авг",
        "09": "Сен",
        "10": "Окт",
        "11": "Ноя",
        "12": "Дек",
      },
    },
    contact: {
      linksLabel: "Мои профили",
    },
    theme: {
      label: "Переключить цветовую тему",
      dark: "Тёмная",
      light: "Светлая",
    },
    language: {
      label: "Выбрать язык",
      en: "EN (английский)",
      ru: "RU (русский)",
    },
  },
};
