# Bvitriak portfolio

The site presents Bvitriak's work and areas of expertise to prospective clients, collaborators and employers. English is at the domain root and Russian is at the locale path. The portfolio contains two projects, four external profiles and a short biography.

## Scope

- The three sections are Home, Projects and Contact. The former Info section now points to Contact.
- The site has no forms, analytics, accounts, uploads or visitor data collection.
- The interface disables text selection and standard copy. The default theme is dark and the browser stores the selected theme locally.
- The decorative WebGL background moves independently of the pointer. It uses soft, continuous shapes and moves at two thirds of its original speed. Content remains available when WebGL is unavailable or the visitor requests reduced motion.

## Layout

- A thin frame encloses two columns. The name and role share a visible left edge, with vertical navigation below. The right column displays the selected section. The current item appears as a stationary dot. The other two entries are links.
- Language and theme controls sit outside the left frame edge, with language above theme. The language options are closer together than the theme options. On phones, both control groups have larger tap areas and more room along the frame.
- Changing the theme crossfades the full composition in browsers with View Transitions support. Changing the language fades in the translated content while retaining the current section and saved theme. Reduced motion applies both changes without the fades.
- Home places the short biography at the lower right, with equal visible padding on the right and bottom. Projects shows linked names and a compact date and role line without a visible heading or dividers. Dates use a capitalized abbreviated month and two-digit year. Contact centers its profile links vertically on the right.
- The Home copy and social links use the navigation font size. Project metadata matches it on desktop and uses smaller type on phones. Social links share the main navigation spacing. The footer uses the same size as the language and theme labels.
- The mobile layout keeps both columns and the vertical menu. Spacing and type adapt to the available width and height. The frame uses equal responsive insets on all sides and the selected section fits in the intended viewport without scrolling.
- The preferred palette combines a black background, large light typography, a contrasting frame and a soft haze inside the frame. The tab icon is defined in \`src/app/icon.png\`.
- The first visit in a tab shows a full-screen intro with the portfolio name and an animated line. The intro waits for the document, fonts and first ambient frame. The fallback starts hiding it within six seconds of client initialization. Switching languages marks it as seen for the tab.

## Acceptance criteria

- Both locales have their own metadata and correct document language. Language, theme, section navigation and external links work.
- The layout adapts to phone, tablet and desktop widths while preserving the two-column frame.
- The ambient layer uses Three.js and GLSL. Section transitions use GSAP. The site builds for static hosting with local Advent Pro, Jura and JetBrains Mono fonts.
