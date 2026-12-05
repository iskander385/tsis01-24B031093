# AI workflow and agentic review

## Context given to the agent

The reviewing agent (Claude, in a separate session from the Bolt.new generation) was given:
`docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`,
`AGENTS.md`, and the generated `src/` files, then asked to review the code against
functional requirements, accessibility, security and maintainability, and to flag anything
that should not be published (fabricated claims, placeholder text, exposed secrets, unused
dependencies).

## Review findings

> Fill this table in after the real review (see `ai/exchange-05.md` for the full exchange).
> Keep at least 3 accepted, 1 corrected and 1 rejected suggestion, each with real evidence.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | _e.g. add alt text to an image missing it_ | accepted | _why_ | _commit hash, file, test id_ |
| R-02 | _e.g. extract inline styles to styles.css_ | accepted | _why_ | |
| R-03 | _e.g. simplify a duplicated nav block_ | accepted | _why_ | |
| R-04 | _e.g. suggested library/CDN dependency_ | corrected | _took the idea but implemented it without the extra dependency, to avoid an extra third-party script_ | |
| R-05 | _e.g. suggested adding a login/contact form backend_ | rejected | _out of scope, no auth per course guidance; mailto: link is sufficient_ | |
