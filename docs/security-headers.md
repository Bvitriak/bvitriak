# HTTP response headers

The portfolio uses Next.js static export. Apply these headers at a CDN or web server you control. GitHub Pages does not expose per-repository HTTP header configuration through this workflow. Pages HTTPS enforcement and the existing redirect remain responsible for this deployment until a configurable delivery layer is in place.

## Suggested response policy

| Header | Value or deployment rule |
| --- | --- |
| Content-Security-Policy | Start in report-only mode with the policy below. Supply the SHA-256 hashes of all inline scripts from the exact published export. |
| X-Frame-Options | `DENY`. Also set `frame-ancestors 'none'` in the HTTP CSP header. |
| X-Content-Type-Options | `nosniff`. Serve HTML, JS, CSS and fonts with their correct content types. |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), payment=()` |
| Strict-Transport-Security | `max-age=31536000` on HTTPS only after confirming the hostname is permanently HTTPS. Add `includeSubDomains` only after validating every affected subdomain. |

Example CSP value for the browser smoke-tested export structure. The hash entries must be substituted with the values for the deployment.

```text
default-src 'none'; script-src 'self' 'sha256-<hash-for-inline-script>'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'
```

Next.js emits inline bootstrap and navigation data scripts in exported HTML. Extract the exact text between each inline script's opening and closing tag, hash its UTF-8 bytes with SHA-256, Base64-encode the digest and prefix it with `sha256-`. Build the hash list from the same artifact being promoted and include `/`, `/ru/` and `404.html`. A global policy can use the union of those hashes. Regenerate the list on each build. The runtime chunk and GSAP load from the same origin. Style permissions allow inline styles used by the application and framework. Keep the script policy free of `unsafe-inline` and `unsafe-eval`.

Use the same policy on the localized documents and error response. While in report-only mode, inspect browser violations on both locale pages and the 404, then run the smoke checks against the proposed delivery configuration. Verify that JavaScript navigation, theme, GSAP, fonts, CSS and WebGL work before enforcing CSP. Confirm the actual headers with an HTTP request after rollout. Frame restrictions require an HTTP response header. A CSP meta tag cannot apply `frame-ancestors`.

- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [Content Security Policy Level 3](https://www.w3.org/TR/CSP3/)
