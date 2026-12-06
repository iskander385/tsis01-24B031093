---
id: 6
date: 2026-12-06
tool: Claude (claude.ai, agentic session)
model: claude-sonnet-5
stage: testing
---
## Prompt summary

After deploying to InfinityFree and testing the live site on both a PC and a phone (and
having a friend check it too), the student reported three content issues found during that
manual testing pass: the Russian major name had typos, the Kazakh major name should use a
specific official phrasing, and the Kazakh name should keep the same spelling as the Russian
name instead of being transliterated into Kazakh phonetics.

## Exact prompt

"the website is on infinity browser, there are however some issues with the contents, the
major in russian should write Вычеслительная техника и програмное беспечение, the kazakh
translation should also be Есептеу техникасы және бағдарламалық қамтамасыз ету, my name in
the kazakh should be the same as russian, currently its сабалаков ыскакер for some reason,
otherwise everything looks good from both a pc screen and mobile screen on both my side and a
friends side"

## Complete response

Corrected `intro.name` in `src/lang-kk.js` from "Сабалақов Ысқақер" to "Сабалаков Искандер"
(matching the Russian spelling exactly, in both the intro heading and the footer). Corrected
the major name in `src/lang-ru.js` (`intro.status` and `education.universityDetail`) to
"Вычислительная техника и программное обеспечение" (fixing the two typos in the student's own
message against standard Russian spelling: "Вычеслительная" to "Вычислительная" and
"програмное беспечение" to "программное обеспечение"). Corrected the major name in
`src/lang-kk.js` (`intro.status` and `education.universityDetail`) to the student's exact
phrasing: "Есептеу техникасы және бағдарламалық қамтамасыз ету".

## Output used

All four edits applied directly to `src/lang-ru.js` and `src/lang-kk.js`.

## Problems found

Two of the three corrections involved spelling: the Russian major name as given by the
student had two typos, corrected to standard spelling before publishing, since this is public,
factual content about the student's own major.

## Changes made

`src/lang-kk.js`: `intro.name`, `footer.text`, `intro.status`, `education.universityDetail`.
`src/lang-ru.js`: `intro.status`, `education.universityDetail`.

## Verification sources

Rendered the updated Kazakh and Russian pages locally with Playwright and visually confirmed
the name and major read correctly in both languages before sending the updated files back.
