# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Next.js App Router                   │
│                                                         │
│  ┌─────────────────┐    ┌─────────────────────────────┐ │
│  │   Public Pages  │    │    Authenticated App         │ │
│  │                 │    │                             │ │
│  │  / (landing)    │    │  /dashboard/*               │ │
│  │  /pricing       │    │  /onboarding                │ │
│  │  /blog          │    │  /admin/*                   │ │
│  │  /share/[token] │    │                             │ │
│  │  /terms         │    └─────────────────────────────┘ │
│  │  /privacy       │                                     │
│  └─────────────────┘    ┌─────────────────────────────┐ │
│                         │      API Routes              │ │
│                         │                             │ │
│                         │  /api/auth/*                │ │
│                         │  /api/proposals/*           │ │
│                         │  /api/templates/*           │ │
│                         │  /api/stripe/*              │ │
│                         │  /api/analytics             │ │
│                         │  /api/admin/*               │ │
│                         └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
           │                          │
           ▼                          ▼
┌─────────────────┐        ┌──────────────────┐
│  PostgreSQL DB  │        │  External APIs   │
│  (via Prisma)   │        │                  │
│                 │        │  - OpenAI        │
│  Users          │        │  - Stripe        │
│  Subscriptions  │        │  - Google OAuth  │
│  Proposals      │        │  - SMTP Email    │
│  Templates      │        └──────────────────┘
│  Analytics      │
│  Audit Logs     │
└─────────────────┘
```

## Key Design Decisions

### App Router (Next.js 14)
- Server Components for data fetching and auth
- Client Components only where interactivity is needed
- API routes for mutations and external API calls

### Authentication
- NextAuth v4 with database sessions
- Supports: Google OAuth, Email magic link, Credentials
- Middleware protects `/dashboard`, `/admin`, `/api/*` routes

### Data Model
- Users have one Subscription record
- Proposals belong to Users, have JSON fields for AI content
- Templates can be user-owned or public
- AnalyticsEvents track all meaningful user actions
- AuditLogs track admin-level changes

### Feature Gating
All plan limits enforced in `lib/feature-flags.ts`. Server-side checks in API routes prevent bypass.

### AI Generation
- Uses OpenAI gpt-4o-mini with structured JSON output
- Falls back to realistic mock data if API key not set
- Rate limited per user (5 generations/minute)

### Rate Limiting
In-memory rate limiting (suitable for single-instance deployment). Use Redis for multi-instance production.

## File Structure
```
/app                    - Next.js App Router pages
  /api                  - API routes
  /auth                 - Auth pages
  /dashboard            - Authenticated app
  /admin                - Admin dashboard
  /share/[token]        - Public proposal view
/components
  /ui                   - Base UI components (shadcn-style)
  /layout               - Layout components
  /proposals            - Proposal-specific components
  /billing              - Billing components
/lib                    - Utility libraries
/prisma                 - Database schema and seeds
/docs                   - Documentation
/__tests__              - Tests
```
