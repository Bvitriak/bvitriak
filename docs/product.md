# Bvitriak portfolio

The site presents Bvitriak's design and development work to prospective clients, collaborators and employers. It is a static site with an English home at `/` and a Russian home at `/ru/`. Each locale includes an introduction, two featured projects and four professional profile links. The site does not collect visitor data or run forms, accounts or analytics.

## Interface

- The outlined frame contains two columns. The identity and vertical navigation occupy the left column, and Home, Projects or Contact occupies the right. The active navigation entry uses a dot, retains its accessible name and shows its label on keyboard focus.
- Home displays the introduction at the bottom right. Projects shows linked project names and compact date/role metadata. Contact shows only profile links, aligned on the right. Language and theme controls remain vertically aligned outside the frame for standard viewports.
- The frame normally fits the viewport. On small viewports or with enlarged text or custom spacing, content wraps and the document can scroll to keep links and text reachable.
- The dark palette is the default. The visitor can select a light theme, and the browser stores that preference locally.
- A brief sweep along the top of the frame marks the first visit in a tab. It is decorative, sits outside the content area and never captures input. Content and navigation are usable immediately. Text supports browser selection, copying and translation.
- The decorative background uses the existing GLSL smoke and a theme-matched CSS haze. Reduced motion uses a static CSS haze. The tab icon is a 48 px derivative of the existing image.

## Acceptance

- Both locale exports have the correct document language, title, canonical and reciprocal language alternates.
- All sections and outbound links are present in static HTML. Ordinary anchors provide section navigation and skip links without hydration. The enhanced experience exposes the active location and preserves the current section when switching language.
- Keyboard navigation, 24 CSS px minimum interactive targets and text wrapping work at a width of 320 CSS px. Native modifier clicks and browser history remain available.
- A missing page shows localized recovery content and links to both locales. The shared 404 includes both languages in the static document.
- The site builds with Next.js static export and is checked in CI as a static artifact.
