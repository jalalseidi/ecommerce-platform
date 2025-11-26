# E-Commerce Platform - Production Deployment Guide

## Prerequisites

1. **PostgreSQL Database** - You'll need a PostgreSQL database. Options:
   - [Supabase](https://supabase.com) (Free tier available)
   - [Vercel Postgres](https://vercel.com/storage/postgres)
   - [Railway](https://railway.app)
   - [Neon](https://neon.tech)

2. **Stripe Account** - For payment processing:
   - Sign up at [stripe.com](https://stripe.com)
   - Get your API keys from Dashboard

3. **Vercel Account** (for deployment):
   - Sign up at [vercel.com](https://vercel.com)

## Local Development Setup

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
# Database - Get from your PostgreSQL provider
DATABASE_URL="postgresql://username:password@host:5432/database?sslmode=require"

# NextAuth
NEXTAUTH_SECRET="generate-a-random-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Stripe Keys - Get from stripe.com dashboard
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Admin Email
ADMIN_EMAIL="admin@shophub.com"
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 3. Set Up Database

Push the Prisma schema to your database:
```bash
npm run db:push
```

Seed the database with sample data:
```bash
npm run db:seed
```

### 4. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

## Production Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/ecommerce-platform.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure environment variables in Vercel:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (set to your Vercel domain)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `ADMIN_EMAIL`

5. Click "Deploy"

### 3. After Deployment

1. **Update NEXTAUTH_URL** in Vercel environment variables to your production URL
2. **Run Database Migrations** (if using Vercel):
   ```bash
   npm run db:push
   npm run db:seed
   ```

3. **Configure Stripe Webhooks:**
   - Go to Stripe Dashboard → Developers → Webhooks
   - Add endpoint: `https://your-domain.vercel.app/api/webhooks/stripe`
   - Select events to listen for
   - Copy the webhook secret to `STRIPE_WEBHOOK_SECRET`

## Database Providers Setup

### Using Supabase (Recommended - Free Tier)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database
4. Copy the "Connection string" (URI mode)
5. Use this as your `DATABASE_URL`

### Using Vercel Postgres

1. In your Vercel project, go to Storage tab
2. Create PostgreSQL database
3. Copy the connection string
4. Add to environment variables

### Using Railway

1. Create account at [railway.app](https://railway.app)
2. Create new PostgreSQL database
3. Copy the connection string
4. Use as `DATABASE_URL`

## Testing Production Build Locally

```bash
npm run build
npm run start
```

## Environment Variables Summary

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://...` |
| `NEXTAUTH_SECRET` | Secret for NextAuth.js | Random 32-char string |
| `NEXTAUTH_URL` | Your app URL | `http://localhost:3000` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key | `pk_test_...` |
| `STRIPE_SECRET_KEY` | Stripe secret key | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | `whsec_...` |
| `ADMIN_EMAIL` | Admin user email | `admin@example.com` |

## Default Credentials (After Seeding)

**Admin User:**
- Email: `admin@shophub.com`
- Password: `admin123`

**Customer User:**
- Email: `john@example.com`
- Password: `customer123`

**⚠️ IMPORTANT:** Change these passwords in production!

## Post-Deployment Checklist

- [ ] Database connected and seeded
- [ ] Environment variables set
- [ ] Stripe webhooks configured
- [ ] Default passwords changed
- [ ] SSL/HTTPS enabled
- [ ] Domain configured
- [ ] Error monitoring set up (optional: Sentry)
- [ ] Analytics added (optional: Google Analytics)

## Troubleshooting

### "Database connection failed"
- Verify `DATABASE_URL` is correct
- Check if database allows connections from your IP
- Ensure SSL mode is correct

### "Prisma Client not generated"
- Run `npx prisma generate`
- Rebuild your project

### "Stripe webhook errors"
- Verify webhook URL is correct
- Check webhook secret matches
- Test with Stripe CLI locally

## Useful Commands

```bash
# View database in browser
npm run db:studio

# Reset database (CAUTION: Deletes all data)
npm run db:reset

# Check for build errors
npm run build

# Run production build locally
npm run start
```

## Support

For issues:
1. Check the console for error messages
2. Verify environment variables
3. Check database connection
4. Review API logs in Vercel dashboard

---

**Status:** Ready for Production 🚀
**Last Updated:** October 29, 2024
