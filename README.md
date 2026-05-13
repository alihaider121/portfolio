# Ali Haider — Personal Portfolio

A modern, dark-themed developer portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. Designed for a senior SDET / QA engineering brand.

## Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS 3 with custom design tokens (emerald accent + slate base)
- **Motion:** Framer Motion (scroll-reveal animations)
- **Icons:** lucide-react
- **Fonts:** Inter (body) + JetBrains Mono (mono accents) via `next/font`

## Sections

1. **Hero** — name, role, tagline, social CTAs, initials avatar
2. **About** — narrative + stats grid (years, regression-time-saved, etc.)
3. **Experience** — vertical timeline (Stewart → Techlogix → EMPG/Dubizzle)
4. **Projects** — three featured case-study cards (Forum Sentry, Jarvis, PropOne)
5. **Skills** — categorized toolbox (Automation, API/Perf, Languages, DBs, DevOps, Test Mgmt)
6. **Credentials** — education + certifications (ISTQB, Cypress, SQL)
7. **Contact** — email CTA + social tiles
8. **Footer**

## Getting Started

```powershell
# 1. Install dependencies
cd C:\Users\AHaider2\portfolio
npm install

# 2. Drop your resume PDF into /public so the Download button works
Copy-Item "C:\path\to\Ali_haider_SQA1.pdf" .\public\resume.pdf

# 3. Run the dev server
npm run dev
# → open http://localhost:3000
```

## Customizing Content

All copy, links, and data live in a single file:

```
src/data/profile.ts
```

Edit job entries, projects, skills, stats, and links there — every component reads from it.

## Deploying to Vercel

1. Push this folder to a new GitHub repo:
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/alihaider121/portfolio.git
   git push -u origin main
   ```
2. Go to **vercel.com → New Project → Import** your repo.
3. Vercel auto-detects Next.js. Hit **Deploy**. Done — you get a `*.vercel.app` URL in ~60 seconds.
4. To use a custom domain (e.g. `alihaider.dev`), buy one on Namecheap/Porkbun, then add it under **Project Settings → Domains**.

## Project Structure

```
portfolio/
├── public/
│   └── resume.pdf          ← drop your CV here
├── src/
│   ├── app/
│   │   ├── layout.tsx      ← root layout, metadata, fonts
│   │   ├── page.tsx        ← assembles all sections
│   │   └── globals.css     ← Tailwind layers + theme tokens
│   ├── components/         ← one file per section
│   └── data/
│       └── profile.ts      ← single source of truth for content
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## Design Tokens

| Token       | Value     | Purpose                  |
| ----------- | --------- | ------------------------ |
| `bg`        | `#0B0F19` | Page background          |
| `surface`   | `#11161F` | Card background          |
| `elevated`  | `#161C28` | Chips, raised surfaces   |
| `line`      | `#1F2937` | Borders, dividers        |
| `muted`     | `#94A3B8` | Body copy, secondary     |
| `accent`    | `#10B981` | Emerald — "tests passing"|

Swap `accent` in `tailwind.config.ts` if you ever want a different vibe (cyan `#22D3EE`, violet `#8B5CF6`, etc.).
