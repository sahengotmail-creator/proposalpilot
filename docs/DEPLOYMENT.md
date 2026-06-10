# Deployment Guide

## Deploy to Vercel (Recommended)

### 1. Create Vercel project
```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at https://vercel.com/new

### 2. Set up PostgreSQL
Use one of:
- **Vercel Postgres** (easiest): Add from Vercel dashboard
- **Neon** (free tier): https://neon.tech
- **Supabase**: https://supabase.com
- **Railway**: https://railway.app

### 3. Configure environment variables in Vercel
Add all variables from `.env.example` in your Vercel project settings.

### 4. Run database migrations
```bash
DATABASE_URL="your-prod-db-url" npx prisma migrate deploy
DATABASE_URL="your-prod-db-url" npx prisma db seed
```

### 5. Set up Stripe
1. Create products and prices in Stripe dashboard
2. Add price IDs to env variables
3. Configure webhook: `https://yourapp.vercel.app/api/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.*`, `invoice.payment_failed`

### 6. Set up Google OAuth (optional)
1. Go to https://console.cloud.google.com
2. Create OAuth 2.0 credentials
3. Add `https://yourapp.vercel.app/api/auth/callback/google` to authorized redirect URIs

## Deploy with Docker

```bash
# Build
docker build -t proposalpilot .

# Run with database
docker-compose up -d
```

## Production Checklist
- [ ] `NEXTAUTH_SECRET` is a strong random value
- [ ] Database backups configured
- [ ] Stripe webhooks verified
- [ ] Custom domain configured
- [ ] SSL certificate active (auto with Vercel)
- [ ] Error monitoring set up (Sentry recommended)
- [ ] `DATABASE_URL` uses connection pooling in production
