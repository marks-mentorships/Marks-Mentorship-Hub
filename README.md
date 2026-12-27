# Mentorship-Website

markmentorship.com — home page, subpages, quiz, and track landings for Mark's data mentorship. Plain HTML/CSS/JS, no build step, hosted on GitHub Pages.

## Edit copy

The copy is English only and lives in the HTML of each page. Edit it and push. (The Vietnamese version was removed on 2026-12-01; see `docs/adr/0001-single-url-language-toggle.md`.)

## Pages

The home page (`index.html`) holds the pitch: hero, quiz, why me, two quotes, how it works, a link to the courses, cards to the long pages, FAQ and the note builder. The long material has its own pages, one folder each:

- `proof/`: every quote, and the mentee wall
- `projects/`: what the mentees built
- `work/`: what we work on, sound familiar, who it's for, what I'll teach you, a link to the courses
- `built/`: tools
- `posts/`: every post, by track
- `about/`: the bio and the SQL scoreboards

Courses, comics and the glossary live on the sister site, https://marklearndata.com/. The ecosystem bar, the footer and the `learn` nav link lead there; the quiz result links its course catalogue (topic to course: the list in `quiz.html`).

There is no build step, so each page repeats the head, ecosystem bar, header, sections menu and footer. The home page keeps the old section ids on its cards and links, so old links such as `/#projects` still land. The course counts on the home page and in `work/` come from each course repo's `curriculum.yaml`.

## Edit the quiz

Questions are static HTML in `quiz.html`, one `<fieldset class="q" data-topic>` each. `data-tracks` lists which tracks (da, ae, de) see it; the track → topics map lives in `assets/quiz.js`. Mark the right choice with `data-correct`; the `.why` line explains it. The result hands off to the note builder through `?aiming=` and `?stuck=` (`initNoteBuilder` in `assets/site.js` fills those lines and drops the params).

## Refresh the numbers

The stats in `index.html` drift. Sources: SQL problems (the `Mentorships` playbook), Xóm Data members (the Facebook group), releases and stars (GitHub). Checked 2026-11-15.

Three things refresh themselves. `.github/workflows/contrib.yml` runs every night and commits whatever changed. The calendar fetch and the downloads fetch are separate: one failing still lets the other commit, and the job stays red. `scripts/fetch-feeds.sh qdbd` writes `assets/qdbd.json` (last month's qdbd downloads from pypistats, shown rounded down to the hundred); a fetch that fails keeps the previous file. `scripts/fetch-contrib.sh` writes `assets/contrib.json` (total, start date, and one level digit 0-4 per day). `node scripts/stamp-stats.mjs` copies those figures into the hero in `index.html`, so the page is right with JavaScript off. The active-day caption uses the last 365 days. `assets/site.js` draws the graph from the same file and replaces the numbers when the JSON loads. Run the scripts by hand (`gh` logged in for the calendar) to refresh them now. If the contributions file is missing the graph stays hidden.

"read all 18" on the home page is the number of quotes in `proof/` (`grep -c '<blockquote' proof/index.html`): change it when you add one.

The "everything I've written" section is hard-coded. After publishing a post, add its `<li>` to the right track in `posts/index.html` and push.

## Add mentees

Edit `assets/mentees.js`. The mentee section in `proof/` stays hidden while the array is empty. Only add someone after they have agreed to be named.

## Re-render drawings

Drawings are made with the `draw-like-me` style: rough.js + Architects Daughter, violet `#7c3aed`, blue `#2f6fdb`.

```bash
cd drawing
npm i                                   # roughjs + font, first time only
uv run --with playwright python3 make.py hero   # or: how, note, offer, paste, sites, track-da, track-ae, track-de
cp hero.png ../assets/img/      # or hero.webp: check which one the page uses
```

Each drawing is a small JS file (`drawing/hero.js`, `how.js`, `note.js`, `offer.js`) rendered by `make.py`, which writes a PNG and a lossless WebP with the same pixels (`cwebp`, from `brew install webp`). New drawings go on the page as WebP. Each of those four has a phone cut (`hero-m.js` and so on, 1100px wide with bigger labels) that the page serves below 640px through `<picture>`; change both when you change one. `how-m`, `note-m` and `offer-m` also show from 901px up, where the drawing sits in a half column next to the text. `paste` (what to press in LinkedIn, beside the button in the note section), `sites` (how the two sites fit together, in the courses section) and `track-da`, `track-ae`, `track-de` (one per track page) have `-m` cuts too. `portrait.js` is the sketch in `about/`; `projects.js` (the skytrax pipeline) and `findings.js` (the dashboard KPIs, snapshot 2026-07-30 from the skytrax_reviews README) also have `-m` cuts. `sql-ss.js` and `sql-lc.js` are the StrataScratch and LeetCode scoreboards in `about/`, linked from the SQL stat. They share one layout and size, so change both together; each image on the page links to that profile. `where.js` (with a `where-m.js` phone cut) is the lost-in-question-marks sketch in the quiz section; its scorecard is an example, not real data. `explorer.js` is the sketch on Tien's project card, standing in for a screenshot until his live explorer loads data again. The other card pictures are hand-drawn from each mentee repo's real numbers (`drawing/proj-*.js`), rendered by `make.py` and saved as `assets/img/proj-*.webp`. The eight small pictures on the home-page cards are `drawing/card-*.js` (600x340), saved as `assets/img/card-*.webp` with `cwebp -q 90`; `card-sql.js` uses the real status counts from `learn_sql/data/bookings.csv`.

## Preview locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Launch assets

`launch/` holds the LinkedIn announcement: `launch-square.png` (1600x1600 card) and `linkedin-post.md` (post draft, EN + VI). Edit before posting.

## Other files

- `quiz.html`: the 10-minute check, linked from the note builder. Results deep-link to `/?aiming=&stuck=#note`.
- `for/data-analyst/`, `for/analytics-engineer/`, `for/data-engineer/`: track SEO pages that feed the quiz and note builder.
- `404.html`: GitHub Pages serves it for unknown paths, at any depth, so its links start with `/`.
- `assets/img/og.png`: the social preview card (og:image, 1200x630).
- `robots.txt`, `sitemap.xml`: SEO plumbing, nothing to maintain.

## Analytics

Google Tag Manager `GTM-KVM572XB` loads GA4 `G-QJ2R5R43M1`; Microsoft Clarity project `zevcpmfyfc`. Both snippets sit in the `<head>` of every page, after a consent script that denies cookies until the visitor says yes in the banner (`initConsent` in `assets/site.js`, choice kept in `localStorage.consent`). Copying a LinkedIn note sends a `note_copy` event to both, and clicking a link to marklearndata.com sends `course_click`. The head snippet sets the GA cross-domain linker for the two domains. The note builder carries `data-clarity-mask` so typed notes never show in recordings.

## Deploy

Push to `main`. GitHub Pages serves the repo root at https://markmentorship.com/ (`CNAME` sets the domain, `.nojekyll` disables Jekyll). The old https://markphamm.github.io/Marks-Mentorship-Hub/ address redirects there.

The full URL is written out in every page (canonical, og and twitter tags; JSON-LD in `index.html`), `sitemap.xml` and `robots.txt`. Change all of them if the domain ever changes.

`images/` holds the Substack drawing archive and is not referenced by the site; only copies in `assets/img/` ship.
