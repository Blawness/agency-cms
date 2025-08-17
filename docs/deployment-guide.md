# Deployment Guide Documentation

This document provides comprehensive deployment instructions for the Agency CMS, covering multiple environments, platforms, and deployment strategies. It includes setup, configuration, monitoring, and maintenance procedures.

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

### Deployment Platforms
- **Web Apps**: Vercel (Next.js optimized)
- **Mobile App**: EAS Build (Expo)
- **Database**: Supabase (PostgreSQL)
- **File Storage**: Supabase Storage + CDN
- **Monitoring**: Sentry, Google Analytics
- **CI/CD**: GitHub Actions

## 🏗️ Environment Setup

### Environment Variables

#### Production Environment
```bash
# .env.production
NODE_ENV=production
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
SUPABASE_JWT_SECRET=your_production_jwt_secret

# Database
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres

# Authentication
NEXTAUTH_SECRET=your_production_nextauth_secret
NEXTAUTH_URL=https://your-domain.com

# File Storage
UPLOADTHING_SECRET=your_production_uploadthing_secret
UPLOADTHING_APP_ID=your_production_uploadthing_app_id

# Analytics
GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
SENTRY_DSN=your_sentry_dsn

# Performance
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_vercel_analytics_id
```

#### Staging Environment
```bash
# .env.staging
NODE_ENV=staging
NEXT_PUBLIC_SUPABASE_URL=https://your-staging-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_staging_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_staging_service_role_key
SUPABASE_JWT_SECRET=your_staging_jwt_secret

# Database
DATABASE_URL=postgresql://postgres:[password]@db.[staging-ref].supabase.co:5432/postgres

# Authentication
NEXTAUTH_SECRET=your_staging_nextauth_secret
NEXTAUTH_URL=https://staging.your-domain.com

# File Storage
UPLOADTHING_SECRET=your_staging_uploadthing_secret
UPLOADTHING_APP_ID=your_staging_uploadthing_app_id
```

### Supabase Configuration

#### Production Database Setup
```bash
# 1. Create production project
supabase projects create agency-cms-prod

# 2. Get project reference
supabase projects list

# 3. Link local project to remote
supabase link --project-ref your-project-ref

# 4. Push schema to production
supabase db push

# 5. Set up Row Level Security
supabase db reset --linked
```

#### Staging Database Setup
```bash
# 1. Create staging project
supabase projects create agency-cms-staging

# 2. Link to staging
supabase link --project-ref your-staging-ref

# 3. Push schema
supabase db push

# 4. Seed with test data
supabase db seed
```

## 🌐 Vercel Deployment

### Web Application Deployment

#### 1. Project Setup
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Initialize project
vercel

# Follow prompts:
# - Set up and deploy: Yes
# - Which scope: Select your scope
# - Link to existing project: No
# - Project name: agency-cms-web
# - Directory: ./apps/web
# - Override settings: No
```

#### 2. Configuration Files

**vercel.json (apps/web/)**
```json
{
  "buildCommand": "yarn build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "installCommand": "yarn install",
  "functions": {
    "app/api/**/*.ts": {
      "runtime": "nodejs18.x"
    }
  },
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        {
          "key": "Access-Control-Allow-Origin",
          "value": "*"
        },
        {
          "key": "Access-Control-Allow-Methods",
          "value": "GET, POST, PUT, DELETE, OPTIONS"
        },
        {
          "key": "Access-Control-Allow-Headers",
          "value": "Content-Type, Authorization"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

#### 3. Environment Variables in Vercel
```bash
# Set production environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add NEXTAUTH_SECRET production
vercel env add NEXTAUTH_URL production

# Set staging environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL preview
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY preview
vercel env add SUPABASE_SERVICE_ROLE_KEY preview
vercel env add NEXTAUTH_SECRET preview
vercel env add NEXTAUTH_URL preview
```

### Admin Dashboard Deployment

#### 1. Separate Project Setup
```bash
# Navigate to admin app
cd apps/admin

# Initialize Vercel project
vercel

# Project name: agency-cms-admin
# Directory: ./apps/admin
```

#### 2. Admin Configuration
```json
// vercel.json (apps/admin/)
{
  "buildCommand": "yarn build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "installCommand": "yarn install",
  "functions": {
    "app/api/**/*.ts": {
      "runtime": "nodejs18.x"
    }
  },
  "headers": [
    {
      "source": "/admin/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

## 📱 Mobile App Deployment

### Expo EAS Build

#### 1. EAS Configuration
```json
// eas.json
{
  "cli": {
    "version": ">= 3.13.3"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./path/to/service-account.json",
        "track": "production"
      },
      "ios": {
        "appleId": "your-apple-id@example.com",
        "ascAppId": "your-app-store-connect-app-id",
        "appleTeamId": "your-apple-team-id"
      }
    }
  }
}
```

#### 2. Build Commands
```bash
# Development build
eas build --profile development --platform android
eas build --profile development --platform ios

# Preview build
eas build --profile preview --platform android
eas build --profile preview --platform ios

# Production build
eas build --profile production --platform android
eas build --profile production --platform ios
```

#### 3. App Store Submission
```bash
# Submit to Google Play Store
eas submit --profile production --platform android

# Submit to Apple App Store
eas submit --profile production --platform ios
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

#### 1. Production Deployment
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

#### 2. Staging Deployment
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

#### 3. Mobile App Deployment
```yaml
# .github/workflows/deploy-mobile.yml
name: Deploy Mobile App

on:
  push:
    branches: [main]
    paths: ['apps/mobile/**']

jobs:
  build-android:
    runs-on: ubuntu-latest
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
        
      - name: Setup EAS
        uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
          
      - name: Build Android APK
        run: eas build --platform android --non-interactive --no-wait
        
  build-ios:
    runs-on: macos-latest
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
        
      - name: Setup EAS
        uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
          
      - name: Build iOS
        run: eas build --platform ios --non-interactive --no-wait
```

## 📊 Monitoring and Analytics

### Performance Monitoring

#### 1. Vercel Analytics
```typescript
// apps/web/lib/analytics.ts
import { Analytics } from '@vercel/analytics/react';

export function AnalyticsWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Analytics />
    </>
  );
}
```

#### 2. Sentry Error Tracking
```typescript
// apps/web/lib/sentry.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
  integrations: [
    new Sentry.BrowserTracing({
      tracePropagationTargets: ['localhost', 'your-domain.com'],
    }),
  ],
});
```

#### 3. Custom Performance Monitoring
```typescript
// apps/web/lib/performance.ts
export function trackPageLoad() {
  if (typeof window !== 'undefined') {
    // Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'LCP') {
          analytics.track('LCP', { value: entry.startTime });
        }
        if (entry.name === 'FID') {
          analytics.track('FID', { value: entry.processingStart });
        }
        if (entry.name === 'CLS') {
          analytics.track('CLS', { value: entry.value });
        }
      }
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
  }
}
```

### Health Checks

#### 1. API Health Endpoint
```typescript
// apps/web/app/api/health/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check database connection
    const { data, error } = await supabase.from('profiles').select('count').limit(1);
    
    if (error) {
      return NextResponse.json(
        { status: 'unhealthy', database: 'disconnected' },
        { status: 503 }
      );
    }
    
    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: 'connected',
      environment: process.env.NODE_ENV,
      version: process.env.npm_package_version,
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'unhealthy', error: error.message },
      { status: 500 }
    );
  }
}
```

#### 2. Uptime Monitoring
```yaml
# .github/workflows/health-check.yml
name: Health Check

on:
  schedule:
    - cron: '*/5 * * * *'  # Every 5 minutes

jobs:
  health-check:
    runs-on: ubuntu-latest
    steps:
      - name: Check web app health
        run: |
          curl -f https://your-domain.com/api/health || exit 1
          
      - name: Check admin dashboard health
        run: |
          curl -f https://admin.your-domain.com/api/health || exit 1
          
      - name: Notify on failure
        if: failure()
        uses: 8398a7/action-slack@v3
        with:
          status: failure
          text: 'Health check failed! Please investigate.'
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

## 🔒 Security Configuration

### Security Headers

#### 1. Next.js Security Headers
```typescript
// apps/web/next.config.js
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
];

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};
```

#### 2. Supabase Security Policies
```sql
-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;

-- Create security policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Public projects are viewable by everyone" ON public.projects
  FOR SELECT USING (is_published = true);

CREATE POLICY "Team members can view all projects" ON public.projects
  FOR SELECT USING (
    auth.uid() IN (
      SELECT id FROM public.profiles WHERE role IN ('admin', 'manager')
    )
  );
```

### SSL/TLS Configuration

#### 1. Vercel SSL
```bash
# Vercel automatically provides SSL certificates
# Custom domains will get SSL certificates automatically

# Verify SSL status
vercel domains ls
```

#### 2. Supabase SSL
```bash
# Supabase provides SSL by default
# Verify connection string includes SSL
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres?sslmode=require
```

## 📈 Performance Optimization

### Build Optimization

#### 1. Next.js Bundle Analysis
```bash
# Install bundle analyzer
yarn add -D @next/bundle-analyzer

# Configure next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // your existing config
});

# Analyze bundle
ANALYZE=true yarn build
```

#### 2. Image Optimization
```typescript
// apps/web/next.config.js
module.exports = {
  images: {
    domains: ['your-project.supabase.co'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

### Caching Strategy

#### 1. Static Generation
```typescript
// apps/web/app/projects/[slug]/page.tsx
export async function generateStaticParams() {
  const { data: projects } = await supabase
    .from('projects')
    .select('slug')
    .eq('is_published', true);
    
  return projects?.map((project) => ({
    slug: project.slug,
  })) || [];
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', params.slug)
    .single();
    
  return {
    title: project?.seo_title || project?.title,
    description: project?.seo_description || project?.description,
  };
}
```

#### 2. API Response Caching
```typescript
// apps/web/app/api/projects/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  
  const cacheKey = `projects-${category || 'all'}`;
  
  // Check cache first
  const cached = await redis.get(cacheKey);
  if (cached) {
    return NextResponse.json(JSON.parse(cached));
  }
  
  // Fetch from database
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .eq('category_id', category || '');
    
  // Cache for 5 minutes
  await redis.setex(cacheKey, 300, JSON.stringify(projects));
  
  return NextResponse.json({ success: true, projects });
}
```

## 🚨 Troubleshooting

### Common Deployment Issues

#### 1. Build Failures
```bash
# Check build logs
vercel logs your-project-name

# Common issues and solutions:
# - Missing environment variables
# - TypeScript errors
# - Dependency conflicts
# - Memory issues during build
```

#### 2. Database Connection Issues
```bash
# Check Supabase status
supabase status

# Verify environment variables
echo $NEXT_PUBLIC_SUPABASE_URL
echo $SUPABASE_SERVICE_ROLE_KEY

# Test connection
supabase db ping
```

#### 3. Performance Issues
```bash
# Check Vercel analytics
vercel analytics

# Monitor Core Web Vitals
# Check bundle size
ANALYZE=true yarn build

# Optimize images
# Check database query performance
```

### Rollback Procedures

#### 1. Vercel Rollback
```bash
# List deployments
vercel ls

# Rollback to previous version
vercel rollback [deployment-url]

# Or rollback via dashboard
# Go to Vercel dashboard → Deployments → Select version → Rollback
```

#### 2. Database Rollback
```bash
# Revert to previous migration
supabase db reset --linked

# Or restore from backup
supabase db restore --linked [backup-file]
```

## 📚 Maintenance

### Regular Maintenance Tasks

#### 1. Dependency Updates
```bash
# Check for outdated packages
yarn outdated

# Update dependencies
yarn upgrade

# Update specific packages
yarn upgrade @types/react @types/node

# Test after updates
yarn test
yarn build
```

#### 2. Database Maintenance
```bash
# Regular backups
supabase db dump --linked

# Vacuum and analyze
supabase db reset --linked

# Check for unused indexes
# Monitor query performance
```

#### 3. Security Updates
```bash
# Audit dependencies
yarn audit

# Fix security vulnerabilities
yarn audit --fix

# Update security headers
# Review access controls
```

This deployment guide provides comprehensive coverage of all aspects needed to successfully deploy and maintain the Agency CMS in production environments.
