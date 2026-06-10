# Setup Guide

## Prerequisites
- Node.js 20+
- PostgreSQL 14+ (or use Docker)
- npm or yarn

## Quick Start

### 1. Clone and install
```bash
git clone https://github.com/yourusername/proposalpilot.git
cd proposalpilot
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
- `DATABASE_URL` – PostgreSQL connection string
- `NEXTAUTH_SECRET` – Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` – Your app URL (e.g., `http://localhost:3000`)
- `OPENAI_API_KEY` – From https://platform.openai.com
- `STRIPE_SECRET_KEY` – From https://dashboard.stripe.com
- `GOOGLE_CLIENT_ID/SECRET` – Optional, from Google Cloud Console

### 3. Set up database
```bash
npx prisma generate
npx prisma db push        # For development
# OR
npx prisma migrate dev    # For production-ready migrations
npx prisma db seed        # Seed default data
```

### 4. Run development server
```bash
npm run dev
```

Open http://localhost:3000

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | ✅ | Random secret for NextAuth |
| `NEXTAUTH_URL` | ✅ | App base URL |
| `OPENAI_API_KEY` | Optional | Enables AI generation (uses mock if not set) |
| `STRIPE_SECRET_KEY` | Optional | Enables payments |
| `STRIPE_PUBLISHABLE_KEY` | Optional | Stripe frontend key |
| `STRIPE_WEBHOOK_SECRET` | Optional | For Stripe webhooks |
| `STRIPE_STARTER_PRICE_ID` | Optional | Stripe price ID for Starter plan |
| `STRIPE_PRO_PRICE_ID` | Optional | Stripe price ID for Pro plan |
| `STRIPE_AGENCY_PRICE_ID` | Optional | Stripe price ID for Agency plan |
| `GOOGLE_CLIENT_ID` | Optional | For Google OAuth |
| `GOOGLE_CLIENT_SECRET` | Optional | For Google OAuth |
| `EMAIL_SERVER_HOST` | Optional | SMTP host for emails |
| `EMAIL_SERVER_PORT` | Optional | SMTP port (default: 587) |
| `EMAIL_SERVER_USER` | Optional | SMTP username |
| `EMAIL_SERVER_PASSWORD` | Optional | SMTP password |
| `EMAIL_FROM` | Optional | From address for emails |

## Development without external services

The app works without OpenAI, Stripe, or email configured:
- **No OpenAI key**: AI generation uses realistic mock data
- **No Stripe key**: Billing pages show "not configured" messages
- **No email**: Emails are logged to console instead

## Docker setup

```bash
docker-compose up -d
```

This starts PostgreSQL and the app container. Access at http://localhost:3000
