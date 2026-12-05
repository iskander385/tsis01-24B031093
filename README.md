# TSIS #01 personal website

## Student

- Name: Sabalakov Iskander
- Student ID: 24B031093
- Group: Tue, 13 - 16 (must match exactly one of the three accepted values on the submission
  form: "Tue, 13 - 16", "Tue, 16 - 19", "Thu, 14 - 17")
- GitHub: https://github.com/iskander385

## Links

- Live site: https://24B031093.freedev.app _(fill in once the InfinityFree subdomain is created)_
- Repository: https://github.com/iskander385/tsis01-24B031093
- Vibe-coding project: Bolt.new. _(Fill in the project URL once created.)_

## Scope

A single-page, three-language (Kazakh / Russian / English) personal website presenting:
Home/intro, Education (KBTU, Computer Systems and Software, 3rd year; previous high school),
Completed subjects, Hobbies/achievements/extracurriculars, Projects, Future plans, Contact,
and a short privacy statement. No authentication or private/restricted area. See
`docs/01_requirements.md` for the full scope and `docs/02_content_privacy.md` for what is
intentionally left out (grades, documents, phone number, home address).

## How to run

The site is static HTML/CSS/JS (`src/`), designed to run with no build step so it can be
uploaded as-is to InfinityFree's `htdocs/`.

- Local preview: open `src/index.html` directly in a browser, or serve the folder with
  `npx serve src` / `python3 -m http.server --directory src 8080`.
- Deployment: see `docs/06_deployment.md` for the InfinityFree upload steps.

## Repository map

```
tsis01-24B031093/
  README.md              this file
  AGENTS.md              instructions for any AI assistant working in this repo
  LICENSES.md            source/owner/license of every reused asset
  submission.json        machine-readable submission summary
  src/                   website files, as uploaded to htdocs
  docs/                  requirements, privacy, design, testing, AI review,
                         deployment, reflection, checkpoints, diagrams, evidence
  ai/                    exchange-01.md .. exchange-06.md, AI exchange logs
  submission/            01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf,
                         04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
