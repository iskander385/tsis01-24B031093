---
id: 1
date: 2026-12-04
tool: Claude (claude.ai, agentic session)
model: claude-sonnet-5
stage: planning
---
## Prompt summary

Asked for a step-by-step plan to complete TSIS #01 (a vibe-coded, three-language KBTU personal
website) from the course's Lesson 14 slides and Submission Guide PDFs, plus the provided
`tsis01-<StudentID>` template repo: what needs to be written, what must be hand-done, and what
prompts to run on a separate AI/vibe-coding tool.

## Exact prompt

"i now have a tsis for this same software engineering course, the pdfs outline what needs to
be done and how, i also have tsis01 folder that is a template as described in the submission
guide pdf. i want you to help me along the way to finishing this, specifically i'd like you to
write anything that needs to be written, help me do anything that needs to be hand done and
write me prompts i would need to use either on a different ai or in a separate claude chat, i
would appreciate a step by step approach. for any tasks that may not be required, only
encouraged or optional, is okay to skip", followed by the student's personal content (name,
Student ID 24B031093, group, GitHub username iskander385, KBTU major/year, previous high
school, completed subjects, hobbies/achievements, project links, future plans, contact email,
and what to leave out).

## Output used

- A task breakdown covering all 8 assessed tasks (T1-T8) mapped to the exact repo structure
  from the Submission Guide.
- Decisions locked in via guided questions: Bolt.new as the vibe-coding platform, no
  authentication, three required languages only (kk/ru/en), free InfinityFree subdomain only.
- Drafted `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`,
  `docs/03_design.md` + UML/wireframe sources, `docs/04_testing.md`, `docs/tests.csv`,
  `docs/05_ai_review.md` (template), `docs/06_deployment.md` (template),
  `docs/07_reflection.md` (draft), `docs/08_checkpoints.md` (template), root `README.md`,
  `AGENTS.md`, `LICENSES.md`, `submission.json`.

## Problems found

- The template's `submission.json`, `README.md` and `02_Source.txt` needed real values
  (student ID, repo URL, vibe platform) that only exist once the GitHub repo and InfinityFree
  site are actually created. These were left as clearly marked placeholders instead of guessed.
- `docs/08_checkpoints.md` and parts of `docs/07_reflection.md` cannot be honestly written yet
  because the real supervision checkpoints, deployment and manual testing have not happened yet,
  left as templates/placeholders rather than fabricated, per the course's integrity rule.

## Changes made

Generated the full repo skeleton under `tsis01-24B031093/` from the student's own template,
with all content that could be truthfully written now filled in, and everything that depends
on a future real-world step (deployment, testing execution, checkpoints) clearly marked as
pending.

## Verification sources

`Lesson_14_-_Software_Engineering_-_TSIS_01.pdf` (course slides) and
`TSIS_01_Submission_Guide.pdf` (exact repo structure, file formats and deadline), both
provided by the student; the student's own factual statements about his education, projects
and achievements.
