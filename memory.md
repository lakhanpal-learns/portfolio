# MEMORY — Durable facts & decisions

> Last updated: 2026-12-27

## 1. Owner (verified from GitHub `lakhanpal-learns`)
- **Name:** Lakhanpal
- **Headline:** B.Tech Computer Science Engineering student | Aspiring Data Engineer & Data Analyst
- **Education:** B.Tech CSE, GNA University, Phagwara, Punjab · June 2023 – Present (Expected graduation 2027) · CGPA 7.8
- **School:** D.M. Collegiate Senior Secondary School, Moga, Punjab (Apr 2021 – Mar 2023)
- **Location:** Punjab, India
- **Email:** lakhanpal302004@gmail.com
- **Phone:** 78890-23866 (public on GitHub profile README — user confirmed: show both phone and email publicly on the site)
- **LinkedIn:** https://linkedin.com/in/Lakhanpal
- **GitHub:** https://github.com/lakhanpal-learns (21 public repos, 4 followers, joined Dec 2024)
- **Bio (GitHub):** "🎓 BTech CSE student | 📊 Passionate about data analysis & machine learning | 📌 Building real-world data projects using Python, Pandas, and SQL"
- **Quote on profile README:** "Data is a precious thing and will last longer than the systems themselves." — Tim Berners-Lee

### Positions of responsibility
- **Campus Ambassador — Innovation Mission Punjab (iMPunjab)** · Jan 2025 – Jul 2025 — represented iMPunjab on campus, promoted entrepreneurship/innovation, coordinated student outreach and events.
- **Technical & Operations Team — GU-TBI (GNA University Technology Business Incubator)** · Jan 2024 – Jul 2025 — managed technical setup and operations for startup events, hackathons and entrepreneurship programs.

### Certification
- **JPMorgan Chase & Co. Quantitative Research Job Simulation — Forage** · June 2026
  - Natural gas price forecasting (trend, seasonality, interpolation)
  - Natural gas storage contract pricing model / prototype valuation function
  - Logistic Regression loan-default probability + expected loss (README claims 99.55% accuracy, 0.99996 ROC-AUC)
  - FICO score quantization system for credit rating classification
  - Repo: `jpmorgan-quantitative-research-job-simulation`

### Skills (from profile README)
- **Programming:** Python, SQL
- **Data Engineering:** ETL/ELT pipelines, data ingestion, cleaning, transformation, validation, feature engineering, Change Data Capture (CDC)
- **Cloud & Big Data:** Azure Data Factory, Azure Databricks, PySpark, Azure Event Hubs, ADLS Gen2, Delta Lake
- **Databases & Storage:** PostgreSQL, MySQL, MinIO
- **Analytics & Visualization:** Power BI, DAX, Streamlit, Plotly, Excel
- **Libraries:** Pandas, NumPy, Matplotlib
- **Tools:** Docker, Docker Compose, Apache Kafka, Debezium, Git, GitHub, Jupyter Notebook, VS Code
- Also used: FastAPI, scikit-learn, Next.js/React/TypeScript, Node.js/Express/EJS, MongoDB (from project repos), C++ (DSA repo)

### Résumés — BOTH to be offered on the site (user supplied 2026-12-27)
Two PDFs, both 2 pages, same header (`lakhanpal302004@gmail.com | 78890-23866 | linkedin.com/in/Lakhanpal. | github.com/lakhanpal-learns`):
1. **Data Engineering résumé** — source `E:\05_profile\resume\data enggnering\Lakhanpal_Data_Engineering_resume_pdf .pdf`
   - Summary: "B.Tech Computer Science student with hands-on experience in Data Engineering using Python, SQL, and PostgreSQL. Passionate about building data pipelines, transforming raw data, and developing scalable solutions for reliable, analytics-ready data."
   - Highlights projects: Uber Data Engineering Platform, End-to-End Banking CDC Pipeline, Stock Market Data Engineering Pipeline.
   - Skills groups: Programming · Data Engineering · Cloud & Big Data · Databases & Storage · Data Analytics & Visualization · Libraries · Tools.
2. **Data Analyst résumé** — source `E:\05_profile\resume\data analyst\Resume.pdf`
   - Summary: "B.Tech Computer Science student with hands-on experience in Data Analytics using Python, SQL, Excel, and Power BI. Passionate about analyzing data, building dashboards, and turning data into actionable business insights."
   - Highlights projects: Digital Payments & Fraud Risk Analytics System, Global Data Science Job Tracker, Vrinda Store Sales Analysis.
   - Skills groups: Programming · Data Analysis (Data Cleaning, EDA, Data Wrangling, Statistical Analysis) · Data Visualization (Power BI, DAX, KPI Reporting, Plotly, Streamlit) · Libraries · Databases · Tools (Excel, Git, GitHub, Jupyter Notebook, VS Code).
- **Site asset names (copied 2026-12-27):** `public/resume/Lakhanpal-Data-Engineering-Resume.pdf` and `public/resume/Lakhanpal-Data-Analyst-Resume.pdf`.

---

## 2. Projects (source: GitHub repos)

### Flagship — Sentinel (final major project)
- **Repo:** `final_major_project` · Python/Next.js · created Nov 2026, pushed Dec 2026
- **What:** "Sentinel" — downstream banking intelligence platform (does not authorize/execute payments). FastAPI backend, PostgreSQL, Kafka event streaming (transactional outbox → `bank.transactions.v1` topic), fraud Random Forest model with feature engineering, error analysis & evaluation, AML rule engine (v1→v3) with monitoring & investigation workflows, local Bronze/Silver/Gold Parquet data lake, data quality/reconciliation, analyst workspace, Next.js frontend, Docker Compose (postgres + kafka).
- **Repo docs:** SRS, architecture (system, data flow, medallion lake, tech decisions), 33 phase-01 tasks documented.
- **Honesty note (from repo docs):** academic project simulating one bank; synthetic data is not evidence of real-world banking performance.

### Data Engineering
- **Uber Data Engineering Platform** — Azure Data Factory, Azure Databricks, PySpark, Azure Event Hubs, ADLS Gen2, Delta Lake. Batch + streaming ingestion; Medallion Architecture; ride data analytics. Repo `uber-data-engineering-platform` (Jupyter Notebook, 1 star).
- **End-to-End Banking Data Engineering** — Python, PostgreSQL, Apache Kafka, Debezium, MinIO, Docker Compose. CDC workflow for banking transactions + object storage. Repo `End-to-End-Banking-Data-Engineering` (Python, 1 star).
- **Stock Market Data Engineering Pipeline** — Python, Pandas, NumPy, yfinance, Streamlit, Plotly. Modular pipeline: ingestion → validation → cleaning → transformation → feature engineering → indicators (MA20/MA50, RSI, daily returns, volatility) → Streamlit dashboard with CSV export; 12 report docs. Repo `stock-market-data-engineering-pipeline` (Jupyter Notebook, 1 star).
- **Supply Chain Intelligence Platform** — ERPNext, Python, PostgreSQL, dbt, Airflow, Docker, SQL, Power BI. Status in README: **Phase 1 – Business Understanding complete** (charter, requirements, stakeholders, KPIs); Phase 2 next. Repo `supply-chain-intelligence-platform` — label as "in progress / case study".

### Analytics & BI
- **Digital Payments & Fraud Risk Analytics System** — Python synthetic transaction generator, PostgreSQL, SQL analytics, DAX, Power BI dashboards; payment ops, fraud detection, merchant performance. Repo `digital-payments-fraud-risk-analytics-system` (Python, 1 star). **From résumé:** analyzed 100,000+ synthetic digital payment transactions in PostgreSQL; SQL analysis of payment performance, fraud trends, merchant performance, customer behaviour vs business KPIs; **4 interactive Power BI dashboards** with DAX tracking transaction volume, payment success rate, fraud exposure, latency, merchant revenues; insights on dominant payment methods, fraud-prone regions, payment failures, high-value merchants.
- **Credit Risk Analytics** — "End-to-end Credit Risk Analytics | Data Generation | Data Modeling | Data Engineering | SQL Analysis | Power BI" (Python). Repo `Credit-Risk-Analytics`.
- **Vrinda Store Sales Analysis** — Microsoft Excel dashboard (pivot tables/charts, slicers, KPIs: sales by gender, age, state, channel, order status). Repo `Vrinda-Store-Sales-Analysis` (1 star). **From résumé:** cleaned/transformed raw retail sales data with Excel formulas + Pivot Tables; dynamic KPI cards + Pivot Charts/Slicers for monthly sales, order status, top states, channel performance; insights on top channels, customer segments, regional trends.
- **Global Data Science Job Tracker** — Excel dashboard on global data science job postings (salary trends, employment type, work setting, country distribution). Repo `Global-Data-Science-Job-Tracker` (1 star). **From résumé:** cleaned raw job-market data with formulas + Pivot Tables; dynamic KPI cards, Pivot Charts, Slicers for real-time filtering; analyzed salary distributions, job demand, hiring platforms, country-wise opportunities.
- **Nifty 50 Stock Market Analysis Dashboard** — Streamlit + Plotly app: dataset picker, preview, missing-value check, descriptive stats, close price & volume charts, correlation heatmap, custom column chart builder. Repo `data-analysis-project` (Python, 1 star).
- **JPMorgan Quantitative Research Simulation** — see Certification above (Jupyter Notebook).

### Other builds
- **AI-Powered Application Firewall** — Node.js/Express, EJS + Tailwind, MongoDB, Python agent (psutil/socket/requests), scikit-learn anomaly detection; per-app firewall policies, real-time traffic monitoring, centralized web console, Windows support. Repo `AI-based-Firewall` (EJS, 1 star).
- **Random Video Chat Platform** — TypeScript, Express, Socket.io, WebRTC; random matchmaking, moderated chat, report/IP ban, admin dashboard, Redis adapter optional, cluster-ready. Repo `project-` (CSS tag; actually TS).
- **Comic Website Homepage** — HTML; live at https://comic-web-three.vercel.app. Repo `comic_website_homepage` (1 star).

### Learning repositories (mention as "continuous learning", not flagship)
- `data-structures-and-algorithms` — C++ DSA solutions & notes with progress dashboard (active Aug–Nov 2026)
- `system-design-data-engineering` — system design / data engineering notes, architectures, case studies
- `Data_Engineering_Prepration` — data engineering roadmap (active Dec 2026)
- `analyst-case-study-playbook` — analyst/business/product/risk case-study playbook
- `sql_practice_problem` — SQL practice (active Dec 2026)

### Existing portfolio repo (NOT to be reused as code)
- `portfolio` — Next.js 16 / React 19 / Tailwind v4 / shadcn site with animated character hero; user says it is "corrupt" and wants a **new** portfolio. Site config references lakhanpal.dev. Do not copy its code.

---

## 3. Design history & decisions

### Tools/environment
- Windows, PowerShell, Node v20.20.2, npm 10.8.2, Chrome + Edge installed, no GitHub CLI, no git repo in `F:\workshop\portflio` yet.
- AI image generation (`generate_image`) **failed — OpenCode API balance empty**. Design images are rendered from local HTML/CSS/SVG mockups via headless Chrome (`--headless=new --screenshot=... --virtual-time-budget=8000`) at 1600px width. Chrome profile temp dir `.chrome-prof` is deleted after use.

### Concepts generated (all in `design/`)
1. **Quiet Data — Gold Edition** (`design/01…04-*.png`, `design/UI-UX-DESIGN.md`): obsidian `#0B0C10` + ivory + champagne gold `#D4AF6A`. Archived.
2. **Noir & Rouge — Red Edition** (`design/red-edition/`): black `#08080A` + paper `#F5F3EF` + signal red `#E0262D`, sharp corners, dark/light rhythm. Archived.
3. **Sage & Stone — Sage Edition** (`design/sage-edition/`): **✅ APPROVED by user (2026-12-27)** after user shared a "SAGE GREEN BRAND PALETTE — Natural · Calm · Balanced" reference image.

### ✅ Approved UI/UX — "Sage & Stone"
- **Concept:** organic, calm, quietly luxurious editorial. Warm sand paper base, sage-green arch artwork, deep olive typography, terracotta clay accents.
- **Palette:** sand `#EFE8DB` (60%) · cream `#F8F4EC` / card `#FBF8F2` · sage `#8C9A7B` / deep `#5C7050` / dark `#3F4E37` (30%) · olive ink `#36412F` / `#4A5642` · clay `#B08968` / clay-deep `#8A6243` (10%) · muted `#5F6757` · hairline `rgba(54,65,47,.16)`.
- **Type:** Cormorant Garamond 500–600 + italic (display; italic lines use clay gradient `#B08968 → #7E5A3D`); Manrope 400–800 (body/UI/labels, overlines 800 uppercase 0.26em tracking); serif numerals for stats.
- **Motifs:** arch shape, circles/pebbles, paper grain, blurred leaf shadows, olive branch with terracotta "berries" + dashed rings as data nodes.
- **Hero copy:** eyebrow "Data Engineer & Analyst"; H1 "Lakhanpal"; tagline "turning raw data into quiet advantage."; bio "B.Tech CSE student crafting reliable data pipelines, analytics-ready datasets and decision-grade dashboards with Python, SQL and modern cloud tooling."; CTAs "View Selected Work" (olive button) + "Download Résumé" (ghost); availability "Open to Data Engineering & Analytics internships"; fig "Fig. 01 — Data, in balance"; art chip "Ingest → Transform → Serve"; stats "20+ Projects on GitHub", "04 Domains · DE · BI · ML · Web", "2027 Expected Graduation".
- **Work section:** eyebrow "Selected Work — 03"; H2 "Projects, crafted with *intent.*"; filters All / Data Engineering / Analytics & BI / Quant & ML / Builds; 4 featured cards:
  1. Sentinel — Fraud & AML Intelligence (Flagship) — FastAPI, Kafka, PostgreSQL, scikit-learn, Next.js
  2. Uber Data Engineering Platform — Azure Data Factory, Databricks, PySpark, Delta Lake
  3. Digital Payments Fraud Analytics — Python, PostgreSQL, SQL, Power BI, DAX
  4. End-to-End Banking Data Pipeline — Debezium, Kafka, MinIO, Docker Compose
  - "More in the vault": Stock Market Pipeline · Supply Chain Intelligence · Credit Risk · JPMorgan Quant → 05–12.
- **Mobile:** 390×844; hero tagline variant "data, in natural order."; full-width pill CTAs; stacked cards; arch backdrop with clay disc.
- **Design files:** `design/sage-edition/01-hero-desktop.png`, `02-work-desktop.png`, `03-mobile.png`, `04-hero-artwork.png`, `DESIGN.md`, sources in `design/sage-edition/src/` (`hero-art.svg`, `leaf-shadows.svg`, `gen-art-sage.mjs`, page HTMLs).

---

## 4. Decision log
- 2026-12-27 — User: wants a **new** portfolio (old repo "corrupt"). Project folder empty.
- 2026-12-27 — Analyzed GitHub `lakhanpal-learns`; facts recorded above.
- 2026-12-27 — AI image gen unavailable (empty balance) → switched to local HTML/SVG → headless Chrome PNG pipeline.
- 2026-12-27 — Gold concept presented (liked), Red concept requested & presented, Sage concept requested from reference image & presented.
- 2026-12-27 — **Sage & Stone approved as the UI/UX direction.**
- 2026-12-27 — User mandated 3 maintained files: `instruction.md`, `memory.md`, `context.md`. Created.
- 2026-12-27 — **Pages & features agreed (user answers):**
  - **Every project gets a full case-study page** (all 14 portfolio projects; learning repos stay as "continuous learning" mentions, not case studies).
  - **Stack:** fastest/simplest/easiest to deploy → **React + Vite + TypeScript + Tailwind CSS** (static SPA, Vercel-ready with `vercel.json` SPA rewrites; react-router-dom for routes).
  - **Résumé:** user has a PDF → file must be supplied by user (not yet in project folder; will live at `public/resume.pdf`).
  - **Contact:** email button (`mailto:`) + copy-email button; **show both phone and email** publicly. No form backend.
  - **Deploy target:** Vercel.
  - **Profile photo:** not provided → stick to art/monogram only (as in approved mockups).
  - **Pages:** Home (single scroll: Hero → About → Expertise → Selected Work → More Projects → Journey → Contact) + `/work/:slug` case-study pages + 404.
  - **Next:** user supplies résumé PDF → scaffold project → build → verify → deploy config.
- 2026-12-27 — **User supplied TWO résumés (Data Engineering + Data Analyst) and said "show both portfolio"** → site must offer **both résumés** (Data Engineering & Data Analyst). Facts extracted via pypdf and added above. Résumé UX plan: hero/nav "Résumé" control opens a small Sage & Stone menu with the two options; Contact section lists both download links explicitly. Awaiting "go" to scaffold.
- 2026-12-27 — **User said "go"** → scaffolded and built the full site in `F:\workshop\portflio` (Vite + React 19 + TS + Tailwind v4 + react-router-dom); `npm run build` passes; visual + functional QA done with Playwright (see §5). Not deployed yet.

---

## 5. Build record (2026-12-27)

### Stack & config
- React 19 + Vite 8 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + react-router-dom. Typeface loading via Google Fonts `<link>` in `index.html`; no extra runtime deps.
- `vercel.json`: SPA rewrite `/(.*)` → `/index.html` (static build output `dist/`).
- Routes: `/` (Home, single scroll), `/work/:slug` (14 case-study pages), `*` → 404. `ScrollManager` handles hash scrolling (incl. when clicking the same `/#work` link again via `location.key`).
- SEO assets: `public/favicon.svg`, `public/og-image.png` (1200×630 screenshot of the hero), `public/robots.txt`; per-page `document.title` via `useEffect` (case study pages + 404).
- Public assets: `public/art/hero-art.svg`, `public/art/leaf-shadows.svg`, `public/resume/Lakhanpal-Data-Engineering-Resume.pdf`, `public/resume/Lakhanpal-Data-Analyst-Resume.pdf`.

### Source map (all under `src/`)
- `index.css` — Tailwind v4 `@theme` tokens (sand/cream/card/olive/sage/clay/muted/hairline) + component classes (`eyebrow`, `btn-olive/ghost/cream/ghost-light`, `chip`, `tag`, `cover-*`, `band-*`, `home-stage`, `reveal`, `marquee`, `sway`, `pulse-dot`, grain) + reduced-motion handling.
- `data/profile.ts` — contact, `resumes` (both PDFs), stats, skill groups, `alsoWorkedWith`, tool marquee, journey, about facts, continuous learning.
- `data/projects.ts` — all 14 projects with full case-study content, categories, `featuredProjects` (4), `moreProjects` (10), `getProject`, `getAdjacentProjects`.
- `components/`: `Icons`, `Reveal`, `ProjectArt` (line-art covers for all 14), `ProjectCard` (`FeaturedCard` + `CompactCard`), `ResumeMenu` (both PDFs; `icon` prop `doc|download|none`), `Nav` (fixed header, scroll progress, scroll-spy, mobile sheet, compact Résumé pill), `ScrollManager`, `CopyButton` (clipboard + fallback, status text), `Footer`.
- `components/home/`: `Hero`, `About`, `Expertise`, `Work`, `Journey`, `Contact`.
- `pages/`: `Home`, `CaseStudy`, `NotFound`; `App.tsx`, `main.tsx`.

### Implemented behavior worth remembering
- **Work filter:** filter chips filter BOTH featured and More Projects lists; per-category counts in chips; when the active category has 0 featured cards (Quant & ML, Builds) a dashed notice + "Show all" replaces the featured grid and the matches appear under More Projects; `aria-live` count line ("10 more case studies" / "NN <Category> · NN of 14 shown").
- **Résumé UX:** Nav "Résumé" pill (desktop) + Hero "Download Résumé" ghost button + mobile menu sheet + two résumé cards in Contact; all links carry `download`.
- **Case study:** sand header band (back link `to="/#work"`, badges, title, tagline, summary, GitHub/demo buttons, large cover with art + outlined index) → body `#F7F3EB`; aside (Tech stack, Details, Links) first on mobile (`order-1 lg:order-2`, sticky `lg:top-24`); article sections 01 Overview (+ pull quote), 02 The problem, 03 Approach, 04 Highlights, 05 Learnings, 06 Honest notes (if `limitations`) + closing CTA card; prev/next nav; "Back to all projects". Only comic website has a live demo link.
- **Contact:** email card (`mailto:` + copy) and phone card (`tel:+917889023866` + copy); LinkedIn/GitHub cards (under CTA copy on desktop, below the cards on mobile).
- **Copy fixes made during QA:** Nav "Portfolio — 2026" no-wrap; Résumé dropdown widened to 318px; About arch card: location strip simplified to "Punjab · India" on small screens and CGPA badge moved outside the arch wrapper so it is never clipped; Work more-label counts the filtered list; removed sidebar "Open to internships" card from case study aside (kept closing CTA); hero stats gutter `lg:mr-10/pr-10 xl:mr/pr-[58px]` and "Scroll to explore" only at `xl+` (fixed 1024/1280 spacing); `ScrollManager` depends on `location.key`.

### QA record (Playwright, 2026-12-27)
- `playwright-core` is installed ONLY in temp dir `C:\Users\I Love My INDIA\AppData\Local\Temp\opencode\pw` (not a project dependency); scripts `shot.mjs`, `verify.mjs`, `final.mjs`, `og.mjs` live there; screenshots in `...\Temp\opencode\shots`.
- `verify.mjs` final run: **PASS 70 / FAIL 0 / ERRORS 0** — filter counts for All/DE/Analytics/Quant/Builds; all 14 case-study slugs render (h1, title, ≥5 sections); unknown slug → 404; nav `/#work` from a case study & re-click; résumé menu has both PDFs with `download` and both return HTTP 200 `application/pdf`; copy email/phone to clipboard + live-region status; `mailto:`/`tel:`/social hrefs; mobile menu navigation; no horizontal overflow at 360/390/768/1024/1280/1440/1920 on `/`, `/work/sentinel`, `/work/comic-website`, `/nope`.
- Visual QA done on desktop (1600×1000), 1024/1280/768 heroes and real mobile emulation (390×844, `isMobile: true`): all key home sections, menu sheet, case studies (desktop Sentinel mid, mobile Sentinel top, mobile Comic top), résumé dropdown, Quant filter state, 404, contact bottom, og-image.
- Note: raw Chrome CLI `--window-size=390` screenshots are unreliable (desktop UA min-width) — always use Playwright mobile emulation for mobile QA.
- QA cleaned up: `.chrome-prof` removed; preview server stopped when QA finished (`npm run dev` / `npm run preview` to view locally).
