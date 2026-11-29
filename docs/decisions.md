# Technical decisions

## Static site and localization

Next.js builds the portfolio to static files. The site contains a fixed biography and two featured projects, so it needs no application server, database, accounts or editing interface. Revisit storage and server needs if the site gains a content editor or dynamic user data.

English uses \`/\` and Russian uses \`/ru/\`. Each document defines its language and metadata. The locale links preserve the current section in the URL hash. A regular language click records the destination in session storage and follows the link immediately. The new document reads that marker before paint and fades in the translated content when the requested section has rendered. If hydration stalls, the static content becomes visible after two seconds. Reduced motion skips the fade. All translated copy, metadata, role labels and month names are in \`src/content/translations.ts\`. Project records store an ISO date and a role key in \`src/content/projects.ts\`.

Global \`user-select\` rules and client listeners for \`copy\` and \`cut\` disable ordinary selection and copying as a design decision. The original text remains available in source and via developer tools.

## Type and layout

Jura Light sets the owner name and project titles, with a shared responsive size. Jura supplies the main text. JetBrains Mono supplies project dates and small labels. Advent Pro is used on the intro. Both Latin and Cyrillic WOFF2 subsets are included through \`next/font/local\` and served from the site's own origin.

The frame uses one responsive inset on all four sides. The author credit sits below the frame. The Home copy aligns to the right with matching right and bottom insets. The name and role share a visible left edge. The navigation remains vertical and replaces the current label with a dot. The two control groups sit outside the left edge. Narrow screens keep both columns and reduce typography and spacing.

Only one of Home, Projects and Contact is visible in the right panel. Home shows the biography, Projects lists names and date/role metadata, and Contact centers the profile links vertically. The canvas fills the frame. The dark theme uses a black background and a contrasting frame.

Each document restores the saved theme from local storage before paint. Theme buttons use a 280 ms View Transition to blend the interface and ambient background together. Browsers without the API use the CSS color transitions. With reduced motion, the theme changes immediately.

## Ambient background and intro

A first visit in a tab shows the loading intro. Its seen state is recorded in \`sessionStorage\`. The next document reads that state before paint to hide the intro. A regular language click records completion before leaving the current route. The intro waits for document load, fonts and the ambient readiness signal, with a six-second fallback after its effect starts. Reduced motion uses a short static version.

After hydration, the client imports Three.js dynamically. The custom shader builds a soft haze with moving noise blended through domain distortion and a smooth contour. Its time multiplier is \`1.8\`. The haze runs independently of the pointer. The canvas caps DPR at 2 on wide screens and 1.5 on narrow screens. Narrow screens render at about 30 frames per second. Reduced motion draws a still frame. Hidden tabs stop scheduling frames, and unmount releases geometry, material, listeners and renderer.

An animated CSS background covers startup, unavailable WebGL and context loss. The canvas becomes visible after a successful render and resumes when WebGL is restored. Both backgrounds honor the reduced-motion preference.

## GitHub Pages

Local builds and GitHub Actions export the same domain-root layout. The workflow publishes from \`main\` to <https://www.bvitriak.site/>.
