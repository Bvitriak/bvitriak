# Build and deployment

## Local development

- Run \`pnpm install --frozen-lockfile\` to install the declared dependencies.
- Run \`pnpm dev\` and open the local URL printed by Next.js.
- Run \`pnpm check\` to lint, check types and build the static export.

## Static hosting

\`pnpm build\` writes the site to \`out/\`. Publish its contents at the domain root. The English page is at \`/\` and the Russian page is at \`/ru/\`.

## GitHub Pages

The deployment workflow publishes the export of \`main\` at <https://www.bvitriak.site/>. GitHub Pages manages the custom domain and enforces HTTPS. Both locales load styles, scripts, fonts and the favicon from the domain root.

Pull requests run the \`quality\` check before merging. Use the deploy workflow in the Actions tab to publish the current version of \`main\` again.

See [GitHub governance](./github-governance.md) for repository settings.
