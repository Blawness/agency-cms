# API Endpoints Documentation

This document provides a complete reference for all API endpoints in the Agency CMS. The API follows RESTful principles and uses Next.js API routes with proper authentication, validation, and error handling.

## 🌐 API Overview

- **Base URL**: `/api`
- **Authentication**: Bearer token via Supabase Auth
- **Content Type**: `application/json`
- **Rate Limiting**: Implemented per user/IP
- **Versioning**: v1 (future consideration)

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
  success: boolean;
  user: {
    id: string;
    email: string;
    full_name: string;
    role: 'client';
  };
  message: string;
}
```

**Error Codes:**
- `400` - Invalid input data
- `409` - Email already exists
- `500` - Server error

### POST `/api/auth/signin`
Authenticate user and return access token.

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
  success: boolean;
  user: {
    id: string;
    email: string;
    full_name: string;
    role: string;
    avatar_url?: string;
  };
  access_token: string;
  refresh_token: string;
}
```

**Error Codes:**
- `400` - Invalid credentials
- `401` - Authentication failed
- `500` - Server error

### POST `/api/auth/signout`
Sign out user and invalidate tokens.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```typescript
{
  success: boolean;
  message: string;
}
```

### POST `/api/auth/refresh`
Refresh access token using refresh token.

**Request Body:**
```typescript
{
  refresh_token: string;
}
```

**Response:**
```typescript
{
  success: boolean;
  access_token: string;
  expires_in: number;
}
```

## 👥 User Management Endpoints

### GET `/api/users/profile`
Get current user's profile information.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```typescript
{
  success: boolean;
  profile: {
    id: string;
    email: string;
    full_name: string;
    avatar_url?: string;
    role: string;
    company_name?: string;
    phone?: string;
    bio?: string;
    created_at: string;
    updated_at: string;
  };
}
```

### PUT `/api/users/profile`
Update current user's profile.

**Headers:**
```
Authorization: Bearer <access_token>
```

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

**Response:**
```typescript
{
  success: boolean;
  profile: Profile;
  message: string;
}
```

### GET `/api/users/team`
Get all team members (admin/manager only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `role` - Filter by role
- `is_active` - Filter by active status
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

**Response:**
```typescript
{
  success: boolean;
  team: Profile[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}
```

## 🎯 Project Management Endpoints

### GET `/api/projects`
Get all published projects (public) or user's projects (authenticated).

**Query Parameters:**
- `category` - Filter by category slug
- `technology` - Filter by technology
- `status` - Filter by project status
- `featured` - Show only featured projects
- `page` - Page number
- `limit` - Items per page

**Response:**
```typescript
{
  success: boolean;
  projects: {
    id: string;
    title: string;
    slug: string;
    description: string;
    excerpt: string;
    featured_image_url?: string;
    category: {
      id: string;
      name: string;
      slug: string;
      color: string;
    };
    tags: string[];
    technologies: string[];
    status: string;
    is_featured: boolean;
    view_count: number;
    created_at: string;
  }[];
  pagination: PaginationInfo;
}
```

### GET `/api/projects/[slug]`
Get a specific project by slug.

**Response:**
```typescript
{
  success: boolean;
  project: {
    id: string;
    title: string;
    slug: string;
    description: string;
    content: any; // JSONB content
    excerpt: string;
    featured_image_url?: string;
    gallery_urls: string[];
    client: {
      id: string;
      company_name: string;
      logo_url?: string;
    };
    category: ProjectCategory;
    tags: string[];
    technologies: string[];
    project_url?: string;
    github_url?: string;
    start_date?: string;
    end_date?: string;
    budget_range?: string;
    team_members: Profile[];
    is_featured: boolean;
    view_count: number;
    seo_title?: string;
    seo_description?: string;
    seo_keywords?: string[];
    created_at: string;
    updated_at: string;
  };
}
```

### POST `/api/projects`
Create a new project (admin/manager only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```typescript
{
  title: string;
  slug: string;
  description: string;
  content: any;
  excerpt?: string;
  featured_image_url?: string;
  gallery_urls?: string[];
  client_id?: string;
  category_id?: string;
  tags?: string[];
  technologies?: string[];
  project_url?: string;
  github_url?: string;
  start_date?: string;
  end_date?: string;
  budget_range?: string;
  team_members?: string[];
  is_featured?: boolean;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string[];
}
```

**Response:**
```typescript
{
  success: boolean;
  project: Project;
  message: string;
}
```

### PUT `/api/projects/[id]`
Update an existing project (admin/manager only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:** Same as POST, but all fields are optional.

### DELETE `/api/projects/[id]`
Delete a project (admin only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```typescript
{
  success: boolean;
  message: string;
}
```

### POST `/api/projects/[id]/publish`
Publish/unpublish a project (admin/manager only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```typescript
{
  is_published: boolean;
}
```

## 🏢 Client Management Endpoints

### GET `/api/clients`
Get all clients (team members only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `status` - Filter by client status
- `industry` - Filter by industry
- `page` - Page number
- `limit` - Items per page

**Response:**
```typescript
{
  success: boolean;
  clients: {
    id: string;
    company_name: string;
    industry?: string;
    website?: string;
    logo_url?: string;
    contact_person: string;
    contact_email: string;
    status: string;
    project_count: number;
    total_revenue: number;
    last_contact_date?: string;
    created_at: string;
  }[];
  pagination: PaginationInfo;
}
```

### GET `/api/clients/[id]`
Get a specific client by ID.

**Response:**
```typescript
{
  success: boolean;
  client: {
    id: string;
    company_name: string;
    industry?: string;
    website?: string;
    logo_url?: string;
    contact_person: string;
    contact_email: string;
    contact_phone?: string;
    address?: any;
    notes?: string;
    status: string;
    lead_source?: string;
    budget_range?: string;
    project_count: number;
    total_revenue: number;
    last_contact_date?: string;
    projects: Project[];
    created_at: string;
    updated_at: string;
  };
}
```

### POST `/api/clients`
Create a new client (admin/manager only).

**Request Body:**
```typescript
{
  company_name: string;
  industry?: string;
  website?: string;
  logo_url?: string;
  contact_person: string;
  contact_email: string;
  contact_phone?: string;
  address?: any;
  notes?: string;
  lead_source?: string;
  budget_range?: string;
}
```

### PUT `/api/clients/[id]`
Update an existing client (admin/manager only).

### DELETE `/api/clients/[id]`
Delete a client (admin only).

## 📝 Content Management Endpoints

### GET `/api/blog/posts`
Get all published blog posts.

**Query Parameters:**
- `category` - Filter by category slug
- `tag` - Filter by tag
- `author` - Filter by author ID
- `featured` - Show only featured posts
- `page` - Page number
- `limit` - Items per page

**Response:**
```typescript
{
  success: boolean;
  posts: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    featured_image_url?: string;
    author: {
      id: string;
      full_name: string;
      avatar_url?: string;
    };
    category: BlogCategory;
    tags: string[];
    read_time: number;
    view_count: number;
    published_at: string;
  }[];
  pagination: PaginationInfo;
}
```

### GET `/api/blog/posts/[slug]`
Get a specific blog post by slug.

### POST `/api/blog/posts`
Create a new blog post (admin/manager/designer only).

### PUT `/api/blog/posts/[id]`
Update an existing blog post.

### DELETE `/api/blog/posts/[id]`
Delete a blog post (admin only).

## 💬 Testimonials Endpoints

### GET `/api/testimonials`
Get all approved testimonials.

**Query Parameters:**
- `featured` - Show only featured testimonials
- `client_id` - Filter by client
- `project_id` - Filter by project
- `rating` - Filter by rating

### POST `/api/testimonials`
Submit a new testimonial (public).

**Request Body:**
```typescript
{
  client_id?: string;
  project_id?: string;
  content: string;
  rating: number;
  author_name: string;
  author_title?: string;
  author_company?: string;
  author_avatar_url?: string;
}
```

### PUT `/api/testimonials/[id]/approve`
Approve a testimonial (admin only).

### DELETE `/api/testimonials/[id]`
Delete a testimonial (admin only).

## 📊 Analytics Endpoints

### POST `/api/analytics/pageview`
Track a page view.

**Request Body:**
```typescript
{
  page_type: string;
  page_id?: string;
  referrer?: string;
  session_id?: string;
}
```

### GET `/api/analytics/dashboard`
Get analytics dashboard data (admin/manager only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `period` - Time period (day, week, month, year)
- `start_date` - Start date
- `end_date` - End date

**Response:**
```typescript
{
  success: boolean;
  data: {
    total_views: number;
    unique_visitors: number;
    top_pages: Array<{
      page_type: string;
      page_id?: string;
      title: string;
      views: number;
    }>;
    top_referrers: Array<{
      referrer: string;
      visits: number;
    }>;
    page_views_by_date: Array<{
      date: string;
      views: number;
    }>;
  };
}
```

## 📧 Contact & Lead Management

### POST `/api/contact/submit`
Submit a contact form.

**Request Body:**
```typescript
{
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  source?: string;
}
```

### GET `/api/contact/submissions`
Get all contact submissions (admin/manager only).

### PUT `/api/contact/submissions/[id]`
Update submission status.

### DELETE `/api/contact/submissions/[id]`
Delete a submission (admin only).

## 🗂️ Category Management

### GET `/api/categories/projects`
Get all project categories.

### GET `/api/categories/blog`
Get all blog categories.

### POST `/api/categories`
Create a new category (admin only).

### PUT `/api/categories/[id]`
Update a category (admin only).

### DELETE `/api/categories/[id]`
Delete a category (admin only).

## 🔍 Search Endpoints

### GET `/api/search`
Search across projects, blog posts, and clients.

**Query Parameters:**
- `q` - Search query
- `type` - Content type (projects, blog, clients, all)
- `category` - Filter by category
- `page` - Page number
- `limit` - Items per page

**Response:**
```typescript
{
  success: boolean;
  results: {
    projects: Project[];
    blog_posts: BlogPost[];
    clients: Client[];
  };
  total_results: number;
  pagination: PaginationInfo;
}
```

## 📁 File Upload Endpoints

### POST `/api/upload/image`
Upload an image file.

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `file` - Image file
- `folder` - Storage folder (avatars, projects, blog, etc.)
- `alt_text` - Alt text for accessibility

**Response:**
```typescript
{
  success: boolean;
  file: {
    url: string;
    filename: string;
    size: number;
    mime_type: string;
  };
}
```

### DELETE `/api/upload/[filename]`
Delete an uploaded file (admin only).

## 🚨 Error Handling

All API endpoints return consistent error responses:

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

**Common Error Codes:**
- `VALIDATION_ERROR` - Invalid input data
- `AUTHENTICATION_ERROR` - Invalid or missing token
- `AUTHORIZATION_ERROR` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `CONFLICT` - Resource already exists
- `INTERNAL_ERROR` - Server error

## 📚 Rate Limiting

- **Public endpoints**: 100 requests per minute per IP
- **Authenticated endpoints**: 1000 requests per minute per user
- **File uploads**: 10 uploads per minute per user
- **Contact forms**: 5 submissions per minute per IP

## 🔒 Security Considerations

1. **Authentication**: All protected endpoints require valid JWT tokens
2. **Authorization**: Role-based access control for admin functions
3. **Input Validation**: Zod schemas for all request data
4. **SQL Injection**: Parameterized queries via Supabase
5. **XSS Protection**: Content sanitization for user inputs
6. **CORS**: Configured for specific domains
7. **Rate Limiting**: Prevents abuse and DDoS attacks

## 🧪 Testing Endpoints

### GET `/api/health`
Health check endpoint.

**Response:**
```typescript
{
  status: 'healthy';
  timestamp: string;
  version: string;
  environment: string;
}
```

This API structure provides a comprehensive foundation for managing all aspects of the agency CMS while maintaining security, performance, and scalability.
