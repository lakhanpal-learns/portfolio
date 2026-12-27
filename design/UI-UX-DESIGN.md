# Lakhanpal — Portfolio UI/UX Design System

> **Three directions exist in `design/`:**
> 1. **Quiet Data (Gold Edition)** — obsidian + ivory + champagne gold (this document, images `01`–`04` in `design/`).
> 2. **Noir & Rouge (Red Edition)** — black + white + signal red, editorial dark/paper rhythm (see `design/red-edition/DESIGN.md`).
> 3. **Sage & Stone (Sage Edition)** — sand + sage green + clay/terracotta, organic calm luxury (see `design/sage-edition/DESIGN.md`).

**Concept:** *Quiet Data* — quiet-luxury editorial design for a Data Engineer / Analyst.
Simple structure, generous whitespace, serif headlines, metallic gold used sparingly, data motifs drawn as fine gold line-art.

---

## 1. Color Theory

**Approach:** 60–30–10 rule + warm/cool temperature contrast + metallic scarcity.

| Role | Token | Hex | Usage |
|------|-------|-----|-------|
| 60% Base | `--obsidian` | `#0B0C10` | Page background (cool blue-black undertone) |
| 30% Secondary | `--onyx` | `#12141A` | Cards, elevated surfaces |
| 30% Secondary | `--charcoal` | `#1A1D25` | Hover surfaces, chips |
| Neutral text | `--ivory` | `#F4F1EA` | Headlines, body (warm white) |
| Neutral muted | `--ash` | `#9C978C` | Captions, metadata (warm grey) |
| 10% Accent | `--gold` | `#D4AF6A` | Primary CTA, overlines, key numerals, active states |
| Accent light | `--gold-light` | `#EAD3A2` | Gradient highlights, hover text |
| Accent deep | `--bronze` | `#8A6A35` | Borders, pressed states, line-art depth |
| Hairline | `--line` | `rgba(212,175,106,0.16)` | Dividers, card outlines |

**Why it reads "luxury":**
- **Temperature contrast:** cool obsidian base + warm champagne gold accent = complementary tension that feels rich but calm.
- **Scarcity:** gold covers < 10% of the screen, so it signals importance (CTA, active nav, numbers).
- **Value hierarchy:** ivory on obsidian ≈ 16:1 contrast; gold on obsidian ≈ 8.5:1 (AA for large text/UI). Muted ash is reserved for non-essential text only.
- **Warm neutrals:** ivory/ash carry a yellow undertone so they harmonize with gold instead of fighting it.
- **No rainbows:** charts and covers stay monochrome gold-on-obsidian for a single confident identity.

**Light theme (optional):** `#F6F3EC` ivory bg, `#14151A` ink text, `#8A6A35` antique gold accent (darker for contrast), `#E7E1D4` surfaces.

---

## 2. Typography

| Role | Font | Usage |
|------|------|-------|
| Display | **Cormorant Garamond** (300/400, italic) | Hero name, section titles — editorial luxury |
| Body / UI | **Manrope** (400/500/600) | Paragraphs, nav, buttons, cards |
| Mono | **JetBrains Mono** (400/500) | Overlines, index numbers, tags, stats |

Rules: overlines are 11–12px uppercase with `0.22em` letter-spacing; section titles 44–72px with tight line-height; body 16–18px, `line-height 1.7`; max 65ch per paragraph.

---

## 3. Layout & Spacing

- 12-column grid, max width **1200px**, 24px gutters, section padding **120px** desktop / **72px** mobile.
- Generous negative space; hairline dividers separate sections instead of boxes.
- Cards: 16px radius, 1px bronze hairline, subtle gold border glow on hover.
- Motion: fade + 14px rise on scroll (500ms, ease-out), gold underline grows on hover, slow sheen across gold buttons, gentle parallax on hero artwork. No bouncy/playful animation — everything restrained.

### Wireframe (single page)
```
┌──────────────────────────────────────────────────────┐
│ L        Work  About  Expertise  Contact   [Résumé]  │  sticky, blur bg
├──────────────────────────────────────────────────────┤
│ DATA ENGINEER & ANALYST                              │
│ Lakhanpal             [ gold liquid data ribbon ]   │
│ turning raw data into quiet advantage                │
│ bio…   [View Selected Work] [Download Résumé]        │
│ ──────────────────────────────────────────────────── │
│ 20+ PROJECTS   4 DOMAINS   2027 GRAD                 │
├──────────────────────────────────────────────────────┤
│ 01 — ABOUT       photo/monogram + bio + education    │
│ 02 — EXPERTISE   4 focus cards: DE / Analytics / BI /│
│                  Quant & ML  + tool marquee          │
│ 03 — SELECTED WORK  filter chips + featured cards    │
│                  (01 Sentinel, 02 Uber, 03 Banking…) │
│ 04 — JOURNEY     experience, positions, certification│
│ 05 — CONTACT     email, phone, LinkedIn, GitHub      │
└──────────────────────────────────────────────────────┘
```

---

## 4. UX Flow

1. **Hero (5-second pitch):** name, role, one-line value, availability badge, two CTAs. Right side: generated gold ribbon artwork.
2. **About:** short human bio, education card (GNA University, B.Tech CSE, 2023–2027, CGPA 7.8), location Punjab, India.
3. **Expertise:** four quiet cards + a slow marquee of tools (Python, SQL, PostgreSQL, Azure, Databricks, PySpark, Kafka, Debezium, Docker, Power BI, Streamlit, Excel).
4. **Selected Work:** filter by *All / Data Engineering / Analytics & BI / Quant & ML / Builds*. Featured projects get large cards with gold line-art covers, index numbers, stack tags and "Case study →" opening a detail modal (problem → approach → architecture flow → highlights → GitHub).
5. **Journey:** experience timeline (Campus Ambassador iMPunjab, GU-TBI Technical & Ops), JPMorgan Forage simulation, plus learning repositories.
6. **Contact:** large serif "Let's build something quiet and powerful." + email/LinkedIn/GitHub buttons. Simple mailto — no broken backend forms.
7. **Navigation:** sticky glass bar, active link gold underline via scroll-spy, smooth scroll, scroll progress hairline, mobile full-screen sheet menu.

**Accessibility:** visible gold focus rings, 44px touch targets, AA contrast, `prefers-reduced-motion` respected, semantic HTML.

---

## 5. Generated Images

| File | Purpose |
|------|---------|
| `design/01-hero-desktop.png` | High-fidelity hero UI mockup (desktop) |
| `design/02-work-desktop.png` | Selected Work section mockup (desktop) |
| `design/03-mobile.png` | Mobile hero + work screens |
| `design/04-hero-artwork.png` | Abstract gold ribbon artwork for hero background |
