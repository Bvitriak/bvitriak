import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const exportDirectory = "out";
const site = "https://www.bvitriak.site";
const destinations = [
  "https://stolbypc.ru/",
  "https://bvitriak.github.io/Orangy/",
  "https://x.com/Bitriak",
  "https://www.linkedin.com/in/bvitriak",
  "https://github.com/Bvitriak",
  "https://www.figma.com/@bitriak",
];

function readMarkup(path: string) {
  return readFileSync(join(exportDirectory, path), "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function tags(markup: string, tag: string) {
  const elements = markup.matchAll(new RegExp("<" + tag + "\\b[^>]*>", "gi"));
  return Array.from(elements, ([element]) =>
    Object.fromEntries(Array.from(element.matchAll(/([\w-]+)="([^"]*)"/g), ([, name, value]) => [name.toLowerCase(), value])),
  );
}

for (const [locale, path, canonical] of [
  ["en", "index.html", site + "/"],
  ["ru", "ru/index.html", site + "/ru/"],
]) {
  test(locale + " exports navigable portfolio content without JavaScript", () => {
    const markup = readMarkup(path);
    assert.equal(tags(markup, "html")[0].lang, locale);
    const anchors = tags(markup, "a");
    for (const href of destinations) {
      assert(anchors.some((anchor) => anchor.href === href), "Missing destination " + href);
    }
    for (const id of ["home", "projects", "contact"]) {
      assert(anchors.some((anchor) => anchor.href === "#" + id), "Missing section link " + id);
      assert(tags(markup, "section").some((section) =>
        section.id === id && section.tabindex === "-1" && !("hidden" in section),
      ), "Missing focusable target " + id);
    }

  });

  test(locale + " does not render a pre-hydration loading overlay", () => {
    assert.doesNotMatch(readMarkup(path), /data-portfolio-intro|role="status"|loadingScreen/);
  });

  test(locale + " exports reciprocal locale metadata", () => {
    const links = tags(readMarkup(path), "link");
    assert(links.some((link) => link.rel === "canonical" && link.href === canonical));
    for (const [language, href] of [["en", site + "/"], ["ru", site + "/ru/"], ["x-default", site + "/"]]) {
      assert(links.some((link) => link.rel === "alternate" && link.hreflang === language && link.href === href));
    }
  });
}

test("shared 404 contains both languages and recovery links", () => {
  const markup = readMarkup("404.html");
  assert(tags(markup, "meta").some((meta) => meta.name === "robots" && meta.content.includes("noindex")));
  const languages = tags(markup, "section").map((section) => section.lang);
  assert.deepEqual(languages, ["en", "ru"]);
  const links = tags(markup, "a");
  for (const href of ["/", "/ru/"]) assert(links.some((link) => link.href === href));
});

test("static export excludes macOS metadata", () => {
  assert(!readdirSync(exportDirectory, { recursive: true, encoding: "utf8" }).some((file) => file.endsWith(".DS_Store")));
});
