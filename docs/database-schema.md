# Database Schema - Context Engineering Guide

This document helps developers quickly understand the database structure for debugging, querying, and development tasks. Use this as a reference when working with AI agents or troubleshooting database issues.

## 🚨 Quick Database Debugging

### Common Database Issues & Solutions

**"Table doesn't exist" Error:**
```bash
# Run database migrations
yarn db:push

# Check if Supabase is running
yarn db:status
```

**"Permission denied" Error:**
- Check Row Level Security (RLS) policies in Supabase dashboard
- Verify user has correct role in `profiles` table
- Check if RLS is enabled on the table

**"Connection failed" Error:**
```bash
# Check environment variables
echo $NEXT_PUBLIC_SUPABASE_URL
echo $NEXT_PUBLIC_SUPABASE_ANON_KEY

# Restart Supabase
yarn db:stop
yarn db:start
```

**"Type mismatch" Error:**
```bash
# Regenerate TypeScript types after schema changes
yarn db:generate
```

## 🗄️ Database Overview

- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth with Row Level Security (RLS)
- **Storage**: Supabase Storage for file uploads
- **Real-time**: Supabase real-time subscriptions
- **Local Development**: `supabase start` for local database

## 📊 Core Tables Reference

### 1. Authentication & Users

#### `auth.users` (Supabase Auth)
```sql
-- Managed by Supabase Auth
-- Contains: id, email, encrypted_password, email_confirmed_at, etc.
-- Access via: supabase.auth.getUser()
```

#### `public.profiles`
```sql
-- User profile information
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
```

**User Roles:**
```typescript
type UserRole = 'admin' | 'manager' | 'designer' | 'developer' | 'client';
```

**Quick User Queries:**
```typescript
// Get current user profile
const { data: { user } } = await supabase.auth.getUser();
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', user?.id)
  .single();

// Check user role
const isAdmin = profile?.role === 'admin';
```

### 2. Projects Table

#### `public.projects`
```sql
CREATE TABLE public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  content JSONB, -- Rich text content from editor
  client_id UUID REFERENCES public.clients(id),
  status project_status NOT NULL DEFAULT 'draft',
  category_id UUID REFERENCES public.categories(id),
  tags TEXT[],
  technologies TEXT[],
  featured_image_url TEXT,
  gallery_urls TEXT[],
  is_featured BOOLEAN DEFAULT false,
  seo_title TEXT,
  seo_description TEXT,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Project Status:**
```typescript
type ProjectStatus = 'draft' | 'in_progress' | 'review' | 'completed' | 'archived';
```

**Common Project Queries:**
```typescript
// Get featured projects
const { data: featuredProjects } = await supabase
  .from('projects')
  .select(`
    *,
    client:clients(company_name, logo_url),
    category:categories(name, color)
  `)
  .eq('is_featured', true)
  .eq('status', 'completed')
  .order('published_at', { ascending: false });

// Get projects by status
const { data: draftProjects } = await supabase
  .from('projects')
  .select('*')
  .eq('status', 'draft')
  .order('created_at', { ascending: false });
```

### 3. Clients Table

#### `public.clients`
```sql
CREATE TABLE public.clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  contact_person TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  website TEXT,
  logo_url TEXT,
  industry TEXT,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Client Queries:**
```typescript
// Get active clients with project count
const { data: activeClients } = await supabase
  .from('clients')
  .select(`
    *,
    projects:projects(count)
  `)
  .eq('is_active', true);

// Get client projects
const { data: clientProjects } = await supabase
  .from('projects')
  .select('*')
  .eq('client_id', clientId)
  .order('created_at', { ascending: false });
```

### 4. Content Management

#### `public.content`
```sql
CREATE TABLE public.content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content_type content_type NOT NULL,
  content JSONB,
  author_id UUID REFERENCES public.profiles(id),
  status content_status NOT NULL DEFAULT 'draft',
  tags TEXT[],
  seo_title TEXT,
  seo_description TEXT,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Content Types:**
```typescript
type ContentType = 'blog_post' | 'testimonial' | 'service' | 'case_study';
type ContentStatus = 'draft' | 'review' | 'published' | 'archived';
```

### 5. Media & Files

#### `public.media`
```sql
CREATE TABLE public.media (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size INTEGER NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  alt_text TEXT,
  uploaded_by UUID REFERENCES public.profiles(id),
  project_id UUID REFERENCES public.projects(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**File Upload Queries:**
```typescript
// Upload file to Supabase Storage
const { data, error } = await supabase.storage
  .from('project-images')
  .upload(`${projectId}/${filename}`, file);

// Get project media
const { data: projectMedia } = await supabase
  .from('media')
  .select('*')
  .eq('project_id', projectId)
  .order('created_at', { ascending: false });
```

## 🔐 Row Level Security (RLS) Policies

### Authentication Policies
```sql
-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can only see/edit their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);
```

### Project Access Policies
```sql
-- Projects: Public read, authenticated create/update
CREATE POLICY "Public can view published projects" ON public.projects
  FOR SELECT USING (status = 'published');

CREATE POLICY "Authenticated users can create projects" ON public.projects
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Project owners can edit projects" ON public.projects
  FOR UPDATE USING (
    auth.uid() IN (
      SELECT author_id FROM public.projects WHERE id = projects.id
    )
  );
```

## 📈 Database Performance

### Indexes for Common Queries
```sql
-- Projects table indexes
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_featured ON public.projects(is_featured);
CREATE INDEX idx_projects_client_id ON public.projects(client_id);
CREATE INDEX idx_projects_published_at ON public.projects(published_at);

-- Content table indexes
CREATE INDEX idx_content_type_status ON public.content(content_type, status);
CREATE INDEX idx_content_published_at ON public.content(published_at);

-- Media table indexes
CREATE INDEX idx_media_project_id ON public.media(project_id);
CREATE INDEX idx_media_uploaded_by ON public.media(uploaded_by);
```

### Query Optimization Tips
```typescript
// Use specific column selection instead of *
const { data } = await supabase
  .from('projects')
  .select('id, title, slug, featured_image_url, status')
  .eq('is_featured', true);

// Use pagination for large datasets
const { data, count } = await supabase
  .from('projects')
  .select('*', { count: 'exact' })
  .range(0, 9); // First 10 items

// Use filters before joins
const { data } = await supabase
  .from('projects')
  .select(`
    *,
    client:clients!inner(company_name, logo_url)
  `)
  .eq('status', 'published')
  .eq('clients.is_active', true);
```

## 🛠️ Development Commands

### Database Management
```bash
# Start local Supabase
yarn db:start

# Stop local Supabase
yarn db:stop

# Check status
yarn db:status

# Push schema changes
yarn db:push

# Reset database (⚠️ destroys all data)
yarn db:reset

# Generate TypeScript types
yarn db:generate
```

### Schema Changes
```sql
-- Add new column
ALTER TABLE public.projects ADD COLUMN new_field TEXT;

-- Modify column type
ALTER TABLE public.projects ALTER COLUMN description TYPE TEXT;

-- Add constraint
ALTER TABLE public.projects ADD CONSTRAINT check_title_length 
  CHECK (char_length(title) >= 3);

-- Create new table
CREATE TABLE public.new_table (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL
);
```

## 🔍 Debugging Database Issues

### Check Table Structure
```sql
-- View table schema
\d public.projects

-- Check table data
SELECT * FROM public.projects LIMIT 5;

-- Check RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'projects';
```

### Monitor Queries
```sql
-- Check slow queries
SELECT query, calls, total_time, mean_time
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;

-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### Common Error Solutions

**"Column does not exist":**
```sql
-- Check if column exists
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'projects';
```

**"Foreign key constraint failed":**
```sql
-- Check referenced data exists
SELECT id FROM public.clients WHERE id = 'client-uuid-here';
```

**"Unique constraint violation":**
```sql
-- Check for duplicate values
SELECT slug, COUNT(*) 
FROM public.projects 
GROUP BY slug 
HAVING COUNT(*) > 1;
```

## 📚 Related Files

- `docs/project-structure.md` - Project organization and file locations
- `docs/api-endpoints.md` - API routes that use this database
- `docs/development-workflow.md` - Development processes and commands
