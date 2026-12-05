# Testing, security and quality

## Automated checks

The site exposes the required markers (`data-testid="lang-kk|ru|en"`, `data-testid="menu"`,
`data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`,
`<html lang>` switching, `<meta charset="utf-8">`, viewport meta, meaningful `<title>`,
`alt` on every image, no horizontal scroll at 375px) so the course's automated browser check
can run against it. No custom automated test suite is added beyond that, since this is a static
site with no backend logic to unit-test.

## Manual user testing

Full traceability table: `docs/tests.csv` (15 tests, every acceptance criterion in
`docs/requirements.csv` covered at least once). **Status: tests are drafted with expected
results; `actual`/`result`/`date`/`evidence` columns are filled in only after the tests are
actually run**, against the local build first, then again against the deployed InfinityFree
site (T-15). At least one test pass is done together with another person (a classmate or
friend) clicking through the site without the student guiding every step, to catch anything
the student is too close to the project to notice.

## Defects and corrections

Recorded as they are found, each with the fixing commit referenced, in `docs/tests.csv`
(`fix` column) and cross-referenced in `docs/05_ai_review.md` where an AI suggestion was
involved in the fix.

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS**: the only hosting platform used is InfinityFree's HTTPS subdomain; no http://
  asset or link is used anywhere on the site.
- **Input validation**: the site has no server-processed form (contact is a `mailto:` link,
  not a submitted form), so there is no server-side input to validate. The browser's own
  `mailto:` handling is relied on as-is.
- **Secrets**: none exist in this project (no API keys, no database, no login). The repository
  is checked before every push to confirm no credentials are present.
- **Authentication**: intentionally not implemented (see `docs/01_requirements.md` exclusions)
  . The course explicitly warns that a cosmetic login without real access control receives no
  credit, and this project has no private content that would justify the added attack surface.
- **Graceful failure**: a missing/broken image still renders its `alt` text and does not break
  the surrounding layout or throw a blocking script error (see test T-13).
- **Backup**: the GitHub repository (tag `v1.0`) is the canonical backup of the exact deployed
  `src/` files; InfinityFree is treated as disposable hosting, not the source of truth.
