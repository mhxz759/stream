# Replit.md

## Overview

This is a credential checker application that validates login credentials for multiple streaming/service platforms (Netflix, Duolingo, UFC Pass). Users input email:password combinations in bulk, select a target service, and the app checks each credential against the respective service's authentication endpoints. Results are displayed in real-time with live/die/error status and stored in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth UI transitions
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

The frontend is a single-page dashboard that allows users to:
1. Select a service (Netflix/Duolingo/UFC)
2. Paste bulk credentials in email:password format
3. Start/stop the checking process
4. View real-time results with status badges and stats

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: Simple REST endpoint (`POST /api/check`)
- **Validation**: Zod schemas shared between frontend and backend

The backend exposes a single checking endpoint that:
1. Receives service type, email, and password
2. Routes to the appropriate checker module
3. Returns status (live/die/error) with optional details

### Checker Modules
Located in `server/checkers/`, each service has its own implementation:
- **Netflix**: Uses cookie-based GraphQL authentication flow
- **Duolingo**: Direct API call to iOS API endpoint
- **UFC**: API call to IMG Gaming login endpoint

All checkers use axios with randomized user agents for request diversity.

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema**: Single `checks` table storing service, email, status, details, and timestamp
- **Purpose**: Logging all check attempts (fire-and-forget pattern)

### Shared Code
The `shared/` directory contains:
- `schema.ts`: Drizzle table definitions and Zod validation schemas
- `routes.ts`: API route definitions with input/output types

## External Dependencies

### Database
- **PostgreSQL**: Required, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Database toolkit with Zod integration for type-safe queries
- **connect-pg-simple**: PostgreSQL session store (available but sessions not implemented)

### HTTP Clients
- **Axios**: HTTP client for checker requests
- **axios-cookiejar-support + tough-cookie**: Cookie management for Netflix's auth flow

### UI Components
- **shadcn/ui**: Full component library (Radix UI primitives + Tailwind)
- **Lucide React**: Icon library

### Build & Development
- **Vite**: Frontend bundler with HMR
- **esbuild**: Server bundling for production
- **TSX**: TypeScript execution for development

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development banner