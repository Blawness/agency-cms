# Agency CMS - Short Summary

## Project Structure
- **App Router**: Next.js app directory structure in `app/`
- **Components**: Custom components in `components/` (shadcn/ui based)
- **Lib**: Utility functions in `lib/`
- **API Routes**: Next.js API routes in `app/(auth)/`, `app/(dashboard)/`, etc.
- **Types**: TypeScript definitions in `types/`

## Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Package Manager**: npm
- **Component Library**: shadcn/ui with Radix UI primitives

## Core Features
1. **Authentication**: Supabase Auth with role-based access
2. **Dashboard**: Admin interface for content management
3. **Marketing Site**: Public-facing pages
4. **Project Management**: Portfolio items with clients and media
5. **Content Management**: Blog posts, testimonials, services
6. **Client Management**: Company information and relationships
7. **Media Library**: File uploads with Supabase Storage

## Key Components
- **UI Components**: shadcn/ui components (Button, Input, Card, etc.)
- **Form Components**: Controlled form elements with validation
- **Layout Components**: Header, navigation, page layouts
- **Data Display**: Tables, cards, project listings

## API Endpoints
- **Auth**: `/api/auth/signup`, `/api/auth/signin`, `/api/auth/signout`
- **Users**: `/api/users/profile` (GET/PUT)
- **Projects**: `/api/projects` (GET/POST/PUT)
- **Clients**: `/api/clients` (GET/POST)
- **Content**: `/api/content` (GET/POST)
- **Upload**: `/api/upload` (POST)
- **Search**: `/api/search` (GET)

## Database Schema
- **Profiles**: User profiles linked to Supabase Auth
- **Projects**: Portfolio items with relationships
- **Clients**: Company information
- **Content**: Blog posts, testimonials, services
- **Media**: File storage records
- **RLS Policies**: Row-level security for data protection

## Development Workflow
```bash
# Setup
npm install
npm run dev

# Common tasks
npm run build   # Build the application
npm run lint    # Check code quality
npm run start   # Start production server
```

## Deployment
- **Frontend**: Vercel
- **Backend**: Supabase (database/storage)
- **Environment**: Local development with .env.local

## Quick Debugging
- **Auth Issues**: Check .env.local for Supabase credentials
- **Styling**: Verify Tailwind CSS classes and custom variables
- **DB Errors**: Check Supabase dashboard and RLS policies
- **Component Issues**: Verify imports from components/ui

## Common Patterns
- **Error Handling**: Consistent API responses with success/error format
- **Validation**: Zod schemas for request validation
- **Responsive Design**: Tailwind CSS responsive utilities
- **Component Structure**: shadcn/ui patterns with variants and props