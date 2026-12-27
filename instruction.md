# INSTRUCTIONS — How to work on this project

> **Read order at the start of every session:** `instruction.md` → `memory.md` → `context.md`.
> Do not write website code until all three are loaded and the user has approved the scope.

---

## 1. What we are building
A personal **portfolio website for Lakhanpal** — Data Engineer & Data Analyst (B.Tech CSE student, GNA University).
The **approved UI/UX direction is "Sage & Stone"** (natural · calm · balanced; sand + sage green + deep olive + terracotta clay). Reference mockups: `design/sage-edition/01…04-*.png`, spec: `design/sage-edition/DESIGN.md`.

Project root: `F:\workshop\portflio`

---

## 2. Golden rules (user-mandated)
1. **Ask before acting.** Before creating/changing/deleting files or doing anything big, irreversible, or outside the approved step, check with the user first. ("access me before doing anything dude" — user)
2. **One UI/UX only — Sage & Stone is approved.** Do not switch palette, fonts, or layout language unless the user explicitly approves. The gold and red editions in `design/` are archived alternatives — do not build them.
3. **Never invent facts.** Name, role, projects, stacks, dates, certifications, links, and metrics must come from `memory.md` (sourced from GitHub `lakhanpal-learns`). No fake numbers, testimonials, client logos, or experience.
4. **Maintain the 3 memory files.** After every decision or completed task, update `memory.md` (durable facts/decisions) and `context.md` (current state/next step). Only edit `instruction.md` if the user changes the rules.
5. **Don't touch `design/`** (mockup sources + PNGs) unless asked — they are approved references. Reusable artwork: `design/sage-edition/src/hero-art.svg`, `leaf-shadows.svg`.
6. **No paid APIs / AI image generation.** Image balance is empty; use local SVG artwork and hand-built inline SVG/CSS for visuals.
7. **Stay consistent with surrounding code** once the build starts (structure, naming, styling patterns). Prefer dedicated tools over shell commands.

---

## 3. Approved design tokens (Sage & Stone)

| Token | Hex | Role |
|---|---|---|
| `--sand` | `#EFE8DB` | Page background (60%) |
| `--cream` / `--card` | `#F8F4EC` / `#FBF8F2` | Light surfaces, cards |
| `--sage` | `#8C9A7B` | Arch artwork, cover tints, large shapes |
| `--sage-deep` | `#5C7050` | Overlines, icons, emphasis, links |
| `--sage-dark` | `#3F4E37` | Primary button text background, dark bands |
| `--olive` | `#36412F` | Headlines, primary text |
| `--olive-2` | `#4A5642` | Line-art strokes, tags |
| `--clay` | `#B08968` | Decorative accent: large italic display, berries, dots |
| `--clay-deep` | `#8A6243` | Small accent text on light surfaces |
| `--muted` | `#5F6757` | Paragraphs |
| `--line` | `rgba(54,65,47,.16)` | Hairlines / borders |

- **Fonts:** Cormorant Garamond (display serif 500–600 + italic), Manrope (body/UI/labels 400–800, tracked uppercase overlines), JetBrains Mono only sparingly for index numbers.
- **Motifs:** the **arch**, circles/pebbles, soft leaf shadows, paper grain, botanical olive branch with terracotta "data berries".
- **Shape:** 28px card radius; pill buttons/chips/tags; warm hairlines.
- **Contrast:** olive on sand ≈ 9.4:1; muted on sand ≈ 5.2:1; cream on `#3F4E37` ≈ 8.3:1; bright clay only for large display/decorative text.
- Full details: `design/sage-edition/DESIGN.md`.

---

## 4. Build standards (for the coding phase)
- **Stack:** pending user approval (proposal in `context.md`). Do not scaffold until confirmed.
- **Structure:** content in typed data files (`src/data/*`), components grouped by section, design tokens as CSS variables — no hard-coded colors scattered in components.
- **Responsive:** mobile-first, verify at 390 / 768 / 1024 / 1440+ widths.
- **Accessibility:** semantic HTML, AA contrast, visible focus rings (2px `#5C7050`), 44px+ touch targets, `prefers-reduced-motion` respected.
- **Motion:** restrained — fade-up reveals, soft hover lift, slow leaf sway; nothing bouncy.
- **Performance:** no heavy libraries; optimize SVG/fonts; lazy-load images.
- **Quality gate:** `npm run build` (and lint if present) must pass before declaring work done; include a quick visual check.
- **No secrets** in the repo; no analytics/trackers unless user approves.

---

## 5. Content rules
- All project facts live in `memory.md` → reuse them; link every project to its real GitHub URL.
- Résumé PDF, profile photo, live demo links: **ask the user** if not provided; never fabricate.
- Contact form: only add a real backend/provider if the user approves; otherwise use `mailto:` + direct email copy.

---

## 6. Communication
- Be concise, friendly, practical. No jargon dumps.
- When proposing work: short plan → ask approval → implement.
- Report file paths explicitly; summarize what changed and what's next.
