# Personal Portfolio Review

**Review date:** 2026-12-10  
**Project:** `Projects/Personal-Portfolio/`  
**Scope:** Code, dependency, privacy, build, and browser review. Dependency updates were applied only after the user selected the critical and high-severity groups. The copied app source/UI was not changed; the original portfolio was not modified.

## Summary

The copied Next.js portfolio installs, lints, builds, and renders locally. All nine content sections were present; desktop and mobile layouts had no horizontal overflow at the tested viewport sizes. The original audit found **18 vulnerabilities**. After targeted dependency updates and a clean install, `npm audit` reports **0 vulnerabilities**. The production build and dev server still emit a non-blocking workspace-root warning.

The highest-priority original finding was the vulnerable direct production dependency on Next.js. Remaining findings were primarily in development tooling, with several transitive production dependencies also affected. The selected package changes and updated dependency tree are recorded below.

## Tests performed

| Test | Result |
|---|---|
| `npm ci` | Passed from the updated lockfile; npm reported 0 vulnerabilities. |
| `npm audit` | Passed; 0 vulnerabilities after updates. |
| `npm run lint` | Passed after clean install. |
| `npm run build` | Passed after clean install; Next.js compiled, TypeScript checks completed, and `/` and `/_not-found` were generated. |
| Development server | Started at `http://127.0.0.1:3012` after updates; the home page loaded successfully. The server was stopped after testing. |
| Content sections | The nine expected section IDs (`about`, `education`, `skills`, `experience`, `projects`, `github`, `certificates`, `achievements`, `contact`) were present, along with the hero and footer. |
| Responsive layout | Tested at 1440px and 375px viewport widths. Document widths were 1432px and 367px respectively; no horizontal overflow was observed. |
| Navigation | Desktop About navigation and mobile menu navigation to Projects worked. Internal hash links had no missing targets. |
| Image and static assets | Profile image loaded. Resume returned HTTP 200 as a PDF; favicon returned HTTP 200. |
| Missing route | A deliberate nonexistent-route probe returned HTTP 404, as expected. |
| Contact form | Empty submission displayed required-field validation. No form POST was sent; the live Formspree delivery was not tested. |
| Browser errors | After a clean reload on the updated dependencies, no console errors or page errors were observed. The earlier deliberate 404 route probe returned the expected 404. |
| External links | 28 HTTPS links were present. Their remote destinations were not individually opened or availability-tested. |

## Dependency security findings

The original `npm audit` summary was **18 vulnerabilities: 2 critical, 8 high, 8 moderate, and 0 low**. The tables record the **pre-update** vulnerable package entries. The line references are historical locations in the original [`package-lock.json`](./package-lock.json) before it was updated; they do not point to vulnerable versions in the current lockfile. The itemized package/path list is not a one-to-one count of npm advisories: one advisory can affect multiple installed versions or paths. “Production” means present in the production dependency tree; “development-only” findings are in lint/build tooling and are not shipped as runtime dependencies. An audit finding confirms an affected package/version, not that every advisory condition is reachable in this application. Individual CVE/GHSA identifiers were not retained in the original audit output, so none are inferred here.

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🔴 CRITICAL | [`package-lock.json`](./package-lock.json) (baseline line) | 5085 | RESOLVED — `next@16.2.6` direct production dependency with critical advisories, including conditional RCE, SSRF, information-disclosure, and cache issues. | 9/10 |
| 2 | 🔴 CRITICAL | [`package-lock.json`](./package-lock.json) (baseline line) | 2708 | RESOLVED — `cross-spawn@7.0.6`: project → dev `eslint@9.39.4` → `cross-spawn`; development tooling only. | 9/10 |
| 3 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 1798, 2513 | RESOLVED — `brace-expansion@5.0.6`: dev `eslint-config-next` → `typescript-eslint` → parser → typescript-estree → `minimatch@10.2.5` → brace-expansion. `brace-expansion@1.1.15`: dev `eslint` → `@eslint/config-array` → `minimatch@3.1.5` → brace-expansion. | 9/10 |
| 4 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 2537 | RESOLVED — `browserslist@4.28.2`: dev `eslint-config-next` → `eslint-plugin-react-hooks` → Babel compilation-target packages → browserslist. | 9/10 |
| 5 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 4513 | RESOLVED — `js-yaml@4.1.1`: dev `eslint@9.39.4` → `@eslint/eslintrc` → js-yaml. | 9/10 |
| 6 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 5044, 5138, 5455 | RESOLVED — `nanoid@3.3.12` and PostCSS: production project → `next@16.2.6` → nested `postcss@8.4.31` → nanoid; dev project → `@tailwindcss/postcss@4.3.0` → `postcss@8.5.15` → nanoid. | 9/10 |
| 7 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 5808 | RESOLVED — `sharp@0.34.5`: production project → `next@16.2.6` → optional sharp dependency. | 9/10 |
| 8 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 5965 | RESOLVED — `source-map-js@1.2.1`: production project → Next.js → nested PostCSS → source-map-js; dev project → Tailwind PostCSS → `@tailwindcss/node`/PostCSS → source-map-js. | 9/10 |
| 9 | 🟠 HIGH | [`package-lock.json`](./package-lock.json) (baseline line) | 6676 | RESOLVED — `zod@4.4.3`: dev `eslint-config-next` → `eslint-plugin-react-hooks` → zod. | 9/10 |
| 10 | 🟡 MEDIUM | [`package-lock.json`](./package-lock.json) (baseline line) | 1600, 1639, 1721, 1760, 1840, 6412 | RESOLVED — TypeScript-ESLint packages (`@typescript-eslint` plugin, parser, type-utils, typescript-estree, utils, and `typescript-eslint@8.60.0`): dev `eslint-config-next@16.2.6` → typescript-eslint. | 9/10 |
| 11 | 🟡 MEDIUM | [`package-lock.json`](./package-lock.json) (baseline line) | 2501 | RESOLVED — `baseline-browser-mapping@2.10.32`: production project → Next.js → baseline-browser-mapping; dev project → `eslint-config-next` → Browserslist → baseline-browser-mapping. | 9/10 |
| 12 | 🟡 MEDIUM | [`package-lock.json`](./package-lock.json) (baseline line) | 4999 | RESOLVED — `minimatch@10.2.5`: dev `eslint-config-next` → `typescript-eslint` → parser → typescript-estree → minimatch. | 9/10 |

### Itemized pre-update package instances and dependency paths

| Severity | Vulnerable package/version | Scope and dependency path |
|---|---|---|
| Critical | `next@16.2.6` | Production: portfolio → `next`. |
| Critical | `cross-spawn@7.0.6` | Development: portfolio → `eslint@9.39.4` → `cross-spawn`. |
| High | `brace-expansion@5.0.6` | Development: portfolio → `eslint-config-next@16.2.6` → `typescript-eslint@8.60.0` → parser → typescript-estree → `minimatch@10.2.5` → `brace-expansion`. |
| High | `brace-expansion@1.1.15` | Development: portfolio → `eslint@9.39.4` → `@eslint/config-array` → `minimatch@3.1.5` → `brace-expansion`. |
| High | `browserslist@4.28.2` | Development: portfolio → `eslint-config-next` → `eslint-plugin-react-hooks` → Babel compilation-target packages → `browserslist`. |
| High | `js-yaml@4.1.1` | Development: portfolio → `eslint@9.39.4` → `@eslint/eslintrc` → `js-yaml`. |
| High | `nanoid@3.3.12` | Production: portfolio → `next@16.2.6` → nested `postcss@8.4.31` → `nanoid`. |
| High | `nanoid@3.3.12` | Development: portfolio → `@tailwindcss/postcss@4.3.0` → `postcss@8.5.15` → `nanoid`. |
| High | `postcss@8.4.31` | Production: portfolio → `next@16.2.6` → nested PostCSS. |
| High | `postcss@8.5.15` | Development: portfolio → `@tailwindcss/postcss@4.3.0` → PostCSS. |
| High | `sharp@0.34.5` | Production: portfolio → `next@16.2.6` → optional `sharp` dependency. |
| High | `source-map-js@1.2.1` | Production: portfolio → Next.js → nested PostCSS → `source-map-js`. |
| High | `source-map-js@1.2.1` | Development: portfolio → Tailwind PostCSS → `@tailwindcss/node`/PostCSS → `source-map-js`. |
| High | `zod@4.4.3` | Development: portfolio → `eslint-config-next` → `eslint-plugin-react-hooks` → `zod`. |
| Moderate | `@typescript-eslint/eslint-plugin@8.60.0` | Development: portfolio → `eslint-config-next@16.2.6` → `typescript-eslint@8.60.0` → plugin. |
| Moderate | `@typescript-eslint/parser@8.60.0` | Development: portfolio → `eslint-config-next` → `typescript-eslint` → parser. |
| Moderate | `@typescript-eslint/type-utils@8.60.0` | Development: portfolio → `eslint-config-next` → `typescript-eslint` → plugin → type-utils. |
| Moderate | `@typescript-eslint/typescript-estree@8.60.0` | Development: portfolio → `eslint-config-next` → `typescript-eslint` → parser → typescript-estree. |
| Moderate | `@typescript-eslint/utils@8.60.0` | Development: portfolio → `eslint-config-next` → `typescript-eslint` → plugin → utils. |
| Moderate | `typescript-eslint@8.60.0` | Development: portfolio → `eslint-config-next@16.2.6` → `typescript-eslint`. |
| Moderate | `baseline-browser-mapping@2.10.32` | Production: portfolio → Next.js → `baseline-browser-mapping`. |
| Moderate | `baseline-browser-mapping@2.10.32` | Development: portfolio → `eslint-config-next` → Browserslist → `baseline-browser-mapping`. |
| Moderate | `minimatch@10.2.5` | Development: portfolio → `eslint-config-next` → `typescript-eslint` → parser → typescript-estree → minimatch. |

### Dependency updates applied

| Direct package | Previous | Updated |
|---|---:|---:|
| `next` | 16.2.6 | 16.5.1 |
| `eslint-config-next` | 16.2.6 | 16.5.1 |
| `@tailwindcss/postcss` | 4.3.0 | 4.3.5 |
| `tailwindcss` | 4.3.0 | 4.3.5 |

The original audit reported fixes available for all entries. Suggested compatible targets included `next`/`eslint-config-next@16.5.1`, `cross-spawn@7.1.1`, TypeScript-ESLint `8.75.0`, `minimatch@11.0.8`, `brace-expansion@1.1.21` and `5.0.12`, `browserslist@4.28.7`, `baseline-browser-mapping@2.11.0` or later, `js-yaml@4.3.2`, `nanoid@3.3.18`, PostCSS `8.5.23` or later, `sharp@0.35.6`, `source-map-js@1.2.2` or later, and `zod@4.6.6`. These were compatible candidates, not fixed versions applied verbatim.

The lockfile was refreshed with targeted `npm update` commands for the selected transitive dependency paths. A subsequent clean `npm ci` succeeded; `npm audit` then reported **0 vulnerabilities**. Resolved versions include `cross-spawn@7.1.2`, TypeScript-ESLint `8.75.0`, Browserslist `4.29.6`, `baseline-browser-mapping@2.11.43`, `js-yaml@4.3.3`, `nanoid@3.3.20`, PostCSS `8.5.23` under Next and `8.5.34` under Tailwind, `sharp@0.35.6`, `source-map-js@1.3.0`, `zod@4.6.7`, `minimatch@11.0.12` (and `3.1.5` where required), and brace-expansion `1.1.22`/`5.1.4`.

No `npm audit fix` or `npm audit fix --force` was run. No application source or UI files were changed.

## Privacy review

- [`src/lib/site.ts`](./src/lib/site.ts) contains public-facing contact and profile information. Review and approve it before publishing.
- [`public/profile-photo.jpg`](./public/profile-photo.jpg) is an identifying profile image. No EXIF fields were detected; the image itself remains identifying content.
- [`public/resume.pdf`](./public/resume.pdf) is publicly served by the site. Automated parsing found a one-page file with no standard metadata fields or common sensitive-data patterns, but the parser reported a malformed cross-reference pointer and extracted little text. Manually open and approve the PDF before publication; automated parsing is not a complete content review.
- The contact form in [`src/components/sections/Contact.tsx`](./src/components/sections/Contact.tsx) submits the visitor’s name, email, optional subject, and message directly to the configured Formspree endpoint over HTTPS. That endpoint is present in client-side configuration, so it is public configuration rather than a secret. Endpoint ownership, provider retention settings, spam protections, and live delivery were not verified. A privacy/retention notice was not apparent in the form.
- No `.env` files or conventional credential patterns were found in the inspected source/config files. This was a static scan and cannot guarantee that no unusual or encoded secret exists.
- Personal values and the endpoint identifier are intentionally omitted from this report.

## Next.js workspace-root warning

Next.js continues to report the parent `C:\Users\megha\OneDrive\Desktop\package-lock.json` (named `Desktop`) even though it is outside the Git repository; the updated Next version says it is ignoring that parent lockfile. The parent has no matching `package.json`. The build succeeds, but the warning persists.

**Safe correction:** set `turbopack.root` to the portfolio directory in this project’s [`next.config.ts`](./next.config.ts), for example `root: process.cwd()` when running the scripts from the portfolio directory. This avoids changing or deleting the unrelated Desktop-level lockfile. No configuration change was applied during this review.

## Publishing readiness

The UI, clean install, lint, build, and current dependency audit are passing in the tested local environment. Dependency advisories from the original lockfile are resolved. Before public deployment, obtain owner approval for the public contact/profile information, profile image, and resume; consider adding a privacy/retention notice for the form. The live contact submission, Formspree ownership/settings, and remote external-link availability remain unverified. The workspace-root warning is non-blocking and has a project-local correction described above.
