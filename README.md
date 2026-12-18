# Project 2027 Tracker — Roblox Tableboard Studios

A community-maintained, evidence-led tracker for the Project 2027 listing associated with the developers of Cruise Ship Simulator.

**Current result: YES — publicly listed.** A public Tableboard Studios group listing includes “Project 2027 (2027) — To be announced”. The careful answer to “are they making it?” is that the project is publicly listed, but that listing alone does **not** independently verify that active development is happening right now. It also does not prove a release month or confirmed cruise-ship gameplay.

> This is a fan-made tracker. It is not an official Tableboard Studios or Roblox website.

## Files

- `index.html` — tracker layout, status cards, evidence links, and known/unknown details
- `style.css` — responsive ocean-themed design and reduced-motion support
- `script.js` — accessible reveal effects and safe text-only updates rendering
- `updates.json` — manually maintained update feed
- `teaser.png` — legacy teaser artwork (not required by the current page)

## Update the tracker

1. Check the linked Roblox groups and credible public sources.
2. Change the status text only when new evidence supports it.
3. Add a dated item to the `updates` array in `updates.json`.
4. Commit and push. The page loads the feed on each visit.

Do not label rumors as confirmed. Keep current active-development status, release month, features, pricing, and gameplay as unverified until directly supported by a developer announcement or an official project page.

## Run locally

Open `index.html` in a browser. For the JSON update feed, serve the folder through a local static web server or deploy it to GitHub Pages.

## Sources to check

- [Public Tableboard Studios listing](https://www.rolimons.com/group/4795028)
- [Tableboard Studios Roblox group](https://www.roblox.com/groups/4795028/Tableboard-Studios)
- [Tableboard Studios Development Roblox group](https://www.roblox.com/groups/7714371/Tableboard-Studios-Development)

Last tracker review: December 17, 2026.


## Interactive verdict checker

The homepage includes a question switcher so visitors can distinguish:
- **YES:** Project 2027 is publicly listed.
- **NOT CONFIRMED:** current active development is not independently verified by the listing.
- **NO VERIFIED MONTH:** no release month is established by the evidence recorded here.
- **NOT CONFIRMED:** cruise-ship gameplay is not established by the listing.

The checker is deliberately conservative. It does not scrape Roblox, claim live developer access, or convert rumors into facts. Review source links manually and update the page when primary evidence changes.

## Latest reliability improvements

- Added a concise copyable verdict that preserves the distinction between a public listing and verified active development.
- Added an evidence-freshness note: the review date is manual, not a live feed of private developer activity.
- Expanded the known/unknown panel to make source limitations explicit.
- The site does not claim to have access to Tableboard Studios internal development information.
