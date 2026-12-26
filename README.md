# AuthLint Docs

The public website and documentation for [AuthLint](https://github.com/authlint/authlint), the open-source identity security CLI.

## Local development

```sh
npm install
npm run dev
```

Before opening a change, run the same checks used by the production build:

```sh
npm run typecheck
npm run build
```

The site is a static Next.js export (`output: "export"`) with no application
server, database, or paid content service. Pushing `main` is the deployment
boundary for the connected `authlint.dev` site.

## Content map

- `app/page.tsx` — product landing page and current release claims
- `app/docs/` — installation, configuration, and CI guidance
- `app/rules/` — crawlable rule catalog sourced from the CLI contract
- `app/blog/` — answer-first identity security guides and RSS feed
- `app/roadmap/` — current release sequencing and stability gates
- `public/llms.txt` — concise machine-readable product context
- `app/sitemap.ts` and `app/robots.ts` — search discovery metadata

## Content standards

Keep product claims aligned with the main repository’s current release. Prefer
answer-first pages with concrete commands, stable links, and explicit scope.
Never put production tokens, private keys, or customer data in examples. When a
feature changes a user-visible contract, update the relevant docs, rule catalog,
release references, and tests together.
