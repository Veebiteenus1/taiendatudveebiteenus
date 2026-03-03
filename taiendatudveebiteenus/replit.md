# Veebisupport - Small Business Web

## Project Overview
A full-stack web application for Veebisupport, a small business web design service targeting Estonian small businesses. The site is built with React (frontend) and Express (backend), running together on port 5000.

## Architecture

- **Framework**: React 19 + Express 5
- **Build Tool**: Vite 7 with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + shadcn/ui
- **Routing**: Wouter (client-side)
- **State Management**: TanStack Query
- **ORM**: Drizzle ORM (with PostgreSQL support)
- **Auth**: Passport.js (local strategy)

## Project Structure

```
Veebisupport3/Veebisupport2/Small-Business-Web/
├── client/          # React frontend
│   ├── src/
│   │   ├── pages/   # Route pages (home, not-found)
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── hooks/   # Custom React hooks
│   │   └── lib/     # Utilities & query client
│   └── index.html
├── server/          # Express backend
│   ├── index.ts     # Server entry point (port 5000)
│   ├── routes.ts    # API routes
│   ├── storage.ts   # Data storage interface
│   ├── static.ts    # Static file serving
│   └── vite.ts      # Vite dev server integration
├── shared/
│   └── schema.ts    # Shared Drizzle schema
├── package.json
├── vite.config.ts   # Vite config (host: 0.0.0.0, allowedHosts: true)
└── tsconfig.json
```

## Running the Application

- **Dev**: `cd Veebisupport3/Veebisupport2/Small-Business-Web && npm run dev`
- **Build**: `npm run build`
- **Production**: `npm run start`

The dev server serves both API and frontend on port 5000 via Express + Vite middleware.

## Deployment

- Target: autoscale
- Build: `cd Veebisupport3/Veebisupport2/Small-Business-Web && npm run build`
- Run: `cd Veebisupport3/Veebisupport2/Small-Business-Web && npm run start`
