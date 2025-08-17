# Project Structure Documentation

This document provides a comprehensive overview of the Agency CMS project structure, helping AI agents understand the codebase organization and locate specific functionality.

## 📁 Root Directory Structure

```
agency-cms/
├── .cursor/                 # Cursor IDE configuration
├── .github/                 # GitHub workflows and templates
├── apps/                    # Application packages
├── packages/                # Shared packages
├── docs/                    # Documentation files
├── turbo/                   # Turbo monorepo configuration
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Root package.json with workspaces
├── turbo.json              # Turbo configuration
└── README.md               # Project overview
```

## 🏗️ Apps Directory

### `apps/web/` - Main Web Application
```
apps/web/
├── app/                     # Next.js 14 app directory
│   ├── (auth)/             # Authentication routes
│   ├── (dashboard)/        # Dashboard routes
│   ├── (marketing)/        # Marketing/public pages
│   ├── api/                # API routes
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/              # Page-specific components
├── lib/                     # Web-specific utilities
├── hooks/                   # Custom React hooks
├── types/                   # Web-specific types
├── next.config.js          # Next.js configuration
├── package.json            # Web app dependencies
└── tsconfig.json           # TypeScript configuration
```

### `apps/admin/` - Admin Dashboard
```
apps/admin/
├── app/                     # Next.js admin app
│   ├── (auth)/             # Admin authentication
│   ├── dashboard/          # Admin dashboard routes
│   ├── projects/           # Project management
│   ├── clients/            # Client management
│   ├── content/            # Content management
│   ├── analytics/          # Analytics dashboard
│   └── settings/           # Admin settings
├── components/              # Admin-specific components
├── lib/                     # Admin utilities
├── hooks/                   # Admin hooks
└── package.json            # Admin dependencies
```

### `apps/mobile/` - React Native App (Future)
```
apps/mobile/
├── app/                     # Expo app directory
├── components/              # Mobile components
├── screens/                 # Mobile screens
├── navigation/              # Navigation configuration
├── app.json                 # Expo configuration
├── package.json            # Mobile dependencies
└── tsconfig.json           # TypeScript configuration
```

## 📦 Packages Directory

### `packages/ui/` - Shared UI Components
```
packages/ui/
├── components/              # Reusable UI components
│   ├── atoms/              # Basic components (Button, Input, etc.)
│   ├── molecules/          # Compound components (Form, Card, etc.)
│   ├── organisms/          # Complex components (Header, Footer, etc.)
│   └── templates/          # Page templates
├── hooks/                   # UI-related hooks
├── themes/                  # Tamagui themes
├── tokens/                  # Design tokens
├── index.ts                # Public API exports
└── package.json            # UI package dependencies
```

### `packages/api/` - API Layer
```
packages/api/
├── schemas/                 # Zod validation schemas
│   ├── auth.ts             # Authentication schemas
│   ├── projects.ts         # Project schemas
│   ├── clients.ts          # Client schemas
│   └── content.ts          # Content schemas
├── services/                # API service functions
│   ├── supabase.ts         # Supabase client
│   ├── auth.ts             # Authentication service
│   ├── projects.ts         # Project service
│   └── clients.ts          # Client service
├── types/                   # API types
├── utils/                   # API utilities
├── index.ts                # Public API exports
└── package.json            # API package dependencies
```

### `packages/utils/` - Shared Utilities
```
packages/utils/
├── constants/               # Application constants
├── helpers/                 # Helper functions
├── validators/              # Validation utilities
├── formatters/              # Data formatting
├── storage/                 # Storage utilities
├── index.ts                # Public exports
└── package.json            # Utils package dependencies
```

### `packages/types/` - Shared TypeScript Types
```
packages/types/
├── auth.ts                  # Authentication types
├── projects.ts              # Project-related types
├── clients.ts               # Client-related types
├── content.ts               # Content types
├── api.ts                   # API response types
├── common.ts                # Common types
├── index.ts                # Public exports
└── package.json            # Types package dependencies
```

## 🔧 Configuration Files

### Root Configuration
- `package.json` - Workspace definitions and root scripts
- `turbo.json` - Turbo monorepo configuration
- `.env.example` - Environment variables template
- `.gitignore` - Git ignore patterns

### App-Specific Configuration
- `next.config.js` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration (if used)
- `app.json` - Expo configuration (mobile)

## 📚 Documentation Structure

```
docs/
├── project-structure.md     # This file
├── database-schema.md       # Database structure
├── api-endpoints.md         # API documentation
├── component-library.md     # UI component guide
├── development-workflow.md  # Development processes
├── deployment-guide.md      # Deployment instructions
└── content-management.md    # CMS usage guide
```

## 🎯 Key Architectural Principles

1. **Monorepo Structure**: All related code in one repository
2. **Package Isolation**: Clear separation between apps and shared packages
3. **Type Safety**: TypeScript throughout the entire codebase
4. **Component Reusability**: Shared UI components across platforms
5. **API-First Design**: Headless architecture for flexibility
6. **Mobile-First**: Responsive design starting from mobile

## 🔍 File Naming Conventions

- **Components**: PascalCase (e.g., `ProjectCard.tsx`)
- **Files**: kebab-case (e.g., `project-service.ts`)
- **Directories**: kebab-case (e.g., `project-management`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS`)
- **Types/Interfaces**: PascalCase (e.g., `ProjectData`)

## 📱 Platform-Specific Code

- **Web-specific**: `.web.tsx` or `.tsx` in web app
- **Mobile-specific**: `.native.tsx` or `.tsx` in mobile app
- **Shared**: `.tsx` in packages/ui
- **Platform detection**: Use `Platform.OS` or `isWeb` utility

## 🚀 Development Workflow

1. **Feature Development**: Create in appropriate app directory
2. **Shared Components**: Extract to packages/ui when needed
3. **API Logic**: Implement in packages/api
4. **Types**: Define in packages/types
5. **Testing**: Test in respective app directories
6. **Documentation**: Update relevant docs files

This structure ensures maintainability, scalability, and clear separation of concerns while enabling code reuse across platforms.
