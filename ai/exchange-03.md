---
id: 3
date: 2026-12-06
tool: Claude (claude.ai, agentic session)
model: claude-sonnet-5
stage: debugging
---
## Prompt summary

Asked Claude to review the Bolt.new output against the project's own requirements and
content-privacy docs for factual accuracy, since translated content is easy to get subtly
wrong without a native-level review.

## Exact prompt

"here is the zip of what bolt generated" (the exported Bolt.new project), in the context of
the earlier instruction to check generated code against `AGENTS.md` and fix anything missing
or wrong.

## Complete response

Found that `lang-ru.js` and `lang-kk.js` both named "Satbayev University" (КазНИТУ им. К.
Сатпаева / its Kazakh equivalent) in the `intro.status` string, contradicting the correct
KBTU name used in English and in every language's own Education section. Also found the
Kazakh `education.universityDetail` string used "ҚазҰТЗУ" (also Satbayev University's Kazakh
abbreviation) instead of KBTU's own Kazakh abbreviation.

## Output used

Confirmed via web search that KBTU is the Kazakh-British Technical University (not Satbayev
University), with the Kazakh abbreviation ҚБТУ. Replaced every wrong-university reference in
`lang-ru.js` and `lang-kk.js` with the correct KBTU name in each language (КБТУ / ҚБТУ),
matching the English version and the rest of the Education section.

## Problems found

This was a factual accuracy bug in generated content, not a code bug. It would have made the
site state something untrue about the student's own university, which the course's integrity
and content-privacy rules both explicitly flag as a risk (T2: "false claims").

## Changes made

Edited `src/lang-ru.js` and `src/lang-kk.js` (2 strings each): `intro.status` and
`education.universityDetail` (Kazakh only, Russian already had the right name there).

## Verification sources

Web search confirming KBTU's full name and Kazakh abbreviation; re-rendered the Kazakh and
Russian pages with Playwright afterward and read the screenshots to visually confirm the
corrected name appears consistently in both places on the page.
