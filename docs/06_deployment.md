# Deployment and launch

## Hosting platforms (all must use HTTPS)

- InfinityFree (free subdomain), HTTPS enabled via InfinityFree's free SSL for subdomains.
- GitHub (source repository, HTTPS).

## Public URL

`https://24B031093.freedev.app` _(replace with the exact subdomain actually created. The
student picks the name when registering with InfinityFree; keep it close to the Student ID
for easy grading)_

## Release tag

`v1.0`, created with `git tag v1.0 && git push origin v1.0` once `src/` is final.

## Launch date

_fill in the real date/time the site was uploaded and verified live_

## Screenshots

Saved under `docs/evidence/` (desktop and mobile, each language) once the site is deployed.

## Checks on hosted site

Re-run `docs/tests.csv` test T-15 against the live URL: all three languages, all sections,
all links, both desktop and mobile widths, no mixed-content warnings.

## Hosting limitations

InfinityFree free tier: shared resources, occasional connection-limit throttling under heavy
load, no custom cron/background processes. All of this is acceptable for a static personal site with
light traffic. Record any limitation actually observed after deployment here, and mirror it in
`submission.json`'s `known_limitations` and `submission/04_Demo.txt`.
