# Project memory

## Product intent & audience

- Single-page static personal portfolio for Sabalakov Iskander (3rd-year KBTU student, Computer Systems and Software).
- Deployed as plain files to shared hosting (InfinityFree); runs by opening index.html directly — no build step, backend, or framework.
- Audience: people viewing the portfolio (e.g., admissions/recruiters); site is trilingual (Kazakh, Russian, English).

## Brand personality & voice

- Clean, modern, minimal, factual — no embellishment; uses only provided real content.
- Privacy-conscious tone; ends with a short privacy statement.

## Visual design & UX direction

- System fonts, plain CSS, no stock images/icons/CDNs; subtle card hover effects.
- Sticky top nav; hamburger menu (`data-testid="menu"`) below 600px revealing links + language buttons.
- Fully responsive; no horizontal scroll at 375px. Semantic HTML5 structure.
- Trilingual i18n: flat string objects in lang-en/ru/kk.js, applied via `data-i18n` attributes; `<html lang>` updated; choice persisted in localStorage; instant switching, no reload.

## Decisions, constraints & rationale

- Replaced Vite scaffold with plain static files (index.html, styles.css, main.js, i18n.js, lang-*.js) — required for direct hosting.
- Exact section attributes required (data-section="intro|education|subjects|activities|projects|plans|contact|privacy") and language button testids — auto-checked externally; must never be renamed.
- No tracking, analytics, images, auth, placeholder text, or fabricated content; system fonts only for licensing simplicity.
- Privacy exclusions enforced: no phone, address, grades, or private documents anywhere.
- GitHub project links (Snake, Tetris) must remain exactly as given; open in new tabs.

## Open questions & assumptions

- All 39 translation keys verified present in all three languages; further copy edits require updating all three language files.
- No images used, so alt-text requirement is trivially satisfied; if images are added later, meaningful alt text is mandatory.