# HomeSphere AI

**The Future of Smart Property Discovery.**

HomeSphere AI is a premium real estate platform built with a modern React + TypeScript frontend and an Express + Prisma backend. It combines advanced search, AI-driven property insights, investment scoring, commute planning, and a sleek dashboard experience.

## Features

- Premium landing experience with animated hero and featured property previews
- Advanced property search with filters, dynamic cards, and map preview
- Property detail pages with investment & lifestyle scores, mortgage estimator, and AI summaries
- Saved favorites, recently viewed flows, and protected user routes
- Auth system with JWT, register/login, protected pages, and token persistence
- Scalable REST API with Express, Prisma ORM, PostgreSQL-ready schema, and modular route design
- Tailwind CSS, Framer Motion, React Query, React Hook Form, Zod validation, and responsive layouts
- Production architecture with clean folder structure, reusable components, and route-level code splitting

## Architecture

- `frontend/`: Vite React app with Tailwind CSS and demo UI flows
- `backend/`: Express API server with Prisma ORM and JWT auth
- `prisma/`: Database schema and relations for PostgreSQL

## Installation

1. Clone the repo
2. Install dependencies:
   - `npm install`
3. Create environment files
   - `backend/.env` from `backend/.env.example`
   - `frontend/.env` from `frontend/.env.example`
4. Start development servers:
   - `npm run dev` (starts the frontend first, then starts the backend once the frontend is ready)
   - or `npm run dev:all`
   - or start individually with `npm run dev:frontend` and `npm run dev:backend`

## Deployment

- Frontend: GitHub Pages, deployed by the `Deploy frontend to GitHub Pages` workflow.
- Backend: The API needs a separate host, such as Render; GitHub Pages only serves the frontend.
- Database: Supabase PostgreSQL.

To enable deployment, set the repository's Pages source to **GitHub Actions** in **Settings → Pages**. The frontend is available at `https://talalazeem.github.io/home-sphere/` after the workflow succeeds. API-dependent features require a deployed backend and a `VITE_API_BASE_URL` build variable.

## Folder structure

- `frontend/src/components`
- `frontend/src/pages`
- `frontend/src/hooks`
- `backend/src/controllers`
- `backend/src/routes`
- `backend/prisma`

## Future improvements

- Google Maps / Mapbox integration with live neighborhood explorer
- Cloudinary upload support for property images
- Real booking calendar and reservation workflows
- AI assistant chat with GPT-powered experience
- Admin dashboard analytics and property management tools
