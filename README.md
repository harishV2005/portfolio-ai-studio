# Harish V — Software Developer Portfolio

Personal developer portfolio and interactive engineering archive for **Harish V**, built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Overview

- **Editorial Portfolio View**: Hero introduction, selected interactive project workbenches, internship experience, about & editorial strengths, interactive orbital tech stack & filterable skill index, milestones, education, certifications, and contact links.
- **Engineering Archive View (`#explore`)**: Searchable, filterable, and sortable index of full-stack, AI, algorithmic, and internship projects with detailed specification modals.
- **Interactive Workbenches**:
  - **AgriSeva AI**: Multi-agent agricultural workflow preview localized in English, Hindi, and Tamil (`Sample data — demo preview`).
  - **Calculus Hub**: Q&A thread preview with real LaTeX equation rendering via **KaTeX**, interactive symbol picker, upvote toggle, and multilingual titles.
  - **TraceLab**: Bubble Sort execution visualizer animated with **Motion** layout transitions, variable tracking, and Java / C++ / Python code snippets.
- **Accessibility & Theme**:
  - Pre-paint light/dark mode initialization honoring `localStorage` and `prefers-color-scheme`.
  - Browser history (`pushState` / `popstate` / `hashchange`) support for deep links and Back/Forward navigation.
  - Accessible specification modal with body scroll lock, focus trap, and focus restoration.
  - IntersectionObserver-paused orbital animation and `prefers-reduced-motion` support.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **UI & Visualization**: Lucide React, Motion (`motion/react`), KaTeX
- **Typography**: Space Grotesk, DM Sans, IBM Plex Mono

## Project Structure

```text
├── public/
│   ├── assets/
│   │   └── portrait.jpg          # Hero portrait image
│   ├── resume/
│   │   └── Harish_V_Resume.pdf   # Downloadable resume PDF
│   ├── favicon.svg               # Monogram SVG favicon
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── sections/             # Hero, Projects, Experience, About/Skills, Contact
│   │   ├── ExploreArchiveView.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── PortfolioView.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetailModal.tsx
│   │   ├── ProjectWorkbenches.tsx
│   │   ├── TechLogo.tsx
│   │   └── TechOrbitShowcase.tsx
│   ├── data/
│   │   └── portfolio.ts          # Projects, experience, milestones, certifications, constants
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── index.html
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Type-check with TypeScript
npm run lint

# Create production build in dist/
npm run build

# Preview production build
npm run preview
```

## Customization & Pre-Deploy Checklist

- **Portrait Photo**: Replace `public/assets/portrait.jpg` if you want to update your hero portrait.
- **Resume PDF**: Replace `public/resume/Harish_V_Resume.pdf` whenever updating your resume.
- **Social Share Image**: Add a `1200x630` OpenGraph image at `public/og-image.png`.
- **Domain URLs**: Replace `https://harish-v.dev` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your live production domain.
- **Location & Availability**: Edit `LOCATION` and `AVAILABILITY` in `src/data/portfolio.ts`.
- **Design Reference Folder**: Optionally remove `design/` once no longer needed for layout reference.
