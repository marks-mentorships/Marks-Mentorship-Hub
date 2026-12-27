# Rules for agents

markmentorship.com: plain HTML/CSS/JS, no build step, GitHub Pages serves `main`. Read `README.md`, `GLOSSARY.md` and `docs/adr/` first.

- English only. Do not add `data-i18n` attributes, `vi.js` or a language toggle.
- `node scripts/check-assets.mjs` must pass before any push.
- A drawing with a phone cut (`drawing/<name>-m.js`) has two files and two PNG/WebP outputs: change both.
- Name a mentee only after they have agreed to be named (`assets/mentees.js`, cards, copy).
- A nightly workflow commits "Update live data" to `main`: run `git pull --rebase` before you push.
- Never link a private course repo (`learn_dbt`, `learn_snowflake`, `learn_airflow`, `learn_spark`, `learn_streaming`, `learn_terraform`, `learn_cicd`, `learn_ai_agents`, `learn_capstone`). Link the course page on marklearndata.com instead. The open repos are `learn_terminal`, `learn_git_github`, `learn_sql`, `learn_python`, `learn_docker`, `learn_ingestion`, `learn_data_modeling`, `learn_dashboards`.
- Every page repeats the head snippets, ecosystem bar, header, sections menu and footer: `index.html`, the six subpages (`proof/`, `projects/`, `work/`, `built/`, `posts/`, `about/`), `for/<track>/` and `404.html` (links from the root: `/proof/`). Change them together. `quiz.html` has no sections menu. The ecosystem bar markup, and the CSS between `/* base:start */` and `/* base:end */` in `assets/style.css`, are shared with marklearndata.com (`site.css` there): keep the two byte-identical.
- The home page stays short: new long material goes on a subpage, with a card or a link on the home page.
- Old section ids (`#projects`, `#work`, `#confused`, `#for`, `#teach`, `#built`, `#posts`, `#about`, `#sql-proof`) stay on the home page, on the card or link that leads to the subpage.
- Course counts appear on the home page and in `work/`. Read them from each repo's `curriculum.yaml`.
