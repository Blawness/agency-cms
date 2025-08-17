# Agency CMS - Next.js Portfolio Management System

A modern, headless CMS built with Next.js for managing web agency portfolios, case studies, and client projects.

## 🚀 Features

- **Portfolio Management**: Create and manage client projects, case studies, and testimonials
- **Content Management**: Rich text editor, image management, and SEO optimization
- **Client Portal**: Secure area for clients to view project progress and deliverables
- **Analytics Dashboard**: Track project performance and client engagement
- **Multi-language Support**: Internationalization ready for global agencies
- **Responsive Design**: Mobile-first approach with modern UI components
- **API-First**: Headless architecture for flexible frontend implementations

## 🏗️ Architecture

```
agency-cms/
├── apps/
│   ├── web/                 # Next.js web application
│   ├── admin/              # Admin dashboard (Next.js)
│   └── mobile/             # React Native mobile app (future)
├── packages/
│   ├── ui/                 # Shared UI components (Tamagui)
│   ├── api/                # API layer and database schemas
│   ├── utils/              # Shared utilities and helpers
│   └── types/              # Shared TypeScript types
├── docs/                   # Documentation files
└── turbo/                  # Monorepo configuration
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI Framework**: Tamagui (cross-platform components)
- **Styling**: CSS-in-JS with Tamagui theming
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query
- **Form Handling**: React Hook Form + Zod validation
- **Monorepo**: Turbo
- **Deployment**: Vercel (web), EAS (mobile)

## 🚀 Quick Start

1. **Clone and install dependencies**
   ```bash
   git clone <your-repo>
   cd agency-cms
   yarn install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Fill in your Supabase credentials
   ```

3. **Start development servers**
   ```bash
   yarn dev          # Start all apps
   yarn dev:web      # Start web app only
   yarn dev:admin    # Start admin dashboard only
   ```

4. **Open your browser**
   - Web App: http://localhost:3000
   - Admin Dashboard: http://localhost:3001

## 📚 Documentation

- [Project Structure](./docs/project-structure.md) - Detailed folder organization
- [Database Schema](./docs/database-schema.md) - Database tables and relationships
- [API Endpoints](./docs/api-endpoints.md) - REST API documentation
- [Component Library](./docs/component-library.md) - UI component guidelines
- [Development Workflow](./docs/development-workflow.md) - Development processes
- [Deployment Guide](./docs/deployment-guide.md) - Production deployment
- [Content Management](./docs/content-management.md) - CMS usage guide

## 🎯 Use Cases

- **Agency Portfolio**: Showcase completed projects and case studies
- **Client Management**: Track client relationships and project status
- **Content Marketing**: Blog posts, case studies, and industry insights
- **Lead Generation**: Contact forms and project inquiry management
- **Project Collaboration**: Team collaboration and client communication

## 🤝 Contributing

1. Follow the [Development Workflow](./docs/development-workflow.md)
2. Use the established [Component Library](./docs/component-library.md)
3. Ensure all code follows TypeScript and React best practices
4. Test thoroughly before submitting PRs

## 📄 License

MIT License - see LICENSE file for details
