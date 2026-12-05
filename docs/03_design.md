# Design

## Sitemap and wireframes

The site is a single physical page (`index.html`) made of in-page anchored sections. See
`docs/diagrams/sitemap.puml`. Low-fidelity wireframes for desktop and mobile are in
`docs/diagrams/wireframe-desktop.puml` and `docs/diagrams/wireframe-mobile.puml`
(PlantUML `salt` wireframe syntax, editable source).

## UML diagrams

- Sequence diagram, language-switching mechanism: `docs/diagrams/sequence-language-switch.puml`
- Component diagram, static site architecture: `docs/diagrams/component-architecture.puml`

## Architecture and page structure

Plain static HTML/CSS/JS, no framework, no backend, no database. This was chosen to match InfinityFree
shared hosting and the project's scope (no auth, no dynamic data). The page is split into
`data-section` blocks (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`,
`contact`, `privacy`) in one `index.html`, styled by `styles.css`, with behaviour in `main.js`
and `i18n.js`.

## Navigation

A single sticky nav bar lists the same section anchors on every viewport. On screens at or
below 375px width it collapses behind a menu button (`data-testid="menu"`) that reveals the
links and the three language buttons, so the required markers are present on the only main
page the site has.

## Language switching

`i18n.js` holds one `setLanguage(code)` function. Translation strings for each language live
in their own file (`lang-en.js`, `lang-ru.js`, `lang-kk.js`) as a flat key→string map, kept
completely separate from the HTML. Every translatable element is tagged `data-i18n="key"`;
`setLanguage()` walks the DOM, replaces each element's text with the matching string, and sets
`<html lang>`. See `docs/diagrams/sequence-language-switch.puml` for the full flow, including
persistence.

## Storage

The only client-side storage is `localStorage`, holding a single key for the visitor's last
chosen language, so a returning visitor sees their language again without an account or
server-side session. No personal data is stored; no cookies are set.

## Design decisions and trade-offs

1. **Static multi-section single page vs. a multi-page site.** Chosen: one page with anchored
   sections. Trade-off: simpler language switching (one DOM to re-render, not N pages each
   re-loading translation data) and a simpler sitemap, at the cost of a slightly longer initial
   HTML file and less separation between content areas for very large content (not a concern at
   this content size).
2. **Client-side JS translation vs. one static HTML file per language.** Chosen: client-side
   switching via `i18n.js`. Trade-off: no page reload and instant switching, no server needed,
   but weaker SEO per-language (a crawler without JS sees only the default language) and the
   translation payload (all three languages) ships to every visitor. Acceptable for a personal
   portfolio site that is not relying on search-engine traffic.
3. **`localStorage` vs. a server-side session/cookie for the language preference.** Chosen:
   `localStorage`. Trade-off: zero backend needed (fits InfinityFree static hosting and the
   "no auth" decision), but the preference is per-browser/device, not synced across devices,
   acceptable since there are no user accounts.

## Reused components

No third-party UI library, icon set or photo is used in this version (plain hand-written
HTML/CSS/JS, generated via Bolt.new from an original prompt (see `ai/exchange-02.md`). If a
font, icon set or illustration is added later, it must be recorded in `LICENSES.md` with its
exact source, owner and license before being committed.
