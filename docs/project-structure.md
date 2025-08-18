# Project Structure - Context Engineering Guide

This document helps developers quickly understand the codebase structure for debugging, styling, and development tasks. Use this as a reference when working with AI agents or troubleshooting issues.

## 🚨 Quick Debugging Reference

### Where to Look When Things Break

**Authentication Issues:**
- `apps/web/app/api/auth/` - Auth API routes
- `packages/api/auth/` - Auth utilities and types
- Check `.env.local` for Supabase credentials

**Styling Problems:**
- `packages/ui/components/` - Component library
- `packages/ui/theme/` - Design tokens and themes
- Look for `.native.tsx` files for mobile-specific styles

**Database Errors:**
- `packages/api/database/` - Database schemas and queries
- `packages/types/database.types.ts` - Generated types
- Check Supabase dashboard for connection issues

**Build Failures:**
- `turbo.json` - Build pipeline configuration
- `package.json` - Dependencies and scripts
- Check workspace dependencies in `packages/*/package.json`

## 📁 File Organization for Development

### Apps Directory (`apps/`)
```
apps/
├── web/                    # Main Next.js app
│   ├── app/               # App router pages
│   ├── components/        # Web-specific components
│   ├── lib/              # Web utilities
│   └── styles/           # Global styles
├── admin/                 # Admin dashboard
│   ├── app/              # Admin routes
│   └── components/       # Admin components
└── mobile/               # React Native app (future)
    ├── app/              # Mobile screens
    └── components/       # Mobile components
```

### Packages Directory (`packages/`)
```
packages/
├── ui/                   # Shared UI components
│   ├── components/       # Reusable components
│   ├── theme/           # Design system
│   └── utils/           # UI utilities
├── api/                  # Backend logic
│   ├── database/        # Database operations
│   ├── auth/            # Authentication
│   └── validators/      # Zod schemas
├── types/                # TypeScript definitions
│   ├── database.types.ts # Generated DB types
│   └── common.ts        # Shared types
└── utils/                # Shared utilities
    ├── constants.ts      # App constants
    └── helpers.ts        # Helper functions
```

## 🔧 Common Development Tasks

### Adding a New Component

1. **Create in packages/ui/components/**
```typescript
// packages/ui/components/atoms/NewComponent.tsx
interface NewComponentProps {
  title: string;
  onPress?: () => void;
}

export function NewComponent({ title, onPress }: NewComponentProps) {
  return (
    <Button onPress={onPress}>
      {title}
    </Button>
  );
}
```

2. **Export from packages/ui/index.ts**
```typescript
export { NewComponent } from './components/atoms/NewComponent';
```

3. **Use in any app**
```typescript
import { NewComponent } from '@agency-cms/ui';
```

### Fixing Styling Issues

**Check Component Variants:**
```typescript
// Look for variant props in component definitions
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}
```

**Theme Override:**
```typescript
// packages/ui/theme/index.ts
export const theme = {
  colors: {
    primary: '#3B82F6',
    // Add custom colors here
  }
};
```

**Mobile-Specific Styles:**
```typescript
// Use .native.tsx for mobile-only components
// packages/ui/components/Button.native.tsx
```

### Debugging Database Issues

**Check Generated Types:**
```typescript
// packages/types/database.types.ts
// Regenerate with: yarn db:generate
```

**Database Connection:**
```typescript
// packages/api/database/client.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

**Common Database Errors:**
- `relation does not exist` → Run `yarn db:push`
- `permission denied` → Check RLS policies in Supabase
- `connection failed` → Verify environment variables

## 🐛 Troubleshooting Guide

### Build Errors

**"Cannot resolve module"**
```bash
# Clear all caches
yarn clean
rm -rf node_modules
yarn install
```

**"Type error in workspace"**
```bash
# Check TypeScript across all packages
yarn type-check
```

**"Turbo build failed"**
```bash
# Check turbo cache
yarn turbo clean
# Rebuild specific package
yarn workspace @agency-cms/ui build
```

### Runtime Errors

**"Supabase client not initialized"**
- Check `.env.local` has Supabase credentials
- Verify `NEXT_PUBLIC_` prefix for client-side variables

**"Component not found"**
- Check component is exported from `packages/ui/index.ts`
- Verify import path matches export

**"Theme not applied"**
- Check Tamagui provider is wrapping the app
- Verify theme import in `_app.tsx`

### Performance Issues

**Large Bundle Size:**
```typescript
// Use dynamic imports for heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />
});
```

**Slow Database Queries:**
- Check database indexes in Supabase
- Use React Query for caching
- Implement pagination for large datasets

## 🎨 Styling Quick Reference

### Design Tokens
```typescript
// packages/ui/theme/tokens.ts
export const tokens = {
  colors: {
    primary: '#3B82F6',
    secondary: '#10B981',
    // ... more colors
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  }
};
```

### Component Styling
```typescript
// Use Tamagui props for styling
<Button
  backgroundColor="$primary"
  paddingHorizontal="$md"
  borderRadius="$lg"
  onPress={handlePress}
>
  Click me
</Button>
```

### Responsive Design
```typescript
// Use breakpoints for responsive layouts
<Stack
  flexDirection="row"
  $gtMd={{ flexDirection: 'column' }}
>
  {/* Content */}
</Stack>
```

## 📱 Platform-Specific Code

### Web vs Mobile
```typescript
// packages/ui/components/Button.tsx (web)
// packages/ui/components/Button.native.tsx (mobile)

// Use platform-specific imports
import { Button } from '@agency-cms/ui';
// Automatically resolves to correct platform
```

### Conditional Rendering
```typescript
import { Platform } from 'react-native';

{Platform.OS === 'web' ? (
  <WebSpecificComponent />
) : (
  <MobileSpecificComponent />
)}
```

## 🚀 Quick Commands

```bash
# Development
yarn dev              # Start all dev servers
yarn dev:web          # Start only web app
yarn dev:admin        # Start only admin

# Database
yarn db:start         # Start local Supabase
yarn db:push          # Push schema changes
yarn db:generate      # Generate types

# Building
yarn build            # Build all packages
yarn build:web        # Build only web
yarn clean            # Clean all builds

# Testing
yarn test             # Run all tests
yarn test:ui          # Test UI components
yarn test:api         # Test API functions
```

## 🔍 Debugging Checklist

When something breaks, check in this order:

1. **Environment Variables** - `.env.local` has correct values
2. **Dependencies** - `yarn install` completed successfully
3. **Database** - Supabase is running and accessible
4. **Types** - `yarn db:generate` if database changed
5. **Build Cache** - `yarn clean` and rebuild
6. **Console Errors** - Check browser/terminal for error messages
7. **Network Tab** - API calls are succeeding
8. **Component Props** - Required props are being passed

## 📚 Related Files

- `docs/database-schema.md` - Database structure and relationships
- `docs/api-endpoints.md` - API routes and validation
- `docs/component-library.md` - UI component usage
- `docs/development-workflow.md` - Development processes
