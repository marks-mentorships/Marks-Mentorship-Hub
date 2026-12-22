# Rules for agents

markmentorship.com: plain HTML/CSS/JS, no build step, GitHub Pages serves `main`. Read `README.md`, `GLOSSARY.md` and `docs/adr/` first.

- English only. Do not add `data-i18n` attributes, `vi.js` or a language toggle.
- `node scripts/check-assets.mjs` must pass before any push.
- A drawing with a phone cut (`drawing/<name>-m.js`) has two files and two PNG/WebP outputs: change both.
- Name a mentee only after they have agreed to be named (`assets/mentees.js`, cards, copy).
- A nightly workflow commits "Update live data" to `main`: run `git pull --rebase` before you push.
- Never link a private course repo (`learn_dbt`, `learn_airflow`, `learn_spark`). Their course drawings stay unlinked.
- Pages under `for/<track>/` repeat the head snippets, header and footer of the other pages: change them together.
