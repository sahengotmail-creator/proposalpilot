# ProposalPilot 🚀

**AI-powered proposal generator for agencies, freelancers, and consultants.**

Create professional, client-ready proposals in minutes. ProposalPilot uses AI to generate scope of work, pricing packages, and contract terms — so you can stop writing and start closing.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Fproposalpilot)

## Features
- ✅ AI-powered proposal generation (scope, pricing, contracts)
- ✅ Multi-step proposal wizard
- ✅ **Public demo mode** — try the questionnaire without signing up
- ✅ Shareable proposal links + client view portal
- ✅ PDF export
- ✅ Saved templates library
- ✅ Stripe subscription billing
- ✅ Admin dashboard
- ✅ Analytics
- ✅ 14-day free trial system

## Quick Start (local prototype — no auth needed)

The fastest way to try ProposalPilot locally:

```bash
git clone https://github.com/yourusername/proposalpilot.git
cd proposalpilot
git checkout copilot/saas-mvp-proposalpilot
npm install
npm run dev
```

Open **http://localhost:3000/demo** — fill in the questionnaire and generate a proposal without any database or auth setup.

> **No database? No problem.** The `/demo` route works fully without a database or OpenAI key. It uses template-based mock generation so you can see the full flow immediately.

## Full Setup (with auth, database, and AI)

```bash
npm install
# Create .env.local from the template below
npx prisma generate && npx prisma db push && npx prisma db seed
npm run dev
```

Minimum `.env.local` for full auth + database:

```env
DATABASE_URL="******localhost:5432/proposalpilot"
NEXTAUTH_SECRET="dev-secret-change-me"
NEXTAUTH_URL="http://localhost:3000"

# Optional — leave out for mock AI generation:
# OPENAI_API_KEY="sk-..."

# Optional — leave out for mock billing:
# STRIPE_SECRET_KEY="sk_test_..."
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

If you have Docker, start PostgreSQL with:

```bash
docker compose up -d
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/demo` | **Public questionnaire → proposal (no auth)** |
| `/about` | About page |
| `/pricing` | Pricing plans |
| `/auth/signin` | Sign in |
| `/auth/signup` | Sign up |
| `/dashboard` | Dashboard (requires auth) |
| `/dashboard/proposals/new` | New proposal wizard (requires auth) |

## Rollback

Each feature batch is committed separately. To roll back to a previous version:

```bash
git log --oneline          # find the commit to roll back to
git revert <commit-sha>    # revert a specific commit without losing history
# or
git checkout <commit-sha>  # inspect an older state
```

## Tech Stack
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth v4
- **AI**: OpenAI gpt-4o-mini (falls back to template generation if no key)
- **Payments**: Stripe
- **Deployment**: Vercel

## Documentation
- [Setup Guide](docs/SETUP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Launch Guide](docs/LAUNCH.md)
- [Revenue Strategy](docs/REVENUE.md)
- [Growth Strategy](docs/GROWTH.md)
- [Roadmap](docs/ROADMAP.md)
- [Security Checklist](docs/SECURITY_CHECKLIST.md)

## License
MIT
