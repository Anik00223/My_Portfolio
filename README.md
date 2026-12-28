# Anik Das — Personal Portfolio

Cinematic, interactive editorial portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, **GSAP + ScrollTrigger**, **Framer Motion**, and **Lenis**.

## Features Implemented
- **Dual-polarity editorial design system** alternating deep midnight obsidian (`#07090F`) and warm archival off-white (`#F4F1EA`) with controlled cobalt & iris accents.
- **Interactive Hero** with real portrait framing, procedural Three.js neural lattice, toggleable **3D `AD` Monogram** sculpture, cycling role typography, 3 CTAs, and downloadable PDF resume.
- **Scroll-scrubbed Manifesto** (`GSAP ScrollTrigger`).
- **Signature 3D Portal Doorways** (`Artificial Intelligence`, `Research`, `Computer Vision`, `Product Development`) with layered scroll + hover `rotateY` perspective hinges linking straight into filtered project views.
- **Distinct Project Showcases (01–08)** with honest lifecycle labels:
  - **ClariMed AI** (AMRIT 2026 Oral Presentation): interactive ClariCheck 6-stage NLP workflow, illustrative Assamese & Bengali teach-back scenarios, exact evaluation metrics, and dedicated full-page case study at `/projects/clarimed-ai`.
  - **JeevanAI**: interactive Three.js translucent 3D human body representation + multilingual voice UI concept.
  - **WasteLens AI**: MobileNetV2 + TensorFlow.js interactive OOD rejection gate walkthrough.
  - **FitForge**: layered multi-agent architecture showcase (`React/Vite`, `Node.js/Express`, `PostgreSQL`, `Redis`, `Docker`, `Agno`, `Gemini 2.0 Flash`, `Render`).
  - **Priority Flagships**: **WasteLens AI** (`/projects/wastelens-ai`), **FitForge** (`/projects/fitforge`), and **DailyEarn AI** (`/projects/dailyearn`) — verified from local source repositories.
  - **Research Flagship**: **ClariMed AI** (`/projects/clarimed-ai`).
  - **Additional & Planned**: **JeevanAI**, **HealthMate** (editable Java), **Sentinel AI** (planned), and **Rehab AI** (planned).
- **Work Experience**: Company-only, confidentiality-safe entry for `Yaag Udyog Private Limited` (`AI/ML Intern`, `23 Jul 2026 – 12 Aug 2026`).
- **Apple-inspired Liquid Glass** scroll wave transitions + floating scroll-spy navigation bar + **Green Reaper** emerald pointer + preserved hanging brass pull-cord Day/Night switch.
- **Research & Achievements**: real AMRIT 2026 podium photo with lightbox, paper abstract preview, `Organizer | Google Gemini Student Sessions` (12 sessions across Jul–Oct 2026), Sunstone Builders national awards, LeetCode 100-day streak, and certifications.
- **About & Scroll-Drawn Vertical Timeline** (`2024 → Dec 2026`).
- **Interactive Technology Constellation** (no fake proficiency percentages).
- **Contact Section** with copy-email button, GitHub, LinkedIn, phone, PDF resume, working contact form (`mailto:` handoff), live IST clock, and back-to-top control.

## Edit Content Easily
All editable copy, contact details, projects, timeline items, research stats, and tech stack groups live in one file:
`src/data/portfolio.ts`

> **Verify Email**: Your prompt listed `dasa81211@gmail.com` while the uploaded resume PDF lists `dasa8211@gmail.com`. Update `SITE_PROFILE.email` in `src/data/portfolio.ts` (and the resume PDF if needed) once confirmed.

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:3000 in your browser.

## Production Build
```bash
npm run build
npm run start
```

## Deploy to Vercel
1. Push this directory to a GitHub repository.
2. Import the repository at https://vercel.com/new (framework auto-detected as Next.js).
3. Click **Deploy**.
