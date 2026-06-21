# पर्यावरण संरक्षण मिशन (PSM)

A professional, government-style Hindi environmental mission website built with React + Vite frontend and Express backend.

**Operated by:** बेरोजगार कल्याण फाउंडेशन (Reg. 17/2025)
**Founder:** रेवती रमण पाण्डेय | 9451679207

---

## Features

- Full Hindi (Devanagari) language interface
- Green, white & saffron government portal theme
- 7 complete pages: Home, About, Mission, Farmer Program, Gallery, Registration, Contact
- Multi-level online registration (National / State / District / Block) with PostgreSQL storage
- Interactive Farmer Income Calculator
- Photo gallery with lightbox
- Contact form with database storage
- Animated counters, smooth transitions
- Fully responsive (mobile, tablet, desktop)
- REST API with OpenAPI spec

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, stats, objectives, benefits |
| `/about` | About — founder, org structure |
| `/mission` | Mission — 18 work activities, awareness topics |
| `/farmer` | Farmer Prosperity — tree data, income calculator |
| `/gallery` | Gallery — plantation photos with lightbox |
| `/register` | Registration — multi-level form with DB |
| `/contact` | Contact — WhatsApp, call, contact form |

---

## Tech Stack

- **Frontend:** React 19, Vite 7, TypeScript, Tailwind CSS, Framer Motion, Wouter
- **Backend:** Node.js 24, Express 5, TypeScript
- **Database:** PostgreSQL + Drizzle ORM
- **API:** OpenAPI 3.1 spec, Orval codegen (React Query hooks + Zod schemas)
- **Monorepo:** pnpm workspaces

---

## Project Structure

```
├── artifacts/
│   ├── psm-website/       # React + Vite frontend
│   └── api-server/        # Express API backend
├── lib/
│   ├── api-spec/          # OpenAPI specification (source of truth)
│   ├── api-client-react/  # Generated React Query hooks
│   ├── api-zod/           # Generated Zod validation schemas
│   └── db/                # Drizzle ORM schema + client
├── scripts/               # Utility scripts
├── pnpm-workspace.yaml
└── package.json
```

---

## Local Development

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL database

### Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL

# 3. Push database schema
pnpm --filter @workspace/db run push

# 4. Start the API server (port 8080)
pnpm --filter @workspace/api-server run dev

# 5. Start the frontend (another terminal)
pnpm --filter @workspace/psm-website run dev
```

The frontend will be at http://localhost:5173 and the API at http://localhost:8080.

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Express session secret |
| `PORT` | API server port (default: 8080) |

---

## Database Commands

```bash
# Push schema changes to database
pnpm --filter @workspace/db run push

# Generate & run migrations
pnpm --filter @workspace/db run generate
pnpm --filter @workspace/db run migrate
```

---

## API Codegen

After editing `lib/api-spec/openapi.yaml`:

```bash
pnpm --filter @workspace/api-spec run codegen
```

---

## Deployment

### Vercel (Frontend only)
See `vercel.json` — deploy `artifacts/psm-website` as a static Vite app.
Set the API server separately (Railway, Render, etc.) and update the `VITE_API_BASE_URL` env var.

### Netlify (Frontend only)
See `netlify.toml` — same approach as Vercel.

### Full Stack (Recommended)
Deploy backend on **Railway** or **Render** with PostgreSQL.
Deploy frontend on **Vercel** or **Netlify** pointing to the backend URL.

---

## Contact

**रेवती रमण पाण्डेय** — Founder, PSM
📞 9451679207
WhatsApp: https://wa.me/919451679207
