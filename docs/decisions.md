# Technical decisions

## Static export and progressive enhancement

Next.js generates English and Russian documents at the domain root. Each locale has its own HTML language. Both reuse the document shell and metadata builder. The portfolio body and its three panels are Server Components with native fragment targets. With CSS selector support, the active fragment controls which panel is shown, with Home as the default. Browsers without that selector support show the panels in document order. The legacy `#info` fragment still opens Contact.

The focusable sections are the native targets for the in-page links. A skip link for the currently visible panel points to that same section. Ordinary navigation is handled by the browser. The client navigation only reads the fragment to announce the current section, retain it across locale links and scope the GSAP transition. The content remains readable if all client scripts are unavailable. Localized UI text and metadata live in `src/content/translations.ts`. Project dates have a typed month and are checked for a valid calendar date during the build.

GitHub Pages serves one top-level `404.html` for missing URLs. Next.js generates that document through the global-not-found convention, currently behind its experimental flag. The shared static document has English and Russian content marked with the respective language. In the browser, the enhanced 404 selects Russian for `/ru` and `/ru/…` and English for other paths. Both languages and both home links are available without JavaScript. The path selection does not redirect the visitor or alter the HTTP response status.

## Typography and motion

Jura remains the primary family and JetBrains Mono remains the secondary family. Both Latin and Cyrillic subsets are local. The browser requests the faces it uses. The export adds no unconditional font preload hints.

The first-visit sweep is mounted by the client alone. CSS owns its maximum visible duration, starts from a hidden fallback and never intercepts pointer input. The component removes the decoration after the animation. There is no document, font or background readiness gate. Reduced motion skips the sweep and the GSAP transition.

With motion enabled, the CSS haze displays while Three.js loads. A successful shader draw switches to the canvas. Reduced motion keeps the static CSS haze and bypasses the Three.js import. The renderer caps drawing at 30 FPS on narrow screens and 60 FPS on wider screens, with DPR ceilings of 1.5 and 1.75 respectively and a three-million-pixel drawing-buffer budget. It suspends drawing on hidden tabs. The CSS background returns if context is lost, and the renderer resizes and resumes after restoration. Resources acquired during initialization are registered for cleanup immediately, including partial initialization failures.

## Theme and deployment

Dark is the default in HTML. The browser restores a saved theme and syncs theme changes across tabs when local storage is available. GitHub Actions publishes the validated static export from `main` to the custom domain. See [deployment](./deploy.md) and [HTTP response headers](./security-headers.md).
