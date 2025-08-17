# Database Schema Documentation

This document outlines the complete database structure for the Agency CMS, including tables, relationships, and data models. The database is built on Supabase (PostgreSQL) with proper indexing and security policies.

## 🗄️ Database Overview

- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth with Row Level Security (RLS)
- **Storage**: Supabase Storage for file uploads
- **Real-time**: Supabase real-time subscriptions
- **Backup**: Automated daily backups

## 📊 Core Tables

### 1. Authentication & Users

#### `auth.users` (Supabase Auth)
```sql
-- Managed by Supabase Auth
-- Contains: id, email, encrypted_password, email_confirmed_at, etc.
```

#### `public.profiles`
```sql
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'client',
  company_name TEXT,
  phone TEXT,
  bio TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enum for user roles
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'designer', 'developer', 'client');
```

### 2. Projects & Portfolio

#### `public.projects`
```sql
CREATE TABLE public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  content JSONB, -- Rich content from editor
  excerpt TEXT,
  featured_image_url TEXT,
  gallery_urls TEXT[],
  client_id UUID REFERENCES public.profiles(id),
  status project_status NOT NULL DEFAULT 'draft',
  category_id UUID REFERENCES public.project_categories(id),
  tags TEXT[],
  technologies TEXT[],
  project_url TEXT,
  github_url TEXT,
  start_date DATE,
  end_date DATE,
  budget_range budget_range,
  team_members UUID[],
  is_featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMP WITH TIME ZONE,
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[],
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enums
CREATE TYPE project_status AS ENUM ('draft', 'in_progress', 'review', 'completed', 'archived');
CREATE TYPE budget_range AS ENUM ('under_5k', '5k_10k', '10k_25k', '25k_50k', '50k_100k', 'over_100k');
```

#### `public.project_categories`
```sql
CREATE TABLE public.project_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#3B82F6',
  icon TEXT,
  parent_id UUID REFERENCES public.project_categories(id),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Clients & Relationships

#### `public.clients`
```sql
CREATE TABLE public.clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  industry TEXT,
  website TEXT,
  logo_url TEXT,
  contact_person TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  address JSONB,
  notes TEXT,
  status client_status DEFAULT 'active',
  lead_source lead_source,
  budget_range budget_range,
  project_count INTEGER DEFAULT 0,
  total_revenue DECIMAL(12,2) DEFAULT 0,
  last_contact_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enums
CREATE TYPE client_status AS ENUM ('prospect', 'active', 'inactive', 'lost');
CREATE TYPE lead_source AS ENUM ('referral', 'website', 'social_media', 'cold_outreach', 'advertising', 'other');
```

### 4. Content Management

#### `public.blog_posts`
```sql
CREATE TABLE public.blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content JSONB NOT NULL,
  featured_image_url TEXT,
  author_id UUID REFERENCES public.profiles(id),
  category_id UUID REFERENCES public.blog_categories(id),
  tags TEXT[],
  status post_status DEFAULT 'draft',
  is_featured BOOLEAN DEFAULT false,
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[],
  view_count INTEGER DEFAULT 0,
  read_time INTEGER, -- in minutes
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enum
CREATE TYPE post_status AS ENUM ('draft', 'published', 'archived');
```

#### `public.blog_categories`
```sql
CREATE TABLE public.blog_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#10B981',
  icon TEXT,
  parent_id UUID REFERENCES public.blog_categories(id),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Testimonials & Reviews

#### `public.testimonials`
```sql
CREATE TABLE public.testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES public.clients(id),
  project_id UUID REFERENCES public.projects(id),
  content TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  author_name TEXT NOT NULL,
  author_title TEXT,
  author_company TEXT,
  author_avatar_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 6. Analytics & Tracking

#### `public.page_views`
```sql
CREATE TABLE public.page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  page_type TEXT NOT NULL, -- 'project', 'blog', 'home', etc.
  page_id UUID,
  visitor_ip TEXT,
  user_agent TEXT,
  referrer TEXT,
  session_id TEXT,
  user_id UUID REFERENCES public.profiles(id),
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### `public.contact_submissions`
```sql
CREATE TABLE public.contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  message TEXT NOT NULL,
  source TEXT, -- 'contact_form', 'project_inquiry', etc.
  status submission_status DEFAULT 'new',
  assigned_to UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enum
CREATE TYPE submission_status AS ENUM ('new', 'in_progress', 'contacted', 'qualified', 'converted', 'lost');
```

## 🔗 Table Relationships

### One-to-Many Relationships
- **Profile → Projects**: One profile can have many projects
- **Profile → Blog Posts**: One profile can author many blog posts
- **Client → Projects**: One client can have many projects
- **Client → Testimonials**: One client can have many testimonials
- **Project Category → Projects**: One category can have many projects
- **Blog Category → Blog Posts**: One category can have many blog posts

### Many-to-Many Relationships
- **Projects ↔ Team Members**: Projects can have multiple team members, users can work on multiple projects
- **Projects ↔ Technologies**: Projects can use multiple technologies, technologies can be used in multiple projects

## 📍 Indexes for Performance

```sql
-- Projects table indexes
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_client_id ON public.projects(client_id);
CREATE INDEX idx_projects_category_id ON public.projects(category_id);
CREATE INDEX idx_projects_is_published ON public.projects(is_published);
CREATE INDEX idx_projects_slug ON public.projects(slug);
CREATE INDEX idx_projects_created_at ON public.projects(created_at DESC);

-- Blog posts indexes
CREATE INDEX idx_blog_posts_status ON public.blog_posts(status);
CREATE INDEX idx_blog_posts_author_id ON public.blog_posts(author_id);
CREATE INDEX idx_blog_posts_category_id ON public.blog_posts(category_id);
CREATE INDEX idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX idx_blog_posts_published_at ON public.blog_posts(published_at DESC);

-- Clients indexes
CREATE INDEX idx_clients_status ON public.clients(status);
CREATE INDEX idx_clients_profile_id ON public.clients(profile_id);

-- Page views indexes
CREATE INDEX idx_page_views_page_type ON public.page_views(page_type);
CREATE INDEX idx_page_views_page_id ON public.page_views(page_id);
CREATE INDEX idx_page_views_viewed_at ON public.page_views(viewed_at DESC);
```

## 🔒 Row Level Security (RLS) Policies

### Profiles Table
```sql
-- Users can only see their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);
```

### Projects Table
```sql
-- Public projects are visible to everyone
CREATE POLICY "Public projects are viewable by everyone" ON public.projects
  FOR SELECT USING (is_published = true);

-- Team members can view their projects
CREATE POLICY "Team members can view assigned projects" ON public.projects
  FOR SELECT USING (
    auth.uid() = ANY(team_members) OR 
    auth.uid() IN (
      SELECT id FROM public.profiles WHERE role IN ('admin', 'manager')
    )
  );

-- Only admins and managers can create/update projects
CREATE POLICY "Only admins and managers can modify projects" ON public.projects
  FOR ALL USING (
    auth.uid() IN (
      SELECT id FROM public.profiles WHERE role IN ('admin', 'manager')
    )
  );
```

### Clients Table
```sql
-- Clients can only see their own data
CREATE POLICY "Clients can view own data" ON public.clients
  FOR SELECT USING (profile_id = auth.uid());

-- Team members can view all clients
CREATE POLICY "Team members can view all clients" ON public.clients
  FOR SELECT USING (
    auth.uid() IN (
      SELECT id FROM public.profiles WHERE role IN ('admin', 'manager', 'designer', 'developer')
    )
  );
```

## 🗃️ Storage Buckets

### File Storage Structure
```
supabase-storage/
├── avatars/                 # User profile pictures
├── project-images/          # Project screenshots and images
├── client-logos/            # Client company logos
├── blog-images/             # Blog post featured images
├── testimonials/            # Testimonial author avatars
└── documents/               # Project documents and files
```

## 📊 Data Validation with Zod

All database operations should use Zod schemas for validation:

```typescript
// Example: Project creation schema
export const createProjectSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  description: z.string().optional(),
  content: z.any(), // JSONB content from editor
  client_id: z.string().uuid().optional(),
  status: z.enum(['draft', 'in_progress', 'review', 'completed', 'archived']),
  category_id: z.string().uuid().optional(),
  tags: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  is_featured: z.boolean().optional(),
  seo_title: z.string().max(60).optional(),
  seo_description: z.string().max(160).optional()
});
```

## 🚀 Database Migrations

Use Supabase migrations for schema changes:

```bash
# Generate migration
supabase migration new create_projects_table

# Apply migrations
supabase db push

# Reset database (development only)
supabase db reset
```

This schema provides a solid foundation for a professional agency CMS with proper relationships, security, and performance optimization.
