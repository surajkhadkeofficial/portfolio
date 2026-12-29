# Suraj Khadke — 3D Portfolio Website

Interactive 3D developer portfolio built with **React**, **TypeScript**, **Three.js / WebGL**, **GSAP**, and **Vite** for **Suraj Khadke** — *Student | AI/ML Engineer | Developer | Entrepreneur*.

## Highlights

- **3D / WebGL hero character** powered by Three.js
- **Updated AI & Automation stack** featuring **AI Automations**, **Claude**, **Codex**, and **Antigravity** alongside core CS foundations (**Python**, **C**, **Java**, **Algorithms**, **Data Structures**, **Discrete Math**, and **AI/ML fundamentals**)
- Smooth scroll & reveal animations with **GSAP** and **Lenis**
- Interactive `/myworks` showcase grid and `/play` chess + AI chat page
- Responsive desktop and mobile layouts (using Suraj's portrait on mobile and in `/play`)

## Getting Started

```bash
npm install
npm run dev
npm run build
```

## Personalizing Links & Projects

All personal profile data lives in [`src/config.ts`](./src/config.ts). Update these fields when you're ready to publish your live links:

- `social.email` and `contact.email` — your email address
- `social.github` and `contact.github` — your GitHub username and URL
- `contact.linkedin`, `contact.twitter`, `contact.facebook`, `contact.instagram` — your social profile URLs
- `contact.resume` — URL or path (e.g. `/resume.pdf`) to your resume PDF
- `projects` — replace or add links (`link`) and screenshots for your live repositories

Empty contact/social fields are safely hidden in the UI so no broken or placeholder links appear.

## Deployment

Same repo deploys to either **Vercel** or **Cloudflare Workers/Pages**:

| | Vercel | Cloudflare |
|---|---|---|
| Build command | `npm run build` | `npm run build` |
| Output directory | `dist` | `dist` |
| Chat API (`/api/chat`) | `api/chat.js` | `functions/api/chat.js` (via `worker/index.js`) |
| Env variable | `GROQ_API_KEY` | `GROQ_API_KEY` |

For `/play` chat responses, set `GROQ_API_KEY` in your host environment (never commit real API keys).
