# Portfolio guide

This is the source for `https://rohanahire.com`.

- The site is a Next.js static export; `npm run build` writes deployable files to `out/`.
- Run `npm run lint`, `npm run build`, and `npm audit --omit=dev` before deployment.
- Deploy with `/home/rohan/infrastructure/deploy-portfolio.sh`; it preserves the prior site under `/home/rohan/backups/sites/`.
- Caddy serves `/var/www/rohanahire.com`; do not add a Node production service unless static export is intentionally removed.
- Site copy, links, and project metadata live in `src/lib/content.ts`.
- Do not commit secrets, generated `out/`, `.next/`, or `node_modules/`.


<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
