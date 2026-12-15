# hadisi.dev

Use **Aiden Hadisi** as the site title. The site features his portfolio, résumé and writing on software engineering and AI/ML. Keep the site professional, quiet and easy to read. Aiden should be able to publish by adding a Markdown file and pushing to Git.

## Stack

- Start with minimal Astro 7.5, static output and strict TypeScript 6 via `astro/tsconfigs/strict`. The selected checker and lint tools support TypeScript 6. Recheck both before upgrading to 7.
- Use Node 24 LTS in `.nvmrc` and pin pnpm 12 to an exact version in `packageManager`. Commit `pnpm-lock.yaml`. Keep one package at the repository root.
- Configure Astro in `astro.config.mjs`. Use `@astrojs/mdx` 8, `@astrojs/sitemap` 3, `@astrojs/rss` 4 and Sharp for image processing. RSS is a route, not a config integration.
- Add Tailwind CSS 4 through `@tailwindcss/vite`. Keep theme definitions in CSS.
- Render HTML at build time. Use native HTML controls first, then small browser scripts for behavior that needs them. No React, hydration framework, animation library or decorative motion. State changes are immediate.
- Prefer platform features and existing dependencies. No CMS, database, server adapter or search index. Revisit Pagefind only if the archive warrants search.

## Visual system — B · Slate, Citron and Violet

Use these exact values. Define the roles once in `src/styles/global.css` as CSS custom properties on `:root`. Override them in `@media (prefers-color-scheme: dark)`. Expose the roles to Tailwind with `@theme inline`, for example `--color-primary: var(--primary)`. Use semantic tokens throughout components and prose.

| Token          | Light     | Dark      | Use                                       |
| -------------- | --------- | --------- | ----------------------------------------- |
| `--background` | `#F8F9FC` | `#192337` | Page canvas                               |
| `--surface`    | `#EDEEF6` | `#25304A` | Code blocks and inset content             |
| `--text`       | `#1A2336` | `#F5F6FF` | Body and headings                         |
| `--muted`      | `#505970` | `#B9C3D8` | Dates, captions and supporting copy       |
| `--divider`    | `#D5D9E6` | `#414D68` | Decorative separators                     |
| `--secondary`  | `#663CB0` | `#C6ABFF` | Links, current navigation and focus rings |
| `--primary`    | `#C6F653` | `#C6F653` | Main action and small brand accents       |
| `--on-primary` | `#192237` | `#192337` | Label and border on citron buttons        |

- Let slate dominate the page. Reserve citron for emphasis. Always pair a citron fill with its dark label. Use violet for links and underline links in prose.
- Keep text at WCAG AA contrast. Give controls a visible keyboard focus indicator and distinguish active states with more than color. Use semantic headings, landmarks and descriptive alt text.
- Use mobile-first layouts, fluid type and a prose measure around 65ch. Define shared type and spacing in the theme. Use Astro font handling for self-hosted fonts and local Lucide SVGs for icons.
- Keep typography, navigation and layouts shared across both modes. Avoid animated entrances, transitions, parallax and smooth scrolling.

## Where changes belong

Create files as needed. Keep generated `.astro/` and `dist/` out of source control.

| Responsibility            | Location and convention                                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Home                      | `src/pages/index.astro` selects work and writing from the collections                                                              |
| Résumé                    | `src/pages/resume.md` with the shared layout and print CSS for PDF export                                                          |
| Posts                     | `src/content/blog/<slug>.md` or `<slug>/index.mdx` with adjacent assets                                                            |
| Projects                  | `src/content/projects/<slug>.md` or the same folder convention                                                                     |
| Content schemas           | `src/content.config.ts` defines `blog` and `projects`                                                                              |
| Listing and detail routes | `src/pages/blog/` and `src/pages/projects/` each own `index.astro` and `[...slug].astro`                                           |
| Shared shells             | `src/layouts/Layout.astro` owns the document, metadata, header and footer. `PostLayout.astro` adds article structure               |
| Reusable UI               | `src/components/` with one PascalCase component per file                                                                           |
| Styles                    | `src/styles/global.css` for theme and base styles, `prose.css` for rendered Markdown under `.prose`                                |
| Images                    | Shared images in `src/assets/`. Use responsive `Image` or `Picture` from `astro:assets`. Keep only pass-through files in `public/` |
| Feed                      | `src/pages/rss.xml.ts` generates RSS from the blog collection                                                                      |

## Publishing and data

- Write plain Markdown by default. Use MDX for embedded components. Both extensions work in either file layout. Use kebab-case slugs, stable after publishing, without date prefixes.
- Load local files with `glob` from `astro/loaders` and `**/*.{md,mdx}`. Use `defineCollection` from `astro:content` and `z` from `astro/zod`. Require string `title` and `description` for both collections. Posts also require `pubDate` as a date via `z.coerce.date()`.
- Example post frontmatter

  ```yaml
  ---
  title: When a static site is enough
  description: How I chose a publishing workflow for this site.
  pubDate: 2026-12-14
  ---
  ```

- Query collections directly with `getCollection()` or `getEntry()`. Sort posts newest first for listings and RSS. Generate detail URLs from `entry.id` in `getStaticPaths()` and call `render(entry)`. Use Astro’s built-in Shiki highlighting.
- Fail the build on invalid metadata or broken required references. Unknown URLs should return 404. Avoid fallback content, wrappers around collection APIs and duplicated content types.
- Set Astro’s `site` to `https://hadisi.dev`. Derive canonical URLs, Open Graph metadata, RSS and sitemap URLs from it. Keep configuration in source unless it varies by environment. Never expose secrets to browser code.
- Build portable `dist/` output. Cloudflare Workers Static Assets is the preferred deployment target. Confirm hosting before configuring deployment.

## Code style

- Use PascalCase for components, layouts and types, camelCase for functions and variables, kebab-case for ordinary files and slugs. Follow Astro’s reserved filenames and route syntax.
- Use relative imports within a directory and `@/` mapped to `src/` across directories. Define component inputs as `Props` in frontmatter. Use slots for nested markup.
- Infer local types, reuse `CollectionEntry<'blog'>` and its project equivalent, and type public contracts. Prefer short named functions with up to three arguments. Group related options in an object when that makes the call clearer.
- Inline simple expressions. Extract a cohesive component or substantial repeated logic when it has a clear responsibility. Skip pass-through helpers and single-use aliases.
- Use one or two lines of documentation for public APIs when helpful. Comment only non-obvious decisions. Let Prettier handle formatting.

## Verification

Use Prettier 3 with `prettier-plugin-astro` and an explicit parser override for `.astro`. Use ESLint 10 flat configuration with `@eslint/js`, `typescript-eslint` and `eslint-plugin-astro` recommended rules. Use `@astrojs/check` for Astro diagnostics. Prefer the official Astro editor extension and format on save.

| Command             | Contract                                                                   |
| ------------------- | -------------------------------------------------------------------------- |
| `pnpm format`       | Format source and content with Prettier                                    |
| `pnpm format:check` | Check formatting without writing                                           |
| `pnpm lint`         | Run ESLint                                                                 |
| `pnpm check`        | Run `astro check`                                                          |
| `pnpm build`        | Run `astro build`                                                          |
| `pnpm verify`       | Run format check, lint, type check and build in order, stopping on failure |

Preview the built site with `pnpm preview`. Check changed routes, keyboard navigation, both color schemes and narrow and wide screens. Check print output for résumé changes. Use Playwright when a user flow needs automated browser coverage and Vitest for substantive custom logic. Test observable behavior. Defer test dependencies until needed. If CI is requested, reuse `pnpm verify` in GitHub Actions. Skip Git hooks.
