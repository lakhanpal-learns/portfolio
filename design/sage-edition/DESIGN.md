# Lakhanpal — "Sage & Stone" (Natural · Calm · Balanced)

Third UI/UX direction, built from the sage-green brand palette reference. Warm sand paper, a sage-green arch, deep olive type, and terracotta clay accents — grounded, organic, quietly luxurious. Same content architecture and project cards as the other two editions.

---

## 1. Color Theory

**Scheme: analogous earth palette + complementary temperature balance.**
Sage green (cool, calming) sits on a warm sand/cream base; clay/terracotta provides the warm counterweight. All colors are desaturated and mid-to-light in value, which is what makes the page feel calm instead of loud.

| Role | Token | Hex | Usage |
|------|-------|-----|-------|
| 60% Base | `--sand` | `#EFE8DB` | Page background, work bands |
| 60% Base light | `--cream` / `--card` | `#F8F4EC` / `#FBF8F2` | Cards, chips, light surfaces |
| 30% Secondary | `--sage` | `#8C9A7B` | Hero arch artwork, cover tints, large shapes |
| 30% Secondary deep | `--sage-deep` | `#5C7050` | Overlines, icons, emphasis, links |
| Ink / primary | `--olive` | `#36412F` | Headlines, logo, primary text, dark CTA button |
| Ink 2 | `--olive-2` | `#4A5642` | Line-art strokes, tags, secondary headings |
| 10% Accent (warm) | `--clay` | `#B08968` | Ribbon-free accent: italic italic display text, berries/nodes, gauge, dots, flagship marker |
| Accent deep | `--clay-deep` | `#8A6243` | Small accent text on light ("Case study →", eyebrows hover), arrow highlights |
| Muted text | `--muted` | `#5F6757` | Body paragraphs |
| Primary button | `--sage-dark` | `#3F4E37` (gradient `#4C5D43 → #33402D`) | "View Selected Work" with cream text |

**Why it works**
- **Temperature balance:** cool sage green + warm sand and terracotta = complementary comfort; neither side dominates.
- **Low saturation = luxury:** muted earth tones read as natural materials (stone, clay, linen, olive leaves) rather than a "tech" palette.
- **60–30–10:** sand/cream dominates (~60%), sage family carries structure (~30%), clay + deep olive deliver the ~10% accent punch.
- **Contrast (verified targets):** olive `#36412F` on sand ≈ 9.4:1; muted `#5F6757` on sand ≈ 5.2:1; cream `#F8F4EC` on `#3F4E37` ≈ 8.3:1; clay-deep `#8A6243` on cream ≈ 4.7:1. Bright clay `#B08968` is reserved for large display italic, art and decorative marks only.

---

## 2. Typography

| Role | Font | Notes |
|------|------|-------|
| Display | **Cormorant Garamond** 500–600 + italic | Large olive serif headlines; italic lines in a clay gradient (`#B08968 → #7E5A3D`) |
| Body / UI / labels | **Manrope** 400–800 | Overlines & labels: 800 weight, uppercase, 0.26em tracking (replaces mono from the other editions) |
| Numbers | **Cormorant Garamond** | Stat numerals in serif ("20+", "04", "2027") |

---

## 3. Shape & Motif Language

- **The arch** — the signature shape (growth, grounding, a doorway): hero artwork, card cover backdrops, mobile stage backdrop.
- **Circles & pebbles** — terracotta disc, sage bowl, soft radial blobs for balance.
- **Soft geometry:** cards 28px radius, buttons/chips/tags fully pill-shaped, thin warm hairlines, paper grain overlay + blurred leaf shadows in section corners.
- **Data-as-botany:** the olive branch carries terracotta "berries" with dashed node rings — a quiet metaphor for pipelines growing from raw data into insight.
- Motion: gentle fade-up, slow leaf sway on the hero branch, soft hover lift on cards, sage focus ring.

---

## 4. Section Rhythm (suggested for build)

1. **Hero — sand.** Leaf shadows top-left, olive serif name, clay italic tagline, olive CTA, botanical arch artwork with "Ingest → Transform → Serve" chip, serif stat numerals.
2. **About — cream band.** Clay-tinted arch portrait/monogram, bio, education facts (GNA University, B.Tech CSE, 2023–2027, CGPA 7.8), location Punjab, India.
3. **Expertise — deep sage band (`#3F4E37`).** Cream text, 4 calm cards + tool marquee (Python, SQL, PostgreSQL, Azure, Databricks, PySpark, Kafka, Debezium, Docker, Power BI, Streamlit, Excel).
4. **Selected Work — sand.** Pill filter chips (olive active), cream cards with tinted covers (sage / sand / clay / grey-sage), arch-backed olive + clay line-art, flagship sage border + olive badge.
5. **Journey — cream.** Timeline with clay node markers, Campus Ambassador (iMPunjab), GU-TBI Technical & Ops, JPMorgan Forage simulation.
6. **Contact — deep sage or sand CTA band.** Big olive/cream serif line + olive button + email/LinkedIn/GitHub links.
7. **Nav:** transparent over sand → frosted cream (`rgba(239,232,219,.86)` + blur) with bottom hairline on scroll; active link olive with 2px clay underline; mobile full-screen cream sheet menu.

**Accessibility:** AA contrast for all text roles, `#FF4A43`-style loud colors absent; focus ring = 2px `#5C7050` with 3px offset; 44px+ touch targets; `prefers-reduced-motion` disables the leaf sway.

---

## 5. Generated Images (in this folder)

| File | Purpose |
|------|---------|
| `01-hero-desktop.png` | Hero UI — sand canvas, olive serif, clay italic tagline, sage arch + olive branch artwork, serif stats |
| `02-work-desktop.png` | Selected Work — sand band, cream cards, tinted covers with arch-backed olive/clay line-art |
| `03-mobile.png` | Mobile pair — warm sand phones on a sage arch backdrop with clay disc and branch sprig |
| `04-hero-artwork.png` | Standalone botanical artwork (scalable source: `src/hero-art.svg`, shadows: `src/leaf-shadows.svg`) |
| `src/` | Mockup HTML/CSS + `gen-art-sage.mjs` used to render the PNGs |

Sibling directions: **Quiet Data** (obsidian + champagne gold, `../`) and **Noir & Rouge** (black + white + red, `../red-edition/`).
