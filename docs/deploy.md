# Build and deployment

Use the Node version in `.nvmrc` and pnpm 12.6.0. The development toolchain requires Node 24 or newer.

- Install with `pnpm install --frozen-lockfile`.
- Run `pnpm dev` for editing.
- Run `pnpm check` for lint, type checks, static build and static HTML smoke checks.
- Run `pnpm smoke:browser` after building. CI uses the Chrome shipped with the GitHub runner. Set `CHROME_PATH` to the browser executable if it is installed under a different name.

`pnpm build` exports the static artifact to `out/`. Use a clean checkout for manual builds and publish the full artifact. The export serves English at `/`, Russian at `/ru/` and both locales' assets at root-relative paths. The smoke checks inspect the emitted links, section targets, metadata, 404 and absence of an initial overlay. The Chrome check opens the built site with JavaScript disabled and then verifies that the intro appears and finishes after a regular load.

GitHub Pages manages the custom domain and enforces HTTPS. The Pages workflow builds and publishes from `main`. To rebuild the current commit, run the deploy workflow from the Actions tab. The required `quality` check runs on pull requests before merge. For a static host other than Pages, configure missing paths to serve the generated `404.html` with status 404. The shared response contains both languages, and the browser highlights the language for the original URL.

See [GitHub governance](./github-governance.md) for repository settings and [HTTP response headers](./security-headers.md) for delivery-layer policy.
