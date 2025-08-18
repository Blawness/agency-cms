# Deployment Guide - Context Engineering Guide

This document helps developers quickly understand and debug the deployment process for the Agency CMS. Use this as a reference when working with AI agents or troubleshooting deployment issues.

## 🚨 Quick Deployment Debugging

### Common Deployment Issues & Solutions

**"Build failed on Vercel" Error:**
- Check build logs in Vercel dashboard
- Verify environment variables are set correctly
- Check if all dependencies are properly installed
- Verify TypeScript compilation passes locally

**"Database connection failed in production" Error:**
- Check Supabase project is in production mode
- Verify production environment variables
- Check if database is accessible from Vercel
- Verify RLS policies are configured correctly

**"Image uploads not working in production" Error:**
- Check Supabase Storage bucket permissions
- Verify production storage bucket exists
- Check environment variables for storage
- Verify CORS settings for production domain

**"App not loading in production" Error:**
- Check Vercel deployment status
- Verify domain configuration
- Check for JavaScript errors in browser console
- Verify all API routes are working

## 🚀 Deployment Overview

### Deployment Architecture
```
Production Environment
├── Web Application (Vercel)
├── Admin Dashboard (Vercel)
├── Database (Supabase)
├── File Storage (Supabase Storage)
├── CDN (Vercel Edge Network)
└── Monitoring (Sentry, Analytics)

Staging Environment
├── Web Application (Vercel Preview)
├── Admin Dashboard (Vercel Preview)
├── Database (Supabase Staging)
└── File Storage (Supabase Staging)

Development Environment
├── Local Development (localhost)
├── Local Database (Supabase Local)
└── Local Storage (Local File System)
```

### Environment Configuration
```bash
# Production (.env.production)
NODE_ENV=production
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key

# Staging (.env.staging)
NODE_ENV=staging
NEXT_PUBLIC_SUPABASE_URL=https://your-staging-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_staging_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_staging_service_role_key

# Development (.env.local)
NODE_ENV=development
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_local_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_local_service_role_key
```

## 🌐 Vercel Deployment

### Project Setup
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Link project
vercel link

# 4. Deploy
vercel --prod
```

### Vercel Configuration
```json
// vercel.json
{
  "buildCommand": "yarn build",
  "outputDirectory": ".next",
  "installCommand": "yarn install",
  "framework": "nextjs",
  "env": {
    "NEXT_PUBLIC_SUPABASE_URL": "@supabase_url",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase_anon_key",
    "SUPABASE_SERVICE_ROLE_KEY": "@supabase_service_role_key"
  },
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

### Environment Variables Setup
```bash
# Set environment variables in Vercel
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL

# Verify environment variables
vercel env ls
```

### Build Configuration
```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static optimization
  output: 'standalone',
  
  // Image optimization
  images: {
    domains: ['your-project.supabase.co'],
    formats: ['image/webp', 'image/avif'],
  },
  
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  
  // Webpack configuration
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
```

## 🗄️ Supabase Production Setup

### Production Database Configuration
```bash
# 1. Create production project
supabase projects create agency-cms-prod

# 2. Link to production project
supabase link --project-ref your-project-ref

# 3. Push schema to production
supabase db push

# 4. Generate production types
supabase gen types typescript --project-id your-project-ref > packages/types/database.types.ts
```

### Row Level Security (RLS) Policies
```sql
-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public can view published projects" ON public.projects
  FOR SELECT USING (status = 'published');

CREATE POLICY "Public can view published content" ON public.content
  FOR SELECT USING (status = 'published');

-- Authenticated user policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Admin policies
CREATE POLICY "Admins can manage all content" ON public.projects
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

### Storage Bucket Configuration
```sql
-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES
  ('project-images', 'project-images', true),
  ('client-logos', 'client-logos', true),
  ('blog-images', 'blog-images', true),
  ('avatars', 'avatars', true);

-- Set bucket policies
CREATE POLICY "Public can view project images" ON storage.objects
  FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Authenticated users can upload project images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'project-images' AND auth.role() = 'authenticated'
  );

CREATE POLICY "Users can manage own avatars" ON storage.objects
  FOR ALL USING (
    bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]
  );
```

### Database Performance Optimization
```sql
-- Create indexes for common queries
CREATE INDEX CONCURRENTLY idx_projects_status ON public.projects(status);
CREATE INDEX CONCURRENTLY idx_projects_featured ON public.projects(is_featured);
CREATE INDEX CONCURRENTLY idx_projects_published_at ON public.projects(published_at);
CREATE INDEX CONCURRENTLY idx_content_type_status ON public.content(content_type, status);

-- Create composite indexes
CREATE INDEX CONCURRENTLY idx_projects_status_featured ON public.projects(status, is_featured);
CREATE INDEX CONCURRENTLY idx_content_type_status_published ON public.content(content_type, status, published_at);

-- Analyze table statistics
ANALYZE public.projects;
ANALYZE public.content;
ANALYZE public.clients;
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow
```yaml
# .github/workflows/deploy-production.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install --frozen-lockfile

      - name: Run tests
        run: yarn test

      - name: Run type checking
        run: yarn type-check

      - name: Run linting
        run: yarn lint

      - name: Build web application
        run: yarn workspace @agency-cms/web build
        env:
          NODE_ENV: production

      - name: Build admin dashboard
        run: yarn workspace @agency-cms/admin build
        env:
          NODE_ENV: production

      - name: Deploy web to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.WEB_PROJECT_ID }}
          vercel-args: '--prod'

      - name: Deploy admin to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.ADMIN_PROJECT_ID }}
          vercel-args: '--prod'

      - name: Run database migrations
        run: |
          supabase link --project-ref ${{ secrets.SUPABASE_PROJECT_REF }}
          supabase db push

      - name: Notify deployment
        uses: 8398a7/action-slack@v3
        with:
          status: success
          text: 'Production deployment completed successfully!'
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

### Staging Deployment Workflow
```yaml
# .github/workflows/deploy-staging.yml
name: Deploy to Staging

on:
  push:
    branches: [develop]
  pull_request:
    branches: [main]

jobs:
  deploy-staging:
    runs-on: ubuntu-latest
    environment: staging

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install --frozen-lockfile

      - name: Run tests
        run: yarn test

      - name: Build applications
        run: |
          yarn workspace @agency-cms/web build
          yarn workspace @agency-cms/admin build
        env:
          NODE_ENV: staging

      - name: Deploy to Vercel Preview
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.WEB_PROJECT_ID }}
          vercel-args: '--target=preview'
```

### Environment-Specific Builds
```typescript
// packages/ui/theme/index.ts
const getThemeConfig = (environment: string) => {
  const baseConfig = {
    tokens,
    media: {
      xs: { maxWidth: 480 },
      sm: { maxWidth: 768 },
      md: { maxWidth: 1024 },
      lg: { maxWidth: 1280 },
      xl: { maxWidth: 1536 },
    },
  };

  if (environment === 'production') {
    return {
      ...baseConfig,
      themes: {
        light: {
          background: tokens.colors.neutral[50],
          foreground: tokens.colors.neutral[900],
          primary: tokens.colors.primary[600],
        },
        dark: {
          background: tokens.colors.neutral[900],
          foreground: tokens.colors.neutral[50],
          primary: tokens.colors.primary[400],
        },
      },
    };
  }

  // Development/Staging themes
  return {
    ...baseConfig,
    themes: {
      light: {
        background: '#ffffff',
        foreground: '#000000',
        primary: '#3B82F6',
      },
      dark: {
        background: '#000000',
        foreground: '#ffffff',
        primary: '#60A5FA',
      },
    },
  };
};

export const config = createTamagui(getThemeConfig(process.env.NODE_ENV || 'development'));
```

## 📊 Monitoring and Analytics

### Vercel Analytics
```typescript
// apps/web/app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Performance Monitoring
```typescript
// packages/utils/performance.ts
export function trackPerformance() {
  if (typeof window === 'undefined') return;

  // Track Core Web Vitals
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      switch (entry.name) {
        case 'LCP':
          console.log('LCP:', entry.startTime);
          // Send to analytics
          break;
        case 'FID':
          console.log('FID:', entry.processingStart - entry.startTime);
          break;
        case 'CLS':
          console.log('CLS:', entry.value);
          break;
      }
    }
  });

  observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
}

// Track page load performance
export function trackPageLoad() {
  if (typeof window === 'undefined') return;

  window.addEventListener('load', () => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    const metrics = {
      dns: navigation.domainLookupEnd - navigation.domainLookupStart,
      tcp: navigation.connectEnd - navigation.connectStart,
      ttfb: navigation.responseStart - navigation.requestStart,
      domLoad: navigation.domContentLoadedEventEnd - navigation.navigationStart,
      windowLoad: navigation.loadEventEnd - navigation.navigationStart,
    };

    console.log('Page Load Metrics:', metrics);
    // Send to analytics
  });
}
```

### Error Tracking
```typescript
// packages/utils/error-tracking.ts
export function trackError(error: Error, context?: string) {
  const errorInfo = {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
    url: typeof window !== 'undefined' ? window.location.href : '',
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
  };

  console.error('Error tracked:', errorInfo);

  // Send to error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Send to Sentry or similar service
    // Sentry.captureException(error, { extra: errorInfo });
  }
}

// Global error handler
export function setupErrorHandling() {
  if (typeof window === 'undefined') return;

  window.addEventListener('error', (event) => {
    trackError(event.error, 'Global error');
  });

  window.addEventListener('unhandledrejection', (event) => {
    trackError(new Error(event.reason), 'Unhandled promise rejection');
  });
}
```

## 🔒 Security Configuration

### Security Headers
```typescript
// next.config.js
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=31536000; includeSubDomains',
        },
      ],
    },
    {
      source: '/api/(.*)',
      headers: [
        {
          key: 'X-Robots-Tag',
          value: 'noindex, nofollow',
        },
      ],
    },
  ];
}
```

### CORS Configuration
```typescript
// packages/api/utils/cors.ts
export function setupCORS(req: NextRequest, res: NextResponse) {
  const origin = req.headers.get('origin');
  const allowedOrigins = [
    'https://yourdomain.com',
    'https://admin.yourdomain.com',
    'http://localhost:3000',
  ];

  if (origin && allowedOrigins.includes(origin)) {
    res.headers.set('Access-Control-Allow-Origin', origin);
  }

  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.headers.set('Access-Control-Allow-Credentials', 'true');

  return res;
}

// Usage in API routes
export async function GET(req: NextRequest) {
  const res = NextResponse.json({ success: true });
  return setupCORS(req, res);
}
```

### Rate Limiting
```typescript
// packages/api/utils/rate-limiter.ts
import { NextRequest, NextResponse } from 'next/server';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(
  request: NextRequest,
  limit: number = 100,
  windowMs: number = 60000
) {
  const identifier = request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  const windowStart = now - windowMs;

  const userRateLimit = rateLimitMap.get(identifier);
  
  if (!userRateLimit || userRateLimit.resetTime < now) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + windowMs });
    return null;
  }

  if (userRateLimit.count >= limit) {
    return NextResponse.json(
      { success: false, error: { code: 'RATE_LIMITED', message: 'Too many requests' } },
      { status: 429 }
    );
  }

  userRateLimit.count++;
  return null;
}

// Usage in API routes
export async function POST(req: NextRequest) {
  const rateLimitResult = rateLimit(req, 10, 60000); // 10 requests per minute
  if (rateLimitResult) return rateLimitResult;

  // Continue with request processing
}
```

## 🚨 Troubleshooting Deployment

### Build Failures
```bash
# Check build logs
vercel logs your-project.vercel.app

# Build locally to test
yarn build

# Check TypeScript errors
yarn type-check

# Check linting errors
yarn lint

# Verify environment variables
vercel env ls
```

### Database Connection Issues
```bash
# Check Supabase status
supabase status

# Test connection
supabase db ping

# Check RLS policies
supabase db diff

# Verify production schema
supabase db pull
```

### Performance Issues
```bash
# Check bundle size
yarn build:analyze

# Monitor Core Web Vitals
# Use Chrome DevTools Performance tab

# Check database query performance
# Use Supabase dashboard Analytics
```

### Security Issues
```bash
# Check security headers
curl -I https://yourdomain.com

# Verify CORS settings
# Test from different origins

# Check rate limiting
# Monitor API usage patterns
```

## 📚 Related Files

- `docs/project-structure.md` - Project organization and file locations
- `docs/database-schema.md` - Database structure and relationships
- `docs/api-endpoints.md` - API routes and validation
- `docs/development-workflow.md` - Development processes and commands
