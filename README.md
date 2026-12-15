# hadisi.dev

Aiden Hadisi’s portfolio, résumé and blog about software engineering and AI/ML. Astro generates the site as static HTML. Content lives in Git as Markdown, with MDX for posts that embed components.

See [AGENTS.md](AGENTS.md) for the approved stack, content structure and Slate, Citron and Violet palette.

## Local development

Use Node 24 LTS and pnpm 12. Run these commands from the repository root.

```sh
pnpm install
pnpm dev
```

Add posts under `src/content/blog/`, projects under `src/content/projects/` and résumé updates in `src/pages/resume.md`.

Run `pnpm verify` to check formatting, lint, type-check and build. Run `pnpm preview` to inspect the resulting `dist/` site in both light and dark modes.

## Deployment

Every push to `main` triggers Cloudflare Workers Builds for `hadisi-dev`. Cloudflare runs `pnpm run build` and then `npx wrangler deploy` to publish `dist/` at [hadisi.dev](https://hadisi.dev).
