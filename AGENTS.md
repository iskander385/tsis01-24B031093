# Agent instructions

## Scope

This repository holds a static, three-language (kk/ru/en) personal website for a KBTU
student (Sabalakov Iskander, 24B031093), built for course TSIS #01. No backend, no
authentication, no database. Content lives in `src/` as plain HTML/CSS/JS, with
translation strings kept separate from markup (see `docs/03_design.md` for the
language-switching mechanism).

## Commands

- Preview: `python3 -m http.server --directory src 8080` then open `http://localhost:8080`.
- No build/bundle step; files in `src/` are uploaded as-is to InfinityFree's `htdocs/`.
- No package manager/dependencies required for the site itself.

## Conventions

- Keep content (translation strings) separate from markup/styling.
- Every page/section keeps the required automated-check markers:
  - `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` on the
    language buttons (`data-testid="menu"` on the mobile menu button that contains them,
    if applicable).
  - Switching language updates `<html lang>` to `kk`, `ru` or `en`.
  - `data-section` on each content block: `intro`, `education`, `subjects`, `activities`,
    `projects`, `plans`, `contact`, `privacy`.
  - `<meta charset="utf-8">`, a viewport meta tag, and a meaningful `<title>` on every page.
  - Every `<img>` has non-empty `alt` text.
  - No horizontal scrolling at 375px width.
- UTF-8 everywhere. No secrets, tokens, passwords or private personal data (phone, home
  address, grades, documents) anywhere in the repo, including commit history.
- Commit regularly with meaningful messages. Do not squash the whole project into one commit.

## Acceptance criteria

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
- All automated-check markers above are present and correct in the deployed site.
- Every acceptance criterion in `docs/requirements.csv` is covered by at least one real,
  executed test in `docs/tests.csv`.
