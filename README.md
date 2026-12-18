# Huỳnh Công Ý — Software Engineering Portfolio

Personal portfolio showcasing full-stack software engineering projects, case studies, work experience, and technical toolkit.

## Live Demo

[View Portfolio](https://huynhcongy-portfolio.vercel.app/)

## About & Experience

I am a Software Engineering graduate at **Industrial University of Ho Chi Minh City (IUH)** (completed all coursework, awaiting graduation) and a **Gemini Certified Student - University** (Google for Education).

Previously interned as a **Software Engineering Intern** at **F5 Online Trading Technology Co., Ltd.** working on the **idi EV Ride-Hailing Ecosystem** (Sep 2026 – Dec 2026), contributing to ride booking/trip lifecycle flows, iKM prepaid wallet and SePay QR payments, and progressive fare configuration across NestJS, TypeScript, Prisma, PostgreSQL, Redis, Next.js, and Flutter.

Currently open to **Fresher** and **Junior** Software Engineering, Backend, or Full-Stack opportunities in Ho Chi Minh City or remote.

## Featured Projects

### GreyTest (`/projects/greytest`)

Grey-box AI QA Agent platform for Java Spring Boot projects combining JavaParser AST static analysis, Human-in-the-Loop LLM pipelines, isolated Docker sandbox verification, and Service-level JaCoCo coverage.

- **Highlights:** 100% Requirement Coverage, 91.7%–98.4% test pass rate, and 92.2%–98.6% mutation score across 5 Spring Boot benchmark projects; 2,988 passing automated test runs.
- **Tech Stack:** Java 17, Spring Boot 3, React 18, TypeScript, PostgreSQL, Flyway, JavaParser, Docker Sandbox, AWS (EC2, ECR, SSM), Caddy, JUnit 5, Vitest.

[Live App](https://kltn-greytest.duckdns.org) · [Frontend Repository](https://github.com/congy1344/KLTN_26_27_GreyTest_FE) · [Backend Repository](https://github.com/congy1344/KLTN_26_27_GreyTest_BE)

### TechNest (`/projects/technest`)

High-concurrency tech e-commerce platform featuring a two-layer Redis Lua + PostgreSQL flash-sale defense, real-time SSE stock updates, accent-insensitive Vietnamese full-text search, VNPay sandbox payments, and admin analytics.

- **Highlights:** k6 500-VU / 100-slot rush benchmark cut median latency by 81.8% (`730.45ms` to `132.64ms`) with 0 oversells and 0 5xx; 282 automated CI tests (146 Testcontainers, 133 Vitest, 3 Playwright E2E).
- **Tech Stack:** Java 21, Spring Boot 4, Next.js 16, TypeScript, PostgreSQL 16, Redis 7, Flyway, OpenAPI, Prometheus & Grafana, Testcontainers, Vitest, Playwright, k6, Docker.

[Live App](https://tech-nest-beige.vercel.app/) · [GitHub Repository](https://github.com/congy1344/TechNest)

### JobRadar VN (`/projects/jobradar-vn`)

IT job aggregator, semantic CV matcher, and MCP server aggregating Vietnamese intern, fresher, and junior IT jobs from 5 job boards with Haversine distance filtering, PostgreSQL + `pgvector` HNSW semantic CV ranking, cached LLM coaching (Claude & Gemini with 503 fallback), and a standalone TypeScript stdio MCP server (`search_jobs`, `match_cv`).

- **Highlights:** 11 REST endpoints, 5 Flyway migrations, and 43 automated tests (JUnit 5/Testcontainers, MCP, Playwright E2E) in GitHub Actions CI.
- **Tech Stack:** Java 21, Spring Boot 3, Next.js, TypeScript, PostgreSQL, pgvector, Jsoup, MCP SDK, Playwright, Testcontainers, Docker.

[Live App](https://job-radar-three-olive.vercel.app/) · [GitHub Repository](https://github.com/congy1344/JobRadar)

> **Note on live demos:** TechNest and JobRadar VN run their backends on Render Free (which sleeps after 15 minutes of inactivity). The first request may take 30–60 seconds to wake up.

## Portfolio Features

- **Obsidian split-pane dark layout** with a sticky desktop navigation rail and responsive mobile header
- **Bilingual EN / VI toggle** persisted via `localStorage` across routes
- **Statically generated case studies** (`/projects/[slug]`) with quick facts and interactive multi-screen screenshot galleries (keyboard arrow navigation + thumbnail tabs)
- **Global Quick Menu** (command palette) opened via the Quick Menu trigger button to jump to sections, case studies, resume PDF, email copy, GitHub, or LinkedIn
- **One-click email copy** and **ATS-friendly PDF resume download** (`public/resume.pdf`)
- **Accessible navigation** (skip link, semantic landmarks) and reduced-motion support

## Tech Stack (Portfolio Site)

- **Framework:** Next.js (App Router) & React
- **Language:** TypeScript
- **Styling & Fonts:** Tailwind CSS (`@tailwindcss/postcss`), Geist & Geist Mono (`next/font/google`)
- **UI & Motion:** Motion (`motion`), Phosphor Icons (`@phosphor-icons/react`)
- **Hosting:** Vercel

## Project Structure

```text
.
├── app/                   # Next.js App Router pages, layout, global styles, metadata
├── components/            # Split-pane layout, case study gallery, quick menu, language provider
├── data/
│   └── portfolio.ts       # Bilingual (EN/VI) profile, experience, skills, and project case studies
├── public/
│   ├── projects/          # Project screenshots used in showcase cards and case study galleries
│   └── resume.pdf         # Served CV PDF
└── resume/                # Role-targeted CV source files (Markdown, HTML, PDF)
```

## Run Locally

```bash
git clone https://github.com/congy1344/huynhcongy-portfolio.git
cd huynhcongy-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Lint

```bash
npm run lint
npm run build
npm start
```

The project does not require runtime environment variables. The downloadable resume is served from `public/resume.pdf`.

## Deploy on Vercel

Import [congy1344/huynhcongy-portfolio](https://github.com/congy1344/huynhcongy-portfolio) into Vercel with these defaults:

- **Framework preset:** Next.js
- **Root directory:** `.`
- **Build command:** `npm run build`
- **Output directory:** default

Every push to `main` triggers a new Vercel deployment.

## Contact

- **Portfolio:** [https://huynhcongy-portfolio.vercel.app/](https://huynhcongy-portfolio.vercel.app/)
- **LinkedIn:** [https://www.linkedin.com/in/huynh-cong-y](https://www.linkedin.com/in/huynh-cong-y)
- **GitHub:** [https://github.com/congy1344](https://github.com/congy1344)
- **Email:** huynhcongy2004@gmail.com
