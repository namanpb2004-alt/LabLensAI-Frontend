# PaperLens AI — Frontend

PaperLens AI is the React + Vite frontend for a lab report intelligence app. It provides a polished dashboard, secure auth flow, report upload and management, AI-backed report explanations, chat assistance, and trend analysis of repeated lab values.

## Key features

- Authentication flow with login/register and token-based session management
- Dashboard summary of report counts and flagged markers
- PDF/image report upload with drag-and-drop support
- Report listing with status, download, delete, and detail views
- Lab value breakdown with AI explanations for selected measurements
- Chat interface for asking questions about a specific report
- Trend analysis with sparklines for repeated lab values over time
- Vite-powered development workflow with optional backend proxy

## Project structure

- `src/main.tsx` — app entry, router, auth provider
- `src/App.tsx` — route definitions and auth guards
- `src/context/AuthContext.tsx` — login/register/logout + user refresh
- `src/lib/api.ts` — backend API client and TypeScript model types
- `src/pages/` — page-level UI for dashboard, reports, details, analysis
- `src/components/` — shared layout, badges, landing sections, and UI pieces
- `public/` — static assets

## Pages

- `/` — Dashboard
- `/reports` — Upload and view reports
- `/reports/:id` — Report detail with lab values, explanations, chat, download/delete
- `/analysis` — Trends and history across multiple reports
- `/login` — Login page
- `/register` — Registration page

## Getting started

### Requirements

- Node.js 18+ recommended
- Backend API for PaperLens AI running locally or remotely

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

By default, the frontend uses the Vite proxy at `/api` during development. To point to a remote backend, set `VITE_API_URL` in `.env` or `.env.local`.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Environment variables

Use `.env.example` as a guide.

- `VITE_API_URL` — full backend API URL for production or custom backend host.

If unset during development, the app will use `/api` and relies on a Vite proxy configuration in `vite.config.ts`.

## Notes

- Auth tokens are stored in `localStorage` under `lablens_token`
- API errors are surfaced through toast-style banners on pages
- Report uploads are sent as `FormData` with a file field

## Dependencies

- React 18
- React Router DOM 6
- Vite
- TypeScript

