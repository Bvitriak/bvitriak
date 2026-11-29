export const LANGUAGE_DESTINATION_KEY = "bvitriak-language-destination";

const initializePreferences = `
try {
  if (localStorage.getItem("bvitriak-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}
try {
  if (sessionStorage.getItem("bvitriak-intro-seen") === "true") {
    document.documentElement.dataset.introSeen = "";
  }
  const destination = sessionStorage.getItem(${JSON.stringify(LANGUAGE_DESTINATION_KEY)});
  if (destination === location.href) {
    sessionStorage.removeItem(${JSON.stringify(LANGUAGE_DESTINATION_KEY)});
    document.documentElement.dataset.languageSwitch = "entering";
    setTimeout(() => {
      if (document.documentElement.dataset.languageSwitch === "entering") {
        delete document.documentElement.dataset.languageSwitch;
      }
    }, 2000);
  }
} catch {}
`;

export function DocumentPreferences() {
  return <script dangerouslySetInnerHTML={{ __html: initializePreferences }} />;
}
