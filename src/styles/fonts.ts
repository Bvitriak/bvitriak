import localFont from "next/font/local";

const juraLatin = localFont({
  src: "../assets/fonts/jura/latin.woff2",
  display: "swap",
  weight: "300 700",
  preload: false,
  variable: "--font-jura-latin",
  adjustFontFallback: false,
});

const juraCyrillic = localFont({
  src: "../assets/fonts/jura/cyrillic.woff2",
  display: "swap",
  weight: "300 700",
  preload: false,
  variable: "--font-jura-cyrillic",
  adjustFontFallback: false,
});

const jetBrainsMonoLatin = localFont({
  src: "../assets/fonts/jetbrains-mono/latin.woff2",
  display: "swap",
  weight: "300 700",
  preload: false,
  variable: "--font-jetbrains-mono-latin",
  adjustFontFallback: false,
});

const jetBrainsMonoCyrillic = localFont({
  src: "../assets/fonts/jetbrains-mono/cyrillic.woff2",
  display: "swap",
  weight: "300 700",
  preload: false,
  variable: "--font-jetbrains-mono-cyrillic",
  adjustFontFallback: false,
});

export const fontVariables = [
  juraLatin.variable,
  juraCyrillic.variable,
  jetBrainsMonoLatin.variable,
  jetBrainsMonoCyrillic.variable,
].join(" ");
