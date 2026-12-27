# Case Study Catalog

Live at [jjgerard.github.io/ai-teaching-use-cases](https://jjgerard.github.io/ai-teaching-use-cases/).
A public catalog of real examples of generative AI in higher education, in three collections
(teaching, research, and reducing AI misuse), plus a set of analyses built on the catalogs.
Every entry must describe something actually built, run or trialled, with a source link.

> **Current status: static site on GitHub Pages.** The public site no longer takes
> submissions. Pages read the pre-exported `public/catalog.json`, and the add/edit links point
> to the contact details on the About page. The old Fly.io server (submission form, admin
> dashboard, `/api/*`) is kept in this repo, unused, and described below. The old
> `case-study-catalog.fly.dev` address is now a redirect-only app (see
> [Hosting and redirect](#hosting-and-redirect)).

The code is also usable as a starter template: fork it, replace the seed data and branding
with your own topic, and deploy.

## Hosting and redirect

- **Site:** GitHub Pages, deployed from the `master` branch (root). The root `index.html`
  redirects into `public/`. `.github/workflows/pages.yml` is an optional manual workflow for
  the "GitHub Actions" Pages source.
- **Updating the catalog data:** `public/catalog.json` is a snapshot exported from
  `data/community.json`; regenerate and commit it when entries change.
- **Old Fly address:** `fly-redirect/` is a tiny Node server that 301-redirects every request
  to the Pages site. It runs on the Fly app `case-study-catalog`, stops itself when idle, and
  has no volume. Deploy it by running the **Deploy Fly redirect** workflow (Actions tab), which
  uses the `FLY_API_TOKEN` repo secret. Don't run a plain `flyctl deploy` from the repo root:
  that would redeploy the full old server.

## Previewing locally

The site is plain static files, so any static server works:

```bash
python3 -m http.server -d public 8000   # then open http://localhost:8000/catalog.html
```

## Archived server code

`src/`, `Dockerfile`, `fly.toml`, `render.yaml`, `public/submit.html` and `public/admin.html`
are the old Express + SQLite server: a public submission form, a password-gated review
dashboard, email notifications, and git-backed persistence of `data/community.json`. They are
no longer deployed and the public site doesn't link to them. They stay in the repo for
reference and in case submissions are ever brought back. To revive them, the full setup docs (environment
variables, Fly.io setup, persistence trade-offs) are in the earlier version of this file:
`git show b85e7c4:README.md`. Note that deploying that server to
the `case-study-catalog` Fly app would replace the redirect.

## Project layout

```
index.html   — redirects into public/ (GitHub Pages serves from the repo root)
fly-redirect/ — redirect-only Fly app for the old fly.dev address
src/          — archived Express/SQLite server (not deployed; see above)
public/
  catalog.html         — public browse/search page for the teaching catalog (fetches catalog.json)
  ai-for-research.html — companion browse/search page for the research catalog
  reducing-ai-use.html — companion browse/search page for the "reducing AI (mis)use" catalog
  catalog.json         — exported snapshot of the approved entries; the pages read this
  theme.css            — site theme, loaded last on every page
  submit.html, admin.html — archived server pages (not linked or deployed)
  about.html           — about page
  trends.html          — aggregate trends/associations over the teaching catalog
  research-trends.html — aggregate trends/associations over the research catalog
  analyses.html        — landing page linking the four analysis pages
  ai-guidance-analysis.html — analysis of university AI guidance, built from data/policy/
  teachers-spotting-ai.html — research dashboard on human detection of AI writing
  ai-perceptions.html  — findings explorer for the separate AI-perceptions research papers
  shared.css           — shared design system, linked by catalog/submit/admin/about/
                          ai-for-research/reducing-ai-use; the trends and ai-perceptions
                          pages inline their own copy plus page-specific chart extensions
  favicon.svg
policy/   — method, codebook, coding briefs and scripts (`npm run policy:validate`,
             `npm run policy:test`) for the AI guidance analysis; see `policy/README.md`
docs/     — research briefing behind the AI detection page
data/
  seed.json      — your curated entries, imported once on first boot
  community.json — approved community submissions (source for public/catalog.json)
  policy/        — institutions, documents, and evidence-backed codes for the guidance analysis
```

## About this project

This catalog and its content were built by [Juliana Gerard](https://julianagerard.com),
a lecturer in Linguistics at [Ulster University](https://ulster.ac.uk).
The application code was written with [Claude Code](https://claude.com/claude-code)
(Anthropic), which was also used to source candidate case studies, screen them
against the inclusion criteria, write entries, and draft the analyses; the human work is setting
those criteria, directing the research, and reviewing what actually qualifies.

## License

This repository is dual-licensed:

- **Code** (`src/`, `public/`) — [MIT](LICENSE). Use, fork, and modify freely.
- **Catalog data** (`data/seed.json`, `data/community.json`) — the summaries,
  quotes-in-context, and metadata written for this project are
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Reuse them
  anywhere, including commercially, as long as you credit this project and
  link back to the source repository. This license covers only what was
  written here — it does not extend to the case studies themselves, which
  remain the copyright of their original authors and institutions; each entry
  just links out to the source.
