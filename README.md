# Lakhanpal — Portfolio

Personal portfolio website for **Lakhanpal** (Data Engineer & Analyst), showcasing selected data engineering, BI, machine learning, and web projects with dedicated case studies and downloadable resumes.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Routing:** React Router v7 (`/` home, `/work/:slug` case studies)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Build Tool:** Vite 8
- **Deployment:** Vercel (SPA rewrite configured in `vercel.json`)

## Project Structure

```text
.
├── public/
│   ├── art/                 # SVG artwork assets
│   ├── resume/              # Data Engineering & Data Analyst PDF resumes
│   ├── favicon.svg
│   ├── og-image.png
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── home/            # Hero, Work, Expertise, Journey, About, Contact
│   │   └── ...              # Nav, Footer, ProjectCard, ResumeMenu, Reveal, etc.
│   ├── data/
│   │   ├── profile.ts       # Profile info, skills, stats, and resume links
│   │   └── projects.ts      # Featured project & case study data
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── CaseStudy.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── design/                  # UI/UX design specs and visual references
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Development

Start the local Vite development server:

```bash
npm run dev
```

### Production Build

Type-check with TypeScript and build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

This repository includes `vercel.json` configured to rewrite all routes to `/index.html` for client-side routing. Connect the repository to [Vercel](https://vercel.com/) with:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## Contact

- **Email:** lakhanpal302004@gmail.com
- **LinkedIn:** [linkedin.com/in/Lakhanpal](https://linkedin.com/in/Lakhanpal)
- **GitHub:** [github.com/lakhanpal-learns](https://github.com/lakhanpal-learns)
