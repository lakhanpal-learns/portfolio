# Lakhanpal — "Noir & Rouge" (Black / White / Red Edition)

A second UI/UX direction for the portfolio. Same content architecture as *Quiet Data* (gold edition), but built on a strict **black + white + red** color system with an editorial dark ↔ light section rhythm and sharp, Swiss-style geometry.

---

## 1. Color Theory

**Scheme: achromatic base + one chromatic accent (black, white, red).**
Black and white carry structure and typographic hierarchy; red is the *only* hue on the page, so wherever it appears the eye goes there first. Red is rationed to roughly 10% of any screen.

| Role | Token | Hex | Usage |
|------|-------|-----|-------|
| 60% Dark base | `--ink` | `#08080A` | Hero, nav, dark bands, primary type on paper |
| 30% Light base | `--paper` | `#F5F3EF` | Alternating "gallery" bands (Work, About) |
| Surface | `--white` | `#FFFFFF` | Cards on paper, primary text on black |
| 10% Accent | `--red` | `#E0262D` | Primary CTA, active underline, flagship border, key numerals, line-art highlights |
| Accent light | `--red-light` | `#FF5A52` | Italic display text on black, overlines, gradient start |
| Accent hot | `--red-hot` | `#FF9E95` | Gradient highlight in red ribbon & text |
| Accent deep | `--red-deep` | `#9E1018` | Gradient end, pressed / depth states, small text on paper |
| Muted on dark | `--muted` | `#918F8B` | Secondary paragraphs on black |
| Muted on paper | `--muted-ink` | `#5E5C57` | Secondary paragraphs on paper |

**Why it works**
- **Single-hue accent = maximum salience.** With zero competing hues, every red element reads as a deliberate signal: *act here*, *this is active*, *this is flagship*.
- **Black ↔ white rhythm.** Alternating obsidian and paper sections creates editorial pacing (magazine-like) and lets the same red pop differently on each ground.
- **Value contrast:** white on ink ≈ 19:1; ink on paper ≈ 18:1; red `#E0262D` on ink ≈ 4.6:1 and on paper ≈ 4.5:1 → use red for large text, numerals, labels and UI only; deep red `#B0141C` where small red text sits on paper.
- **Emotional reading:** black = authority and premium craft, white = clarity and space, red = energy, precision, urgency — a fit for data engineering (alerts, insights, pipelines in motion).

---

## 2. Typography

| Role | Font | Notes |
|------|------|-------|
| Display | **Cormorant Garamond** 500–600 + italic | Heavier than the gold edition for editorial punch; italic words in red gradient |
| Body/UI | **Manrope** 400–800 | 17px lead paragraphs, 1.78 line-height |
| Mono | **JetBrains Mono** 400–500 | Gold→red overlines, numerals, tags, stats |

---

## 3. Shape & Motion Language

- **Sharp corners (0 radius)** on buttons, chips, cards, badges, tags — contrasted with the rounded phone hardware on mobile.
- **Red notch:** a 4px vertical red bar on the top-left edge of the flagship card.
- **Hairlines:** white 12% on dark, ink 11% on paper; 80px faint grid behind sections.
- Motion: same restrained fade-up + underline grow; red glow on active nav (2px underline), button shadow `rgba(224,38,45,.7)`.
- Hero artwork: liquid red ribbon (`ribbon-red.svg`) — crimson → scarlet → white-hot core with red nodes and orbit ticks on near-black.

---

## 4. Section Rhythm (suggested for build)

1. **Hero — black.** Name in white serif, red italic tagline, red CTA, red ribbon artwork, red stat numerals.
2. **About — paper.** Black serif heading, red overline, ink body, education facts with red index numbers.
3. **Expertise — black.** 4 dark cards with red hairline icons + mono tool marquee.
4. **Selected Work — paper.** White cards, black line-art with red accents, black active filter chip, red flagship highlight.
5. **Journey — paper/black split.** Timeline with red node markers; JPMorgan certification card in red.
6. **Contact — black with red accent block.** Big serif "Let's make data work." + red email button.
7. **Nav:** transparent on hero → solid `#08080A` with bottom hairline on scroll; active link white + 2px red underline.

**Accessibility:** red never used for long body text; focus ring = 2px `#FF4A43` offset 3px; 44px+ targets; `prefers-reduced-motion` respected.

---

## 5. Generated Images (in this folder)

| File | Purpose |
|------|---------|
| `01-hero-desktop.png` | Hero UI — black, white serif, red italic + red liquid ribbon |
| `02-work-desktop.png` | Selected Work — paper band, white cards, black/red line-art |
| `03-mobile.png` | Mobile pair — dark phone on black, silver phone on paper, red slash |
| `04-hero-artwork.png` | Standalone red ribbon artwork (scalable source: `src/ribbon-red.svg`) |
| `src/` | Mockup HTML/CSS + `gen-art-red.mjs` used to render the PNGs |

Compare with the gold direction in `../` (*Quiet Data*, champagne gold on obsidian).
