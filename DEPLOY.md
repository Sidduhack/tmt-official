# TMT OFFICIAL - Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended for Frontend)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
cd /mnt/sdcard/Download/update/tmt-official
vercel
```

**Required Environment Variables in Vercel Dashboard:**
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anon/public key

### 2. Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

**Build Settings:**
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variables: Same as Vercel

### 3. Docker (Full Stack)
```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```nginx
# nginx.conf
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://your-backend:3000/;
    }
}
```

---

## Supabase Setup (Required Before Deploy)

### 1. Create Supabase Project
- Go to [supabase.com](https://supabase.com)
- Create new project
- Note: Project URL and anon key from Settings → API

### 2. Run Migrations
```bash
# Option A: Supabase CLI (recommended)
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push

# Option B: Manual - Copy SQL from supabase/migrations/ to Supabase SQL Editor
# Run in order:
# 1. 001_initial_schema.sql
# 2. 002_rls_policies.sql
# 3. 003_functions.sql
```

### 3. Configure Auth
- Authentication → Settings → Email Auth
- Enable "Confirm email"
- Set Site URL to your deployed domain
- Add Redirect URLs: `https://yourdomain.com/updates/confirm`

### 4. Deploy Edge Functions
```bash
# Set secrets first
npx supabase secrets set RESEND_API_KEY=your_resend_key
npx supabase secrets set ADMIN_NOTIFICATION_EMAIL=admin@yourdomain.com
npx supabase secrets set SITE_URL=https://yourdomain.com

# Deploy functions
npx supabase functions deploy send-campaign-emails
npx supabase functions deploy contact-form
npx supabase functions deploy subscriber-management
```

### 5. Create First Admin User
```sql
-- Run in Supabase SQL Editor after user signs up
INSERT INTO admin_users (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE email = 'your-email@domain.com';
```

---

## Email Provider Setup (Resend)

1. Create account at [resend.com](https://resend.com)
2. Verify domain (or use `onboarding@resend.dev` for testing)
3. Get API key
4. Add to Supabase secrets: `RESEND_API_KEY`

---

## Production Checklist

- [ ] Supabase project created and migrations applied
- [ ] RLS policies verified
- [ ] Edge Functions deployed with secrets
- [ ] Admin user created in `admin_users` table
- [ ] Email provider configured (Resend)
- [ ] Environment variables set in hosting platform
- [ ] Custom domain configured (optional)
- [ ] SSL/HTTPS enabled
- [ ] CSP headers configured (optional but recommended)

---

## Build Commands

```bash
# Development
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Production build
npm run build

# Preview build locally
npm run preview
```

---

## Post-Deploy Verification

1. Visit `/admin/login` - Sign in with admin credentials
2. Test video creation in `/admin/videos/new`
3. Test subscription at `/updates`
4. Test contact form at `/contact`
5. Test feedback at `/feedback`
6. Verify emails arrive (check Resend dashboard)
7. Check Supabase logs for any errors