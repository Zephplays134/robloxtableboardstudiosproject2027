# Project 2027 — Roblox Tableboard Studios

The teaser home page for Project 2027, the next voyage from the developers of Cruise Ship Simulator and Project 2026.

Built in plain HTML, CSS and JavaScript. No frameworks, no build step, no keys. Open `index.html` and it runs.

- `index.html` — the page: hero, story timeline, teaser, updates, status, roadmap, projects
- `style.css` — the ocean theme, animated waves, scroll reveal styling, mobile layout
- `script.js` — reveal-on-scroll (with reduced-motion support) and the auto-updating news feed
- `updates.json` — the news feed. **To post a teaser or update, add an entry here and push. Every visitor sees it on their next page load. No code changes needed.** Entries are sorted newest first by `date`, so keep the `YYYY-MM-DD` format.
- `teaser.png` — the teaser banner

## Page sections

Hero · Story so far · Teaser · Latest updates · Status · The road ahead (roadmap) · Projects.

## Accessibility and performance

Skip-to-content link, semantic landmarks, keyboard focus styles, `prefers-reduced-motion` support (waves, pulses and reveal animation turn off), `noscript` fallback so content is never hidden, lazy-loaded teaser image, and update text rendered with `textContent` (no HTML injection from the feed).

No release date has been set yet; the Updates section on the page is where news lands first.
