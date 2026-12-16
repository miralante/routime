# CI/CD and deployment — Routime

This is the project-specific CI/CD and Cloudflare deployment runbook. For the suite-wide test matrix, see the [Miralante CI/CD guide](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

## CI validation

Run the checks required by `.github/workflows/validate.yml` from this repository before merging. Project-specific checks and the suite-wide Playwright, crawler, service-worker, and release checks are listed in the linked CI/CD guide.

## Cloudflare deployment profile — Routime

> **Deploy:** automatic on every push to `main` through the Cloudflare Git connector; Workers Builds deploys the repo and GitHub Actions only validates. The Cloudflare dashboard is the source of truth for project settings. This is a Worker with static assets, not classic Pages. Canonical: <https://routime.apptonomia.uk>; fallback: <https://routime.miralante.workers.dev>.

## Configuration

| Setting | Value |
|---|---|
| Worker | `routime` |
| Production branch | `main` |
| Framework preset | None |
| Build command | (empty) |
| Output / root | `.` / repository root |
| GitHub workflow | [`.github/workflows/validate.yml`](.github/workflows/validate.yml) — `node scripts/checks/check.js`, i18n smoke, and secrets scan on pushes and pull requests |

`wrangler.toml` is the deploy configuration: it pins the Worker name, serves `[assets] directory = "."` without a `main` script, and sets `not_found_handling = "404-page"`. Keep it; do not convert this project to classic Pages (`pages_build_output_dir` or `wrangler pages deploy`). Workers Builds reads it directly. `wrangler.toml` was re-added on 2026-08-21 to enable the 404 fallback; keep it.

`_headers` applies security and cache headers at deploy time; no dashboard rules are needed. The app needs no runtime environment variables. The root `package.json` contains development and CI test tooling only. `.github/workflows/deploy.yml` is the optional self-hosted deployment variant: it waits for `Validate` to succeed and then deploys the Worker with the official Wrangler Action when `CLOUDFLARE_API_TOKEN` is set (it also accepts `CLOUDFLARE_ACCOUNT_ID`); without the secret the job is skipped and the workflow ends in green. The documented production app remains on Workers static assets through the Git connector. Do not enable the deploy secrets unless that variant is the one in use. No `_redirects` or `functions/`.

## Routing and Workers.dev

Cloudflare serves static Worker assets through an active `workers.dev` subdomain or custom domain. A deployment can succeed yet serve nothing without an active route. If a Worker shows **No active routes**, enable its Workers.dev subdomain under **Workers & Pages → `routime` → Settings → Triggers**. If only a route table is available, add `*/*` on the account's `workers.dev` zone for Worker `routime`. Routes are dashboard settings, not `wrangler.toml`; enabling one needs no rebuild. If a deployment is not active afterward, retry or promote the latest successful deployment.

The root and each `tools/<slug>/`, `about/`, `config/`, and `legal/` directory have `index.html`. Do not add a catch-all rewrite: `/index.html` would match and loop. The root meta refresh to `index.html` is client-side only.

## Cache and service worker

`sw.js` uses network-first with cache fallback: online clients receive the server copy; cache is used offline. It declares a `VERSION` and a `FILES` (or `ARCHIVOS`) precache list. Bump `VERSION` in the same commit whenever a listed file changes; `scripts/checks/check-version-bump.js` enforces this in CI. Bump liberally so installed clients receive fixes. See `CLAUDE.md` §B.1. `_headers` applies `no-cache, must-revalidate` to every file.

## Deploy, rollback, and domains

Push to `main` to deploy automatically. Workers Builds handles production deploys, so no local `wrangler login` or GitHub deploy secret is needed. For a manual deployment or preview, run `npx wrangler deploy` (Wrangler reads `wrangler.toml`). To rebuild in the dashboard, open **Workers & Pages → routime → Create deployment**. Roll back in **Deployments** by retrying or rolling back to a prior successful version.

To add a custom domain, use **Workers & Pages → `routime` → Custom domains → Set up a custom domain**. Cloudflare configures DNS for a zone in the account; otherwise follow the wizard's DNS instructions. Current setup: `routime.apptonomia.uk` is canonical; its CNAME was set through Workers Custom Domains. The historical `routime.pages.dev` no longer resolves (Firebase Hosting was decommissioned).

There are no API tokens or secrets to rotate. The GitHub integration uses OAuth; revoke access at [github.com/settings/applications](https://github.com/settings/applications).

## Project-specific notes

The old `firebase.json` headers were replaced by `_headers`. No environment variables; fonts, icons, and activity data are bundled.

## References

- [`wrangler.toml`](wrangler.toml) — Worker and asset configuration.
- [`_headers`](_headers) — security and cache policy.
- [`.github/workflows/validate.yml`](.github/workflows/validate.yml) — validation; it does not deploy unless stated above.
- [`CLAUDE.md`](CLAUDE.md) — agent workflow and, where applicable, the canonical service-worker cache contract (§B.1).
- [Miralante's shared Cloudflare runbook](https://github.com/miralante/apptonomia/blob/main/CI-CD.md) — common setup and recovery steps.

## Housekeeping notes

The `content/`
folder holds authoring artefacts that are never shipped to the app.
