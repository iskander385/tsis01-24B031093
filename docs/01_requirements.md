# Requirements baseline

## Target audience

- Primary: KBTU instructors/graders evaluating this TSIS, and the student's teacher
  supervising checkpoints.
- Secondary: anyone the student shares the link with, such as future employers, grad-school
  admissions contacts, classmates, friends and family who read Kazakh, Russian or English.

## User goals

- A visitor can quickly learn who Iskander is, what he studies, and what he has built,
  in the language of their choice.
- A visitor can find a safe way to contact him.
- A visitor on a phone gets the same information as on a desktop, without broken layout.

## Scope

In scope: a single-page personal site with Home/intro, Education, Completed subjects,
Hobbies/achievements/extracurriculars, Projects, Future plans, Contact, and a short privacy
statement, complete in Kazakh, Russian and English, responsive on desktop and mobile,
hosted on a free InfinityFree HTTPS subdomain.

Out of scope (this iteration): authentication/login, a restricted/private content area,
a CMS or database backend, additional languages beyond kk/ru/en, a custom-registered domain.

## Constraints

- Must run as static files uploadable to InfinityFree `htdocs/` (shared hosting, no
  custom server process).
- Must work on InfinityFree's free tier only. No paid hosting, no paid domain.
- Must be fully functional on both desktop and mobile without a separate mobile site.
- Course deadline: Sunday, 6 December 2026, 23:59 (UTC+5).

## Risks

- **Translation quality risk**: AI-assisted translation into Kazakh may be inaccurate or
  unnatural. Mitigation: every string is reviewed by the student before publishing (see
  `docs/02_content_privacy.md`).
- **Oversharing risk**: personal details could unintentionally expose private information.
  Mitigation: explicit public/private/omitted classification in `docs/02_content_privacy.md`.
- **Hosting risk**: free hosting may have downtime or limits. Mitigation: keep the repository
  as the canonical backup of the deployed `src/`.
- **Scope-creep risk**: vibe-coding tools can add unrequested features (e.g. a cosmetic login).
  Mitigation: no authentication is implemented at all, per the course's own guidance that
  cosmetic logins without real access control receive no credit.

## Exclusions

- No grades, student documents, home address or phone number are published anywhere.
- No information about any other named individual is published.
- No paid hosting or paid domain is used.

## Backlog and iterations

Prioritized backlog (see `docs/requirements.csv` for full FR/NFR/US/AC with IDs):

**Iteration 1: core structure (English + Russian content, base layout)**
- FR-01 language switching (EN/RU first), FR-02 Home/intro, FR-03 Education, FR-05
  Hobbies/achievements, FR-06 Projects, FR-09 consistent navigation.
- NFR-01 responsiveness baseline, NFR-03 accessibility baseline (alt text, semantic HTML),
  NFR-07 maintainability (content/markup separation from the start).

**Iteration 2: completion and polish (Kazakh content, mobile menu, contact, hardening)**
- FR-01 Kazakh content added and reviewed, FR-04 Completed subjects, FR-07 Future plans,
  FR-08 Contact + privacy statement, FR-10 mobile menu.
- NFR-02 usability pass across all three languages, NFR-04 privacy pass, NFR-05 security/HTTPS
  pass, NFR-06 performance pass.

What changed after each teacher supervision checkpoint is recorded in `docs/08_checkpoints.md`.
