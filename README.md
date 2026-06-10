# ProposalPilot 🚀

**AI-powered proposal generator for agencies, freelancers, and consultants.**

Create professional, client-ready proposals in minutes. ProposalPilot uses AI to generate scope of work, pricing packages, and contract terms — so you can stop writing and start closing.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Fproposalpilot)

## Features
- ✅ AI-powered proposal generation (scope, pricing, contracts)
- ✅ Multi-step proposal wizard
- ✅ Shareable proposal links + client view portal
- ✅ PDF export
- ✅ Saved templates library
- ✅ Stripe subscription billing
- ✅ Admin dashboard
- ✅ Analytics
- ✅ 14-day free trial system

## Quick Start

```bash
git clone https://github.com/yourusername/proposalpilot.git
cd proposalpilot
npm install
cp .env.example .env.local
# Edit .env.local with your values
npx prisma generate && npx prisma db push && npx prisma db seed
npm run dev
```

Open http://localhost:3000

## Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth v4
- **AI**: OpenAI gpt-4o-mini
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
