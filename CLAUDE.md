# Working preferences for this repo

- Git commits and pushes to `master` for this project do **not** need a chat
  confirmation each time — proceed directly rather than asking first. This does not extend to destructive
  operations (force-push, `git reset --hard`, deleting the Fly app/machines,
  dropping data) — those still get flagged before acting.
- Hosting: the site is static, on GitHub Pages, deployed from `master` (root).
  Pushing to `master` updates it; there is no build step. Public pages read
  `public/catalog.json`, not `/api/catalog`.
- Fly.io app `case-study-catalog` (case-study-catalog.fly.dev) is now only a
  redirect to the Pages site. Its code is `fly-redirect/`. Deploy it by running
  the manual **Deploy Fly redirect** workflow
  (`.github/workflows/fly-redirect.yml`), which uses the `FLY_API_TOKEN` repo
  secret (a scoped deploy token). Do **not** run `flyctl deploy` from the repo
  root: that would redeploy the old full server. If the secret needs rotating:
  `flyctl tokens create deploy --app case-study-catalog` locally, then update the
  GitHub Actions secret of the same name.
