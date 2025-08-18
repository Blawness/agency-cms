# Development Workflow - Context Engineering Guide

This document helps developers quickly understand and debug the development workflow for the Agency CMS. Use this as a reference when working with AI agents or troubleshooting development issues.

## 🚨 Quick Development Debugging

### Common Development Issues & Solutions

**"Build failed" Error:**
```bash
# Clear all caches and rebuild
yarn clean
yarn install
yarn build
```

**"Type error in workspace" Error:**
```bash
# Check TypeScript across all packages
yarn type-check

# Regenerate database types if needed
yarn db:generate
```

**"Cannot resolve module" Error:**
```bash
# Check workspace dependencies
yarn workspace @agency-cms/ui install
yarn workspace @agency-cms/api install

# Clear node_modules and reinstall
rm -rf node_modules
yarn install
```

**"Turbo build failed" Error:**
```bash
# Check turbo cache
yarn turbo clean

# Rebuild specific package
yarn workspace @agency-cms/ui build
```

## 🚀 Project Setup

### Prerequisites
- **Node.js**: Version 18+ (LTS recommended)
- **Yarn**: Version 1.22+ (for package management)
- **Git**: Latest version
- **Supabase CLI**: For database management

### Initial Setup
```bash
# 1. Clone the repository
git clone <your-repo-url>
cd agency-cms

# 2. Install dependencies
yarn install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# 4. Set up Supabase
yarn db:start

# 5. Run database migrations
yarn db:push

# 6. Generate TypeScript types
yarn db:generate

# 7. Start development servers
yarn dev
```

### Environment Configuration
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_JWT_SECRET=your_jwt_secret

# Database
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres

# Authentication
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# File Storage
UPLOADTHING_SECRET=your_uploadthing_secret
UPLOADTHING_APP_ID=your_uploadthing_app_id
```

## 🏗️ Monorepo Organization

### Workspace Structure
```json
// package.json
{
  "workspaces": [
    "apps/*",
    "packages/*"
  ]
}
```

### Package Dependencies
```json
// packages/ui/package.json
{
  "name": "@agency-cms/ui",
  "dependencies": {
    "@agency-cms/types": "workspace:*",
    "@agency-cms/utils": "workspace:*"
  }
}

// packages/api/package.json
{
  "name": "@agency-cms/api",
  "dependencies": {
    "@agency-cms/types": "workspace:*",
    "@agency-cms/utils": "workspace:*"
  }
}
```

### Turbo Configuration
```json
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "type-check": {
      "dependsOn": ["^type-check"]
    },
    "test": {
      "dependsOn": ["^build"],
      "outputs": ["coverage/**"]
    },
    "clean": {
      "cache": false
    }
  }
}
```

## 🔧 Development Commands

### Core Commands
```bash
# Development
yarn dev              # Start all dev servers
yarn dev:web          # Start only web app
yarn dev:admin        # Start only admin

# Building
yarn build            # Build all packages
yarn build:web        # Build only web
yarn build:admin      # Build only admin
yarn clean            # Clean all builds

# Testing
yarn test             # Run all tests
yarn test:ui          # Test UI components
yarn test:api         # Test API functions
yarn test:coverage    # Run tests with coverage

# Code Quality
yarn lint             # Lint all packages
yarn lint:fix         # Fix linting issues
yarn type-check       # Check TypeScript types
yarn format           # Format code with Prettier
yarn format:check     # Check code formatting
```

### Database Commands
```bash
# Supabase Management
yarn db:start         # Start local Supabase
yarn db:stop          # Stop local Supabase
yarn db:status        # Check Supabase status
yarn db:reset         # Reset database (⚠️ destroys all data)

# Database Operations
yarn db:push          # Push schema changes
yarn db:pull          # Pull schema from remote
yarn db:diff          # Show schema differences
yarn db:generate      # Generate TypeScript types
yarn db:migrate       # Run database migrations
```

### Workspace Commands
```bash
# Install dependencies in specific workspace
yarn workspace @agency-cms/ui install
yarn workspace @agency-cms/api install

# Run command in specific workspace
yarn workspace @agency-cms/ui build
yarn workspace @agency-cms/ui test
yarn workspace @agency-cms/ui lint

# Add dependency to specific workspace
yarn workspace @agency-cms/ui add react-query
yarn workspace @agency-cms/ui add -D @types/react
```

## 📝 Coding Standards

### TypeScript Guidelines
```typescript
// 1. Use interfaces for object shapes
interface ProjectData {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
}

// 2. Prefer literal types over enums
type ProjectStatus = 'draft' | 'in_progress' | 'completed';

// 3. Use descriptive names with auxiliary verbs
const isLoading = true;
const hasError = false;
const canEdit = true;

// 4. Avoid any, use proper typing
// ❌ Bad
const data: any = response.data;

// ✅ Good
const data: ProjectData = response.data;
```

### React Component Guidelines
```typescript
// 1. Use functional components with TypeScript
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onPress?: () => void;
}

export function Button({ variant = 'primary', children, onPress }: ButtonProps) {
  return (
    <Pressable onPress={onPress}>
      <Text>{children}</Text>
    </Pressable>
  );
}

// 2. Use early returns for error conditions
function ProjectCard({ project }: { project: ProjectData }) {
  if (!project) {
    return <Text>No project data</Text>;
  }

  if (project.status === 'archived') {
    return <Text>Project archived</Text>;
  }

  return (
    <Stack>
      <Text>{project.title}</Text>
    </Stack>
  );
}

// 3. Use custom hooks for logic
function useProjects() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.getProjects();
      setProjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { projects, isLoading, error, fetchProjects };
}
```

### File Naming Conventions
```bash
# Components: PascalCase
ProjectCard.tsx
UserProfile.tsx
NavigationMenu.tsx

# Files: kebab-case
project-service.ts
user-utils.ts
api-client.ts

# Directories: kebab-case
project-management/
user-authentication/
content-editor/

# Constants: UPPER_SNAKE_CASE
API_ENDPOINTS.ts
DEFAULT_VALUES.ts
ERROR_MESSAGES.ts
```

## 🧪 Testing Strategy

### Unit Testing
```typescript
// packages/ui/components/__tests__/Button.test.tsx
import { render, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    const { getByText } = render(<Button>Click me</Button>);
    expect(getByText('Click me')).toBeInTheDocument();
  });

  it('calls onPress when clicked', () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <Button onPress={mockOnPress}>Click me</Button>
    );

    fireEvent.click(getByText('Click me'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('disables button when loading', () => {
    const { getByText } = render(
      <Button loading>Loading...</Button>
    );

    expect(getByText('Loading...')).toBeDisabled();
  });
});
```

### Integration Testing
```typescript
// packages/api/__tests__/project-service.test.ts
import { ProjectService } from '../services/project-service';
import { supabase } from '../database/client';

jest.mock('../database/client');

describe('ProjectService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a new project', async () => {
    const mockProject = {
      title: 'Test Project',
      description: 'Test Description',
      status: 'draft' as const,
    };

    const mockResponse = { data: { id: '1', ...mockProject }, error: null };
    (supabase.from as jest.Mock).mockReturnValue({
      insert: jest.fn().mockReturnValue({
        select: jest.fn().mockReturnValue({
          single: jest.fn().mockResolvedValue(mockResponse),
        }),
      }),
    });

    const result = await ProjectService.create(mockProject);
    expect(result).toEqual(mockResponse.data);
  });
});
```

### E2E Testing
```typescript
// apps/web/__tests__/e2e/project-creation.spec.ts
import { test, expect } from '@playwright/test';

test('user can create a new project', async ({ page }) => {
  // Navigate to project creation page
  await page.goto('/admin/projects/new');

  // Fill in project details
  await page.fill('[data-testid="project-title"]', 'Test Project');
  await page.fill('[data-testid="project-description"]', 'Test Description');
  await page.selectOption('[data-testid="project-status"]', 'draft');

  // Submit form
  await page.click('[data-testid="submit-button"]');

  // Verify success message
  await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
  await expect(page.locator('text=Project created successfully')).toBeVisible();
});
```

## 🔍 Code Quality Tools

### ESLint Configuration
```json
// .eslintrc.js
module.exports = {
  extends: [
    'next/core-web-vitals',
    '@typescript-eslint/recommended',
    'prettier',
  ],
  plugins: ['@typescript-eslint', 'prettier'],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    'prefer-const': 'error',
    'no-var': 'error',
  },
  overrides: [
    {
      files: ['**/*.test.ts', '**/*.test.tsx'],
      env: {
        jest: true,
      },
    },
  ],
};
```

### Prettier Configuration
```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

### TypeScript Configuration
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@agency-cms/ui": ["./packages/ui"],
      "@agency-cms/api": ["./packages/api"],
      "@agency-cms/types": ["./packages/types"],
      "@agency-cms/utils": ["./packages/utils"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

## 🚀 Build and Deployment

### Build Process
```bash
# 1. Install dependencies
yarn install

# 2. Run tests
yarn test

# 3. Type checking
yarn type-check

# 4. Linting
yarn lint

# 5. Build all packages
yarn build

# 6. Build specific app
yarn workspace @agency-cms/web build
```

### Environment-Specific Builds
```bash
# Development
NODE_ENV=development yarn build

# Staging
NODE_ENV=staging yarn build

# Production
NODE_ENV=production yarn build
```

### Build Optimization
```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  images: {
    domains: ['your-supabase-project.supabase.co'],
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },
};

module.exports = nextConfig;
```

## 🔒 Security Practices

### Environment Variables
```bash
# Never commit sensitive data
.env.local          # ✅ Local development
.env.example        # ✅ Template file
.env.production     # ❌ Don't commit
.env.staging        # ❌ Don't commit
```

### Dependency Security
```bash
# Check for vulnerabilities
yarn audit

# Update dependencies
yarn upgrade-interactive

# Check outdated packages
yarn outdated
```

### Code Security
```typescript
// 1. Validate all inputs
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

// 2. Sanitize user inputs
import DOMPurify from 'dompurify';

const sanitizedContent = DOMPurify.sanitize(userInput);

// 3. Use parameterized queries (Supabase handles this)
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('email', email); // ✅ Safe
```

## 📊 Performance Monitoring

### Bundle Analysis
```bash
# Analyze bundle size
yarn build:analyze

# Check bundle size
yarn build:size
```

### Performance Metrics
```typescript
// Monitor component performance
import { Profiler } from 'react';

function onRenderCallback(
  id: string,
  phase: string,
  actualDuration: number
) {
  console.log(`Component ${id} took ${actualDuration}ms to render`);
}

<Profiler id="ProjectList" onRender={onRenderCallback}>
  <ProjectList projects={projects} />
</Profiler>
```

### Memory Leaks
```typescript
// Clean up subscriptions
useEffect(() => {
  const subscription = supabase
    .channel('projects')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, handleChange)
    .subscribe();

  return () => {
    subscription.unsubscribe();
  };
}, []);
```

## 🔄 Git Workflow

### Branch Naming
```bash
# Feature branches
feature/user-authentication
feature/project-management
feature/admin-dashboard

# Bug fixes
fix/login-validation
fix/project-creation
fix/mobile-layout

# Hotfixes
hotfix/security-patch
hotfix/critical-bug
```

### Commit Messages
```bash
# Format: type(scope): description
feat(auth): add user authentication with Supabase
fix(ui): resolve button styling issues on mobile
docs(api): update endpoint documentation
refactor(components): extract reusable button component
test(ui): add unit tests for Button component
```

### Pull Request Process
```bash
# 1. Create feature branch
git checkout -b feature/new-feature

# 2. Make changes and commit
git add .
git commit -m "feat(scope): add new feature"

# 3. Push and create PR
git push origin feature/new-feature

# 4. Request review and merge
```

## 🐛 Troubleshooting Guide

### Common Build Issues

**"Module not found" Error:**
```bash
# Check if package is installed
yarn list @agency-cms/ui

# Reinstall dependencies
yarn install --force

# Check workspace configuration
yarn workspaces info
```

**"Type error" in workspace:**
```bash
# Check TypeScript configuration
yarn type-check

# Regenerate types
yarn db:generate

# Check tsconfig paths
cat tsconfig.json | grep paths
```

**"Turbo build failed":**
```bash
# Clear turbo cache
yarn turbo clean

# Check turbo configuration
cat turbo.json

# Rebuild specific package
yarn workspace @agency-cms/ui build
```

### Runtime Issues

**"Component not found":**
```typescript
// Check export in packages/ui/index.ts
export { Button } from './components/atoms/Button';
export { Input } from './components/atoms/Input';

// Check import path
import { Button } from '@agency-cms/ui'; // ✅ Correct
import { Button } from '../../packages/ui'; // ❌ Wrong
```

**"Theme not applied":**
```typescript
// Check theme provider in _app.tsx
import { TamaguiProvider } from '@tamagui/core';
import { config } from '@agency-cms/ui/theme';

export default function App({ Component, pageProps }) {
  return (
    <TamaguiProvider config={config}>
      <Component {...pageProps} />
    </TamaguiProvider>
  );
}
```

**"Database connection failed":**
```bash
# Check Supabase status
yarn db:status

# Check environment variables
echo $NEXT_PUBLIC_SUPABASE_URL
echo $NEXT_PUBLIC_SUPABASE_ANON_KEY

# Restart Supabase
yarn db:stop
yarn db:start
```

## 📚 Related Files

- `docs/project-structure.md` - Project organization and file locations
- `docs/database-schema.md` - Database structure and relationships
- `docs/api-endpoints.md` - API routes and validation
- `docs/component-library.md` - UI component usage
