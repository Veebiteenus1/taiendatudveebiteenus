# Small Business Web (Veebisupport)

A small business website for "Veebisupport" — a web services company targeting small businesses in Estonia. The site is in Estonian.

## Architecture

This is a full-stack TypeScript project with:

- **Frontend**: React 19 + Vite + Tailwind CSS v4 + shadcn/ui components
- **Backend**: Express.js 5 server (serves both API and frontend via Vite middleware in development)
- **Database**: Drizzle ORM with PostgreSQL (schema defined, uses in-memory storage by default)
- **Routing**: Wouter (client-side)
- **State**: TanStack React Query

## Project Structure

```
Small-Business-Web/
├── client/          # React frontend (Vite root)
│   ├── index.html
│   └── src/
├── server/          # Express backend
│   ├── index.ts     # Entry point, listens on port 5000
│   ├── routes.ts    # API routes
│   ├── storage.ts   # Data storage (MemStorage default)
│   ├── static.ts    # Static file serving (production)
│   └── vite.ts      # Vite dev middleware setup
├── shared/          # Shared types/schema
│   └── schema.ts    # Drizzle schema (users table)
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Running the App

- **Development**: `cd Small-Business-Web && npm run dev` — runs on port 5000
- **Build**: `cd Small-Business-Web && npm run build`
- **Production**: `cd Small-Business-Web && npm run start`

## Notes

- The server runs on port 5000 with host `0.0.0.0`
- In development, Vite runs as middleware within the Express server (not standalone)
- The `vite.config.ts` has `allowedHosts: true` and `host: "0.0.0.0"` for Replit compatibility
- Uses in-memory storage by default; PostgreSQL integration available via Drizzle
