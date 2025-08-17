# Development Workflow Documentation

This document outlines the complete development workflow for the Agency CMS project, including setup, coding standards, testing, deployment, and collaboration processes.

## 🚀 Project Setup

### Prerequisites
- **Node.js**: Version 18+ (LTS recommended)
- **Yarn**: Version 1.22+ (for package management)
- **Git**: Latest version
- **Supabase CLI**: For database management
- **Docker**: For local development (optional)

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
supabase start

# 5. Run database migrations
supabase db push

# 6. Start development servers
yarn dev
```

### Environment Configuration
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_JWT_SECRET=your_jwt_secret

# Database
DATABASE_URL=your_database_url

# Authentication
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# File Storage
UPLOADTHING_SECRET=your_uploadthing_secret
UPLOADTHING_APP_ID=your_uploadthing_app_id

# Analytics
GOOGLE_ANALYTICS_ID=your_ga_id
```

## 🏗️ Project Structure

### Monorepo Organization
```
agency-cms/
├── apps/                    # Applications
│   ├── web/                # Main web app
│   ├── admin/              # Admin dashboard
│   └── mobile/             # Mobile app (future)
├── packages/                # Shared packages
│   ├── ui/                 # UI components
│   ├── api/                # API layer
│   ├── utils/              # Utilities
│   └── types/              # TypeScript types
├── docs/                   # Documentation
├── turbo/                  # Turbo configuration
└── scripts/                # Build and deployment scripts
```

### Package Dependencies
```json
// Root package.json
{
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "type-check": "turbo run type-check"
  }
}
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

// 3. Use descriptive variable names
const isProjectLoading = true;
const hasProjectError = false;
const projectCount = projects.length;

// 4. Implement proper error handling
function createProject(data: CreateProjectData): Promise<Project> {
  try {
    // Implementation
  } catch (error) {
    logger.error('Failed to create project', { error, data });
    throw new ProjectCreationError('Failed to create project', { cause: error });
  }
}
```

### React Component Standards
```typescript
// 1. Use functional components with TypeScript
interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
}

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  // Implementation
}

// 2. Use custom hooks for logic
function useProject(projectId: string) {
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Fetch project logic
  }, [projectId]);

  return { project, isLoading, error };
}

// 3. Implement proper error boundaries
class ProjectErrorBoundary extends Component<Props, State> {
  // Error boundary implementation
}
```

### File Naming Conventions
```
// Components
ProjectCard.tsx              # PascalCase for components
project-service.ts           # kebab-case for utilities
useProject.ts               # camelCase for hooks

// Directories
project-management/          # kebab-case for directories
components/                  # lowercase for standard directories
__tests__/                  # double underscore for test directories
```

## 🔄 Development Workflow

### Feature Development Process
```bash
# 1. Create feature branch
git checkout -b feature/project-management

# 2. Make changes and commit
git add .
git commit -m "feat: add project creation form

- Implement project creation form with validation
- Add project service integration
- Include error handling and loading states"

# 3. Push and create PR
git push origin feature/project-management
# Create Pull Request on GitHub

# 4. Code review and merge
# After approval, merge to main branch
```

### Commit Message Convention
```
# Format: type(scope): description
# Types: feat, fix, docs, style, refactor, test, chore

feat(projects): add project creation form
fix(auth): resolve authentication token refresh issue
docs(api): update API endpoint documentation
style(ui): improve button component styling
refactor(utils): extract common validation logic
test(components): add unit tests for ProjectCard
chore(deps): update dependencies to latest versions
```

### Branch Naming Convention
```
# Feature branches
feature/user-authentication
feature/project-management
feature/client-portal

# Bug fix branches
fix/auth-token-expiry
fix/project-image-upload

# Hotfix branches
hotfix/security-vulnerability
hotfix/critical-bug

# Release branches
release/v1.0.0
release/v1.1.0
```

## 🧪 Testing Strategy

### Testing Pyramid
```
        E2E Tests (Few)
           /    \
          /      \
    Integration Tests
         /    \
        /      \
   Unit Tests (Many)
```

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
// apps/web/__tests__/api/projects.test.ts
import { createMocks } from 'node-mocks-http';
import { GET, POST } from '../../../app/api/projects/route';

describe('/api/projects', () => {
  it('GET returns list of projects', async () => {
    const { req, res } = createMocks({
      method: 'GET',
    });

    await GET(req, res);

    expect(res._getStatusCode()).toBe(200);
    const data = JSON.parse(res._getData());
    expect(data.success).toBe(true);
    expect(Array.isArray(data.projects)).toBe(true);
  });

  it('POST creates new project with valid data', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        title: 'Test Project',
        description: 'Test Description',
        slug: 'test-project',
      },
    });

    await POST(req, res);

    expect(res._getStatusCode()).toBe(201);
    const data = JSON.parse(res._getData());
    expect(data.success).toBe(true);
    expect(data.project.title).toBe('Test Project');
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
  
  // Fill out the form
  await page.fill('[data-testid="project-title"]', 'New Test Project');
  await page.fill('[data-testid="project-description"]', 'Project description');
  await page.selectOption('[data-testid="project-category"]', 'web-design');
  
  // Submit the form
  await page.click('[data-testid="submit-button"]');
  
  // Verify success
  await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
  await expect(page).toHaveURL(/\/admin\/projects\/\d+/);
});
```

## 🔍 Code Quality

### Linting and Formatting
```json
// .eslintrc.js
module.exports = {
  extends: [
    'next/core-web-vitals',
    '@typescript-eslint/recommended',
    'prettier',
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/explicit-function-return-type': 'warn',
    'prefer-const': 'error',
    'no-var': 'error',
  },
};

// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```

### Pre-commit Hooks
```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged",
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write",
      "git add"
    ]
  }
}
```

### Type Checking
```bash
# Run type checking
yarn type-check

# Type check specific packages
yarn workspace @agency-cms/ui type-check
yarn workspace @agency-cms/api type-check
```

## 🚀 Build and Deployment

### Build Process
```bash
# Development build
yarn dev

# Production build
yarn build

# Build specific apps
yarn workspace @agency-cms/web build
yarn workspace @agency-cms/admin build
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

### Deployment Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'yarn'
      
      - name: Install dependencies
        run: yarn install --frozen-lockfile
      
      - name: Run tests
        run: yarn test
      
      - name: Build application
        run: yarn build
        env:
          NODE_ENV: production
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 📊 Performance Monitoring

### Bundle Analysis
```bash
# Analyze bundle size
yarn workspace @agency-cms/web build:analyze

# Generate bundle report
ANALYZE=true yarn build
```

### Performance Metrics
```typescript
// apps/web/lib/performance.ts
export function trackPageLoad() {
  if (typeof window !== 'undefined') {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    // Track Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'LCP') {
          analytics.track('LCP', { value: entry.startTime });
        }
      }
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }
}
```

## 🔒 Security Practices

### Code Security
```typescript
// 1. Input validation with Zod
const createProjectSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(1000),
  slug: z.string().regex(/^[a-z0-9-]+$/),
});

// 2. SQL injection prevention
const { data, error } = await supabase
  .from('projects')
  .select('*')
  .eq('id', projectId); // Parameterized query

// 3. XSS protection
import DOMPurify from 'dompurify';
const sanitizedContent = DOMPurify.sanitize(userContent);
```

### Environment Security
```bash
# Never commit sensitive data
.env.local          # Local environment (gitignored)
.env.example        # Template file (committed)
.env.production     # Production environment (secure deployment)
```

## 🤝 Collaboration

### Code Review Process
1. **Create Pull Request** with clear description
2. **Request Review** from team members
3. **Address Feedback** and make changes
4. **Approve and Merge** after approval
5. **Delete Feature Branch** after merge

### Review Checklist
- [ ] Code follows project standards
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No console.log or debug code
- [ ] Error handling is implemented
- [ ] Performance considerations addressed
- [ ] Security best practices followed

### Team Communication
- **Daily Standups**: Quick status updates
- **Weekly Reviews**: Code quality and architecture discussions
- **Sprint Planning**: Feature prioritization and estimation
- **Retrospectives**: Process improvement discussions

## 📚 Documentation

### Code Documentation
```typescript
/**
 * Creates a new project in the system
 * @param data - Project creation data
 * @param userId - ID of the user creating the project
 * @returns Promise resolving to the created project
 * @throws {ValidationError} When data is invalid
 * @throws {AuthenticationError} When user is not authenticated
 */
export async function createProject(
  data: CreateProjectData,
  userId: string
): Promise<Project> {
  // Implementation
}
```

### API Documentation
- Use OpenAPI/Swagger for API documentation
- Include request/response examples
- Document error codes and messages
- Provide authentication requirements

### Component Documentation
- Use Storybook for component documentation
- Include usage examples and props
- Document accessibility features
- Provide design guidelines

## 🚨 Troubleshooting

### Common Issues
```bash
# Dependency issues
yarn install --force
yarn cache clean

# Build errors
yarn clean
yarn install
yarn build

# Database connection issues
supabase status
supabase db reset

# Type errors
yarn type-check
yarn workspace @agency-cms/types build
```

### Debug Tools
```typescript
// Development debugging
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', { data, state });
}

// Error tracking
import * as Sentry from '@sentry/nextjs';
Sentry.captureException(error);
```

This development workflow ensures consistent code quality, efficient collaboration, and reliable deployment processes throughout the project lifecycle.
