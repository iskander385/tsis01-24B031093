# Reflection (400-600 words)

## From first prompt to launch

I started by writing down the requirements before touching any code: who would read this
site, what it needed to say about me, and the constraints the course sets: three languages,
no authentication, free hosting only, a two-hour-a-page content budget. Only once that was on
paper did I write the first prompt for Bolt.new, describing the exact sections, the
three-language switch, the `data-testid`/`data-section` markers the course's automated checker
needs, and the no-horizontal-scroll rule for 375px screens. The first generation gave me a
working single-page layout with navigation and placeholder language buttons, but the Kazakh
and Russian content was thin and some of the required markers were missing or misnamed. From
there, implementation was mostly a loop of: point at a missing requirement, ask for the
smallest fix that addresses it, check the result against `docs/requirements.csv`, and commit.
I used a separate AI session (Claude) for the parts Bolt.new is weaker at, such as reviewing the
generated HTML against the accessibility and security checklist, catching an inline style
block that should have been in `styles.css`, and sanity-checking the Kazakh and Russian
translation phrasing against what I actually know to be true, since I don't trust an AI
translation of my own information without reading every line myself. That check paid off: the
first generation named the wrong university in the Russian and Kazakh text, and after
deploying I also caught that my own major name and the Kazakh spelling of my name needed
correcting, both of which I fixed and re-tested before this submission.

## What I verified

Every acceptance criterion in `docs/requirements.csv` has at least one real, executed test in
`docs/tests.csv`, not just "it looks fine". I actually clicked each language button and
confirmed `<html lang>` changed, resized the browser to 375px and checked for horizontal
scrollbars, tabbed through the page with only the keyboard, and opened every project link to
confirm it lands on the real GitHub repository rather than a placeholder. I also had another
person click through the site without me guiding them, which caught at least one navigation
issue I had stopped noticing myself. After deploying to InfinityFree, I re-ran the full test
pass against the live HTTPS URL rather than assuming local testing was enough, since file
case-sensitivity and asset paths behave differently on shared hosting than on my own machine.

## Remaining limitations

InfinityFree, as a free hosting platform, comes with real limitations: the subdomain name and
some platform behavior are not fully under my control, and uploaded updates can take a while
to propagate before they appear live. No photos or personal artwork are included in this
version, by my own choice, since I did not feel comfortable uploading my own face or my
artwork to either Claude or Bolt.new.

## Next improvement

If I continued past this submission, the next thing I would add is a lightweight analytics-free
visit counter or a small "last updated" timestamp pulled from the repository, so visitors can
tell the content is actively maintained, without adding any backend or private data collection.
