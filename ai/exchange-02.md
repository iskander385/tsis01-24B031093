---
id: 2
date: 2026-12-06
tool: Bolt.new
model: (not disclosed by Bolt.new in the UI)
stage: implementation
---
## Prompt summary

First generation of the website: a static single-page HTML/CSS/JS site with the 8 required
`data-section` blocks, the 3 required language buttons with `data-testid`, a mobile menu
button, and the student's real content (education, subjects, activities, projects, plans,
contact, privacy).

## Exact prompt

Build a single-page personal portfolio website as plain static HTML, CSS and vanilla
JavaScript (no framework, no build step, no backend, no database). It will be uploaded
as-is to shared hosting (InfinityFree), so it must run by just opening index.html.

CONTENT (use this real content, do not invent or embellish anything beyond it):
- Name: Sabalakov Iskander
- Status: 3rd-year KBTU student, major: Computer Systems and Software
- Previous high school: Joo high school, Almaty
- Completed subjects to mention: Object-Oriented Programming, Programming Principles I,
  Programming Principles II
- Hobbies: illustrating/drawing, swimming, listening to music
- Achievement: 1st place in a local swimming competition
- Extracurricular activity: swimming
- Projects (link both, exactly these URLs, do not alter them):
  - "Snake" (Python): https://github.com/iskander385/lab10snake
  - "Tetris" (Python): https://github.com/iskander385/TETRIS
- Future plans: pursue a Master's degree abroad in Canada, work in a backend-related role
  while studying, and keep improving Java and C# skills
- Contact: email i_sabalakov@kbtu.kz (do not show phone number, home address, or any grades
  or private documents anywhere)
- Include a short one-paragraph privacy statement saying only safe-to-publish information is
  shown, no other individuals are named or pictured, and this field explains what is public.

STRUCTURE: one HTML page with these sections, in this order, each wrapped in an element
carrying the exact attribute shown (do not rename these, they are checked automatically):
1. data-section="intro": short introduction / hero with the name and status
2. data-section="education": KBTU major/year and previous high school
3. data-section="subjects": completed subjects list
4. data-section="activities": hobbies, achievement, extracurricular
5. data-section="projects": the two project links above, opening in a new tab
6. data-section="plans": future study/career plans
7. data-section="contact": the contact email as a mailto link
8. data-section="privacy": the short privacy statement

NAVIGATION: a sticky top nav bar linking (in-page anchors) to every section above. On
screens narrower than ~600px, collapse the nav into a hamburger-style menu button with the
exact attribute data-testid="menu" that reveals the same links and the language buttons.

LANGUAGES (critical, do not skip): the site must support exactly three languages, Kazakh,
Russian and English, switchable instantly with no page reload. Three buttons, with these
exact attributes (do not rename):
  <button data-testid="lang-kk">KK</button>
  <button data-testid="lang-ru">RU</button>
  <button data-testid="lang-en">EN</button>
Clicking one must: (a) replace all visible text on the page with that language's translation,
written to actually make sense in that language (not machine-garbled), (b) set
<html lang="kk"> / "ru" / "en"> to match, (c) remember the chosen language in
localStorage and re-apply it automatically on the next page load.
Implement this with the translation strings in separate JS files (e.g. lang-en.js, lang-ru.js,
lang-kk.js), each a flat key to string object, completely separate from the HTML/CSS. Every
translatable element should carry a data-i18n="key" attribute and get its text replaced by a
small i18n.js script. Do not hardcode language text directly in index.html beyond the default.

TECHNICAL REQUIREMENTS (all required, all checked automatically):
- <meta charset="utf-8"> and a <meta name="viewport" content="width=device-width,
  initial-scale=1"> and a real, meaningful <title> on the page.
- Every <img> element has non-empty, meaningful alt text (if you don't add any images, that's
  fine, just do not add placeholder/stock images only to fill space).
- Fully responsive: at 375px viewport width there must be NO horizontal scrolling anywhere on
  the page.
- Semantic HTML5 (header, nav, main, section, footer, etc.), not div-soup.
- Keep all file/folder names lowercase and stable; put everything under a folder structure
  like: index.html, styles.css, main.js, i18n.js, lang-en.js, lang-ru.js, lang-kk.js.
- Clean, modern, minimal visual design. No stock photography, no fake testimonials, no
  placeholder lorem ipsum text anywhere, no fabricated metrics or claims.
- No authentication, login, or signup of any kind.
- No external analytics, tracking scripts, or third-party fonts/icon CDNs unless you tell me
  exactly what you used, so I can license it correctly. Prefer system fonts and plain CSS
  only.

Please generate the full project now.

## Complete response

Bolt.new generated a Vite-scaffolded project (`.bolt/config.json`, `package.json`) but, per its
own `.bolt/memory.md`, replaced the scaffold with plain static files so the site runs by opening
`index.html` directly: `index.html`, `styles.css`, `main.js`, `i18n.js`, `lang-en.js`,
`lang-ru.js`, `lang-kk.js`. All required sections, markers and language buttons were present.
Full output saved at `docs/evidence/bolt-memory.md` (Bolt's own design notes) and
`docs/evidence/bolt-first-output-mobile.png` / `bolt-first-output-ru-wrong-university.png`.

## Output used

All 7 static files were kept as the base of `src/`. The Vite scaffold files (`package.json`,
`package-lock.json`, `.gitignore`, `.bolt/`) were not uploaded to `src/`, since the site needs
no build step for InfinityFree hosting; `.bolt/memory.md` was kept as evidence instead.

## Problems found

- The mobile menu button (`data-testid="menu"`) rendered as an empty box with no visible
  icon, just an `aria-label`, so a sighted visitor on mobile would not recognize it as a menu
  (see `docs/evidence/bolt-first-output-mobile.png`).
- The Russian and Kazakh translations of `intro.status` named the wrong university entirely:
  "КазНИТУ им. К. Сатпаева" (Satbayev University) in Russian and the equivalent in Kazakh,
  instead of KBTU (the actual institution, correctly named in the English version and in the
  Education section of all three languages). This is a factual error the course explicitly
  warns against (see `docs/evidence/bolt-first-output-ru-wrong-university.png`).
- Several generated strings used em dashes (page title, footer, two `education.universityDetail`
  lines, one `contact.text` line in Russian and Kazakh), which the student asked to avoid.
- `<head>` included `og:image` and `twitter:image` meta tags pointing at `bolt.new`'s own
  static asset domain, an unaccounted third-party reference not needed for a personal site.

## Changes made

See `ai/exchange-03.md` (debugging: wrong university name) and `ai/exchange-04.md`
(refactoring: menu icon, em dashes, removed bolt.new meta tags).

## Verification sources

Read every generated file directly (`index.html`, `styles.css`, `main.js`, `i18n.js`,
`lang-en.js`, `lang-ru.js`, `lang-kk.js`); cross-checked the university name against
`docs/02_content_privacy.md` and a web search confirming KBTU is the Kazakh-British Technical
University, not Satbayev University; rendered the page with Playwright at 375px and 1280px
widths to check for horizontal overflow and to screenshot the actual rendered result.
