# API Endpoints - Context Engineering Guide

This document helps developers quickly understand and debug the API endpoints for the Agency CMS. Use this as a reference when working with AI agents or troubleshooting API issues.

## 🚨 Quick API Debugging

### Common API Issues & Solutions

**"404 Not Found" Error:**
- Check if the route exists in `apps/web/app/api/`
- Verify the HTTP method (GET, POST, PUT, DELETE)
- Check if the file is properly exported

**"401 Unauthorized" Error:**
- Verify Supabase token in request headers
- Check if user is authenticated
- Verify RLS policies in database

**"422 Validation Error":**
- Check request body against Zod schema
- Verify required fields are present
- Check data types and formats

**"500 Internal Server Error":**
- Check server logs in terminal
- Verify database connection
- Check environment variables

## 🌐 API Overview

- **Base URL**: `/api`
- **Authentication**: Bearer token via Supabase Auth
- **Content Type**: `application/json`
- **Rate Limiting**: Implemented per user/IP
- **Error Format**: Consistent error response structure

## 🔐 Authentication Endpoints

### POST `/api/auth/signup`
Create a new user account.

**Request Body:**
```typescript
{
  email: string;
  password: string;
  full_name: string;
  company_name?: string;
  phone?: string;
}
```

**Response:**
```typescript
{
  success: true;
  data: {
    user: User;
    profile: Profile;
  };
}
```

**Common Issues:**
```typescript
// Check if user already exists
const { data: existingUser } = await supabase.auth.getUser();

// Verify email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  throw new Error('Invalid email format');
}
```

### POST `/api/auth/signin`
Sign in existing user.

**Request Body:**
```typescript
{
  email: string;
  password: string;
}
```

**Response:**
```typescript
{
  success: true;
  data: {
    user: User;
    profile: Profile;
    session: Session;
  };
}
```

**Debugging:**
```typescript
// Check authentication status
const { data: { session } } = await supabase.auth.getSession();

// Verify user exists
const { data: user } = await supabase.auth.getUser();
```

### POST `/api/auth/signout`
Sign out current user.

**Headers:**
```typescript
{
  Authorization: `Bearer ${session.access_token}`
}
```

**Response:**
```typescript
{
  success: true;
  message: 'Signed out successfully';
}
```

## 👥 User Management Endpoints

### GET `/api/users/profile`
Get current user profile.

**Headers:**
```typescript
{
  Authorization: `Bearer ${session.access_token}`
}
```

**Response:**
```typescript
{
  success: true;
  data: Profile;
}
```

**Error Handling:**
```typescript
// Check if user is authenticated
if (!user) {
  return NextResponse.json(
    { success: false, error: { code: 'UNAUTHORIZED', message: 'User not authenticated' } },
    { status: 401 }
  );
}

// Get profile with error handling
const { data: profile, error } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', user.id)
  .single();

if (error) {
  console.error('Profile fetch error:', error);
  return NextResponse.json(
    { success: false, error: { code: 'PROFILE_NOT_FOUND', message: 'Profile not found' } },
    { status: 404 }
  );
}
```

### PUT `/api/users/profile`
Update user profile.

**Request Body:**
```typescript
{
  full_name?: string;
  company_name?: string;
  phone?: string;
  bio?: string;
  avatar_url?: string;
}
```

**Validation:**
```typescript
// packages/api/validators/user.ts
export const updateProfileSchema = z.object({
  full_name: z.string().min(1).max(100).optional(),
  company_name: z.string().max(100).optional(),
  phone: z.string().max(20).optional(),
  bio: z.string().max(500).optional(),
  avatar_url: z.string().url().optional(),
});
```

## 📁 Project Management Endpoints

### GET `/api/projects`
Get projects with filtering and pagination.

**Query Parameters:**
```typescript
{
  status?: 'draft' | 'in_progress' | 'review' | 'completed' | 'archived';
  client_id?: string;
  category_id?: string;
  is_featured?: boolean;
  page?: number;
  limit?: number;
  search?: string;
}
```

**Response:**
```typescript
{
  success: true;
  data: {
    projects: Project[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}
```

**Implementation Example:**
```typescript
// apps/web/app/api/projects/route.ts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const clientId = searchParams.get('client_id');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search');

    let query = supabase
      .from('projects')
      .select(`
        *,
        client:clients(company_name, logo_url),
        category:categories(name, color)
      `);

    // Apply filters
    if (status) query = query.eq('status', status);
    if (clientId) query = query.eq('client_id', clientId);
    if (search) query = query.ilike('title', `%${search}%`);

    // Apply pagination
    const offset = (page - 1) * limit;
    query = query.range(offset, offset + limit - 1);

    const { data: projects, error, count } = await query;

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data: {
        projects,
        pagination: {
          page,
          limit,
          total: count || 0,
          totalPages: Math.ceil((count || 0) / limit),
        },
      },
    });
  } catch (error) {
    console.error('Projects fetch error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'FETCH_ERROR', message: 'Failed to fetch projects' } },
      { status: 500 }
    );
  }
}
```

### POST `/api/projects`
Create a new project.

**Request Body:**
```typescript
{
  title: string;
  slug: string;
  description?: string;
  content?: any;
  client_id?: string;
  status: 'draft' | 'in_progress' | 'review' | 'completed' | 'archived';
  category_id?: string;
  tags?: string[];
  technologies?: string[];
  is_featured?: boolean;
  seo_title?: string;
  seo_description?: string;
}
```

**Validation & Creation:**
```typescript
// Validate request body
const validatedData = createProjectSchema.parse(await request.json());

// Check if slug is unique
const { data: existingProject } = await supabase
  .from('projects')
  .select('id')
  .eq('slug', validatedData.slug)
  .single();

if (existingProject) {
  return NextResponse.json(
    { success: false, error: { code: 'SLUG_EXISTS', message: 'Project slug already exists' } },
    { status: 409 }
  );
}

// Create project
const { data: project, error } = await supabase
  .from('projects')
  .insert([validatedData])
  .select()
  .single();

if (error) throw error;
```

### PUT `/api/projects/[id]`
Update existing project.

**URL Parameters:**
```typescript
{
  id: string; // Project UUID
}
```

**Request Body:**
```typescript
{
  title?: string;
  description?: string;
  content?: any;
  status?: 'draft' | 'in_progress' | 'review' | 'completed' | 'archived';
  // ... other optional fields
}
```

**Authorization Check:**
```typescript
// Check if user can edit this project
const { data: project } = await supabase
  .from('projects')
  .select('author_id')
  .eq('id', projectId)
  .single();

if (!project) {
  return NextResponse.json(
    { success: false, error: { code: 'PROJECT_NOT_FOUND', message: 'Project not found' } },
    { status: 404 }
  );
}

// Check permissions (admin or project owner)
const { data: { user } } = await supabase.auth.getUser();
const { data: profile } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', user?.id)
  .single();

const canEdit = profile?.role === 'admin' || project.author_id === user?.id;

if (!canEdit) {
  return NextResponse.json(
    { success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } },
    { status: 403 }
  );
}
```

## 🏢 Client Management Endpoints

### GET `/api/clients`
Get clients with filtering.

**Query Parameters:**
```typescript
{
  is_active?: boolean;
  industry?: string;
  search?: string;
  page?: number;
  limit?: number;
}
```

### POST `/api/clients`
Create new client.

**Request Body:**
```typescript
{
  company_name: string;
  contact_person?: string;
  email: string;
  phone?: string;
  website?: string;
  industry?: string;
  description?: string;
}
```

## 📝 Content Management Endpoints

### GET `/api/content`
Get content items by type.

**Query Parameters:**
```typescript
{
  content_type: 'blog_post' | 'testimonial' | 'service' | 'case_study';
  status?: 'draft' | 'review' | 'published' | 'archived';
  author_id?: string;
  tags?: string[];
  page?: number;
  limit?: number;
}
```

### POST `/api/content`
Create new content item.

**Request Body:**
```typescript
{
  title: string;
  slug: string;
  content_type: 'blog_post' | 'testimonial' | 'service' | 'case_study';
  content: any;
  author_id: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  tags?: string[];
  seo_title?: string;
  seo_description?: string;
}
```

## 📊 Analytics Endpoints

### POST `/api/analytics/page-view`
Track page view.

**Request Body:**
```typescript
{
  page_type: 'project' | 'blog' | 'home' | 'contact';
  page_id?: string;
  referrer?: string;
  session_id?: string;
}
```

**Implementation:**
```typescript
// Track page view
const { error } = await supabase
  .from('page_views')
  .insert([{
    page_type,
    page_id,
    referrer,
    session_id,
    user_id: user?.id || null,
    visitor_ip: request.headers.get('x-forwarded-for') || 'unknown',
    user_agent: request.headers.get('user-agent') || 'unknown',
  }]);

if (error) {
  console.error('Page view tracking error:', error);
  // Don't fail the request for analytics errors
}
```

## 📁 File Upload Endpoints

### POST `/api/upload`
Upload file to Supabase Storage.

**Request Body:**
```typescript
FormData with:
- file: File
- bucket: string
- path?: string
- metadata?: object
```

**Response:**
```typescript
{
  success: true;
  data: {
    url: string;
    filename: string;
    size: number;
    mime_type: string;
  };
}
```

**File Upload Implementation:**
```typescript
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const bucket = formData.get('bucket') as string;
    const path = formData.get('path') as string;

    if (!file || !bucket) {
      return NextResponse.json(
        { success: false, error: { code: 'MISSING_FIELDS', message: 'File and bucket are required' } },
        { status: 400 }
      );
    }

    // Validate file type and size
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: { code: 'FILE_TOO_LARGE', message: 'File size exceeds 10MB limit' } },
        { status: 400 }
      );
    }

    // Upload to Supabase Storage
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path ? `${path}/${fileName}` : fileName;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    if (error) throw error;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return NextResponse.json({
      success: true,
      data: {
        url: publicUrl,
        filename: fileName,
        size: file.size,
        mime_type: file.type,
      },
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'UPLOAD_ERROR', message: 'Failed to upload file' } },
      { status: 500 }
    );
  }
}
```

## 🔍 Search Endpoints

### GET `/api/search`
Global search across projects, content, and clients.

**Query Parameters:**
```typescript
{
  q: string; // Search query
  type?: 'projects' | 'content' | 'clients' | 'all';
  page?: number;
  limit?: number;
}
```

**Search Implementation:**
```typescript
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const type = searchParams.get('type') || 'all';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!query) {
      return NextResponse.json(
        { success: false, error: { code: 'MISSING_QUERY', message: 'Search query is required' } },
        { status: 400 }
      );
    }

    const results: any[] = [];

    // Search projects
    if (type === 'all' || type === 'projects') {
      const { data: projects } = await supabase
        .from('projects')
        .select('id, title, slug, description, status')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
        .eq('status', 'published')
        .limit(limit);

      if (projects) {
        results.push(...projects.map(p => ({ ...p, type: 'project' })));
      }
    }

    // Search content
    if (type === 'all' || type === 'content') {
      const { data: content } = await supabase
        .from('content')
        .select('id, title, slug, content_type, status')
        .or(`title.ilike.%${query}%`)
        .eq('status', 'published')
        .limit(limit);

      if (content) {
        results.push(...content.map(c => ({ ...c, type: 'content' })));
      }
    }

    // Search clients
    if (type === 'all' || type === 'clients') {
      const { data: clients } = await supabase
        .from('clients')
        .select('id, company_name, industry, description')
        .or(`company_name.ilike.%${query}%,industry.ilike.%${query}%`)
        .eq('is_active', true)
        .limit(limit);

      if (clients) {
        results.push(...clients.map(c => ({ ...c, type: 'client' })));
      }
    }

    // Sort by relevance (simple implementation)
    const sortedResults = results.sort((a, b) => {
      const aScore = (a.title || a.company_name || '').toLowerCase().includes(query.toLowerCase()) ? 2 : 1;
      const bScore = (b.title || b.company_name || '').toLowerCase().includes(query.toLowerCase()) ? 2 : 1;
      return bScore - aScore;
    });

    return NextResponse.json({
      success: true,
      data: {
        results: sortedResults.slice(0, limit),
        query,
        total: sortedResults.length,
      },
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'SEARCH_ERROR', message: 'Search failed' } },
      { status: 500 }
    );
  }
}
```

## 🚨 Error Handling

### Standard Error Response Format
```typescript
{
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}
```

### Common Error Codes
```typescript
const ERROR_CODES = {
  UNAUTHORIZED: 'User not authenticated',
  FORBIDDEN: 'Insufficient permissions',
  NOT_FOUND: 'Resource not found',
  VALIDATION_ERROR: 'Invalid request data',
  DUPLICATE_ENTRY: 'Resource already exists',
  DATABASE_ERROR: 'Database operation failed',
  UPLOAD_ERROR: 'File upload failed',
  RATE_LIMITED: 'Too many requests',
} as const;
```

### Error Handler Utility
```typescript
// packages/api/utils/error-handler.ts
export function handleApiError(error: any, context: string) {
  console.error(`${context} error:`, error);

  if (error.code === 'PGRST116') {
    return {
      success: false,
      error: { code: 'NOT_FOUND', message: 'Resource not found' },
    };
  }

  if (error.code === '23505') {
    return {
      success: false,
      error: { code: 'DUPLICATE_ENTRY', message: 'Resource already exists' },
    };
  }

  return {
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
  };
}
```

## 🔒 Security & Rate Limiting

### Rate Limiting Implementation
```typescript
// packages/api/utils/rate-limiter.ts
import { NextRequest, NextResponse } from 'next/server';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(request: NextRequest, limit: number = 100, windowMs: number = 60000) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  const windowStart = now - windowMs;

  const userRateLimit = rateLimitMap.get(ip);
  
  if (!userRateLimit || userRateLimit.resetTime < now) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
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
```

### CORS Configuration
```typescript
// apps/web/app/api/[...route]/route.ts
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
```

## 📚 Related Files

- `docs/project-structure.md` - Project organization and file locations
- `docs/database-schema.md` - Database structure and relationships
- `docs/development-workflow.md` - Development processes and commands
