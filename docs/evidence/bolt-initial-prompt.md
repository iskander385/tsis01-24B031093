Exact initial prompt given to Bolt.new (save verbatim; copy this into ai/exchange-02.md
"Exact prompt" section once you've run it, and save a screenshot of the first output here too).

---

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
