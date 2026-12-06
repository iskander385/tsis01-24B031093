# AI workflow and agentic review

## Context given to the agent

The reviewing agent (Claude, in a separate session from the Bolt.new generation) was given:
`docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`,
`AGENTS.md`, and the generated `src/` files, then asked to review the code against
functional requirements, accessibility, security and maintainability, and to flag anything
that should not be published (fabricated claims, placeholder text, exposed secrets, unused
dependencies).

## Review findings

Full narrative in `ai/exchange-03.md`, `ai/exchange-04.md` and `ai/exchange-05.md`.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Fix the wrong university name ("Satbayev University") in the Russian and Kazakh `intro.status` and Kazakh `education.universityDetail` strings; should read KBTU like the English version | accepted | Factual accuracy: the site would otherwise state the wrong institution, which the course's own integrity rules flag as a false claim | `src/lang-ru.js`, `src/lang-kk.js`; `docs/evidence/bolt-first-output-ru-wrong-university.png` (before); test T-04 |
| R-02 | Add a visible icon inside the empty `data-testid="menu"` button so mobile visitors can see it's a menu, not just an `aria-label` | accepted | Usability: an unlabeled empty box is not a usable affordance for sighted visitors (NFR-02) | `src/index.html`, `src/styles.css`; `docs/evidence/bolt-first-output-mobile.png` (before) vs `docs/evidence/after-fix-mobile.png` (after); test T-08, T-11 |
| R-03 | Remove em dashes from generated text (title, footer, two education strings, two contact strings) | accepted | Matches the student's stated writing preference; also keeps en/ru/kk punctuation consistent | `src/index.html`, `src/lang-en.js`, `src/lang-ru.js`, `src/lang-kk.js` |
| R-04 | Keep Bolt.new's `og:image`/`twitter:image` meta tags pointing at bolt.new's own domain, since they don't break anything | corrected | Took the underlying idea (social preview metadata is fine to have) but removed the specific tags because they point at a third-party domain the student doesn't control and isn't licensed in `LICENSES.md`; no replacement image was added since none exists for this project | `src/index.html` |
| R-05 | Add a real contact form (with server-side validation) instead of a plain `mailto:` link | rejected | Out of scope: InfinityFree's free static hosting has no backend to validate input against, authentication/dynamic forms are explicitly out of scope for this project, and FR-08/AC-05 are already satisfied by the `mailto:` link | `docs/01_requirements.md` exclusions; `docs/requirements.csv` AC-05 |
