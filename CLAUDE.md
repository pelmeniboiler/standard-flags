## Workflow

- `npm ci`, `pip install fonttools brotli`, then `CHROMIUM_PATH=/opt/pw-browsers/chromium npm run build` (or leave
  CHROMIUM_PATH out where Playwright's own Chromium is installed): `npm run flags` (flag-icons and hata come pinned in
  node_modules), then `npm run fonts`. `FLAGS_ONLY=us-ga,fr FLAGS_OUT=/tmp/x npm run flags` tries a change on a few.
- The build is reproducible: the same sources and the same Chromium make the same bytes.
- `npm run build` also draws the README's pictures (build/docs.mjs → docs/), committed by CI with dist/.
- dist/ is what the site and everyone else use. CI rebuilds it on `main` and commits it; when it changed, it also tags
  and releases a new version (a patch bump, or the version in package.json if that is higher). jsDelivr serves each
  tag: cdn.jsdelivr.net/gh/pelmeniboiler/standard-flags@vX.Y.Z/dist/…. A pull request gets dist/ as a workflow
  artifact instead, and need not commit it.
- pelmeniboiler.github.io takes this repo's latest release whenever it builds (dist/ at the tag, through jsDelivr),
  and rebuilds daily: a release here is on the site within a day. main is prod: don't merge what isn't ready. The
  repo must stay public for jsDelivr to serve it.
