# CONTEXT — Live session context ("context window")

> Reload this file at the start of every session together with `instruction.md` and `memory.md`.
> Update it whenever the project state, decisions or next step change.

**Snapshot date:** 2026-12-27
**Phase:** 🟢 Design approved → 🟢 Built (full site) → 🟢 Build passes → 🟢 Visual + functional QA passed → 🟡 Awaiting user review & deploy approval

---

## 1. Current state
- **Site is built and working** in `F:\workshop\portflio` (Vite + React 19 + TS + Tailwind v4 + react-router-dom). `npm run build` passes (`tsc --noEmit && vite build`), output in `dist/`.
- **Sage & Stone** is the only UI implemented (approved palette/fonts/layout, per `memory.md` §3 and `design/sage-edition/`).
- **Routes live:** `/` (Hero → About → Expertise → Selected Work → More Projects → Journey → Contact), `/work/:slug` for all 14 projects, `*` → styled 404.
- **QA passed** (Playwright, real mobile emulation): 70/70 checks, 0 console/page errors, 0 horizontal overflow at 360–1920px; screenshots reviewed visually. Details in `memory.md` §5.
- **Not yet deployed.** No git repo initialized, nothing pushed; Vercel config is ready (`vercel.json` rewrite `/(.*)` → `/index.html`).
- Preview server used for QA has been stopped. View locally with `npm run dev` (or `npm run build && npm run preview`).

## 2. Working agreement
- Ask the user before doing anything big/irreversible (deploy, push, deleting files outside scope).
- Keep `instruction.md`, `memory.md`, `context.md` up to date.
- No invented facts; all content comes from `memory.md`.
- Never commit secrets; no analytics without approval. Keep `design/` untouched.

## 3. Delivered — what exists in the site
| Area | Status |
|---|---|
| Hero (approved mockup: eyebrow, name, clay tagline, bio, CTAs, availability, arch art, chip, stats) | ✅ |
| About (bio, arch monogram card, education facts, positions of responsibility) | ✅ |
| Expertise (skill groups, also-worked-with, slow tool marquee) | ✅ |
| Selected Work (filter chips w/ counts, 4 featured cards) + More Projects (10 compact cards) | ✅ filters affect both lists; 0-featured categories show "Show all" notice |
| Journey (timeline: education, iMPunjab, GU-TBI, JPMorgan Forage) | ✅ |
| Contact (mailto + copy email, tel + copy phone, LinkedIn, GitHub, both résumé cards) | ✅ |
| Résumés (both PDFs via nav pill, hero button, mobile sheet, contact cards) | ✅ both return 200 `application/pdf` |
| 14 case-study pages (header band, aside, 6 sections, prev/next, CTA) | ✅ all slugs verified |
| 404 page (unknown routes and unknown `/work/:slug`) | ✅ |
| SEO: title/description/OG/Twitter, `og-image.png` (1200×630), `favicon.svg`, `robots.txt` | ✅ |
| A11y: skip link, landmarks, aria-live filter/resume status, focus rings, reduced-motion | ✅ |
| Vercel config | ✅ `vercel.json` rewrites present |

## 4. Pending from user
1. **Review the site** (`npm run dev` → http://localhost:5173) and report any copy/visual tweaks.
2. **Approve deploy.** Then: `git init` → commit → push to GitHub → import in Vercel (framework: Vite; build `npm run build`; output `dist`) **or** run `vercel` CLI. `.gitignore` already excludes `node_modules`, `dist`.

## 5. Next step
- Wait for user review notes → apply tweaks → rebuild → (after approval) initialize repo, push, deploy to Vercel, then set the final production URL in `index.html` OG tags if desired.

## 6. File map
```
F:\workshop\portflio\
├── instruction.md              ← how to work (rules)
├── memory.md                   ← durable facts, approved design, project data, build record + QA
├── context.md                  ← this file (live state)
├── index.html                  ← SEO/OG meta, favicon, Google Fonts, /src/main.tsx
├── package.json                ← scripts: dev / build / preview
├── vercel.json                 ← SPA rewrite /(.*) → /index.html
├── vite.config.ts / tsconfig.json / .gitignore
├── public\
│   ├── art\hero-art.svg, leaf-shadows.svg
│   ├── resume\Lakhanpal-Data-Engineering-Resume.pdf, Lakhanpal-Data-Analyst-Resume.pdf
│   ├── favicon.svg, og-image.png, robots.txt
├── src\
│   ├── main.tsx, App.tsx, index.css
│   ├── data\profile.ts, projects.ts
│   ├── components\ Icons, Reveal, ProjectArt, ProjectCard, ResumeMenu, Nav, ScrollManager, CopyButton, Footer
│   │   └── home\ Hero, About, Expertise, Work, Journey, Contact
│   └── pages\ Home, CaseStudy, NotFound
├── dist\                       ← latest production build (includes og-image.png)
├── node_modules\
└── design\                     ← untouched approved mockups + archived editions
    └── sage-edition\           ← ✅ APPROVED design
```

## 7. QA tooling (outside the project)
- `C:\Users\I Love My INDIA\AppData\Local\Temp\opencode\pw\` — `playwright-core` + scripts (`shot.mjs`, `verify.mjs`, `final.mjs`, `og.mjs`). Not part of the project dependencies.
- Screenshots: `C:\Users\I Love My INDIA\AppData\Local\Temp\opencode\shots\`.
- To re-run: start `npm run preview -- --port 4173 --strictPort` in the project, then `node verify.mjs` from the pw dir.
- Playwright uses installed Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe`); mobile tests use `{ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }`.
