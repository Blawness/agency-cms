# Content Management Documentation

This document provides a comprehensive guide to using the Agency CMS for managing content, projects, clients, and other digital assets. It covers both the user interface and the underlying content management processes.

## 🎯 CMS Overview

The Agency CMS is a headless content management system designed specifically for web agencies to manage:

- **Portfolio Projects**: Showcase completed work and case studies
- **Client Management**: Track client relationships and project status
- **Content Marketing**: Blog posts, testimonials, and industry insights
- **Media Assets**: Images, documents, and project files
- **SEO Management**: Meta tags, structured data, and content optimization

## 🏗️ Content Architecture

### Content Types
```
Content Types
├── Projects
│   ├── Portfolio Items
│   ├── Case Studies
│   └── Work Samples
├── Clients
│   ├── Company Information
│   ├── Contact Details
│   └── Project History
├── Content
│   ├── Blog Posts
│   ├── Testimonials
│   └── Service Descriptions
└── Media
    ├── Images
    ├── Documents
    └── Videos
```

### Content Relationships
```
Project ←→ Client (Many-to-One)
Project ←→ Categories (Many-to-Many)
Project ←→ Technologies (Many-to-Many)
Blog Post ←→ Author (Many-to-One)
Blog Post ←→ Categories (Many-to-Many)
Testimonial ←→ Client (Many-to-One)
Testimonial ←→ Project (Many-to-One)
```

## 📝 Project Management

### Creating a New Project

#### 1. Basic Information
```typescript
interface ProjectBasicInfo {
  title: string;           // Project title (required)
  slug: string;            // URL-friendly identifier (required)
  description: string;     // Short description (required)
  excerpt: string;         // Brief summary for listings
  featured_image_url: string; // Main project image
}
```

**Example:**
```json
{
  "title": "E-commerce Website Redesign",
  "slug": "ecommerce-website-redesign",
  "description": "Complete redesign of an online store with improved UX and conversion optimization",
  "excerpt": "Modern e-commerce platform redesign focusing on user experience and conversion rates",
  "featured_image_url": "/images/projects/ecommerce-redesign-hero.jpg"
}
```

#### 2. Detailed Content
```typescript
interface ProjectContent {
  content: any;            // Rich content from editor (JSONB)
  gallery_urls: string[];  // Additional project images
  project_url?: string;    // Live project URL
  github_url?: string;     // Source code repository
  start_date?: string;     // Project start date
  end_date?: string;       // Project completion date
}
```

**Content Editor Structure:**
```json
{
  "content": {
    "blocks": [
      {
        "type": "hero",
        "data": {
          "title": "Project Overview",
          "subtitle": "Modern e-commerce redesign",
          "image": "/images/projects/hero.jpg"
        }
      },
      {
        "type": "text",
        "data": {
          "content": "This project involved..."
        }
      },
      {
        "type": "gallery",
        "data": {
          "images": ["/images/projects/screen1.jpg", "/images/projects/screen2.jpg"]
        }
      }
    ]
  }
}
```

#### 3. Project Metadata
```typescript
interface ProjectMetadata {
  category_id: string;     // Project category
  tags: string[];          // Searchable tags
  technologies: string[];   // Technologies used
  budget_range?: string;   // Project budget range
  team_members: string[];  // Team member IDs
  is_featured: boolean;    // Featured on homepage
  seo_title?: string;      // Custom SEO title
  seo_description?: string; // Custom SEO description
  seo_keywords?: string[]; // SEO keywords
}
```

### Project Workflow

#### Draft → Review → Published
```
1. Draft Creation
   ├── Basic information entry
   ├── Content creation
   ├── Media upload
   └── Metadata setup

2. Review Process
   ├── Content review
   ├── SEO optimization
   ├── Image optimization
   └── Final approval

3. Publication
   ├── Status change to published
   ├── SEO indexing
   ├── Social media sharing
   └── Analytics tracking
```

### Project Templates

#### Case Study Template
```typescript
interface CaseStudyTemplate {
  sections: [
    "project-overview",
    "challenge",
    "solution",
    "process",
    "results",
    "technologies",
    "testimonials"
  ];
  required_fields: [
    "title",
    "description",
    "challenge",
    "solution",
    "results",
    "client_testimonial"
  ];
}
```

#### Portfolio Template
```typescript
interface PortfolioTemplate {
  sections: [
    "project-overview",
    "gallery",
    "technologies",
    "project-link"
  ];
  required_fields: [
    "title",
    "description",
    "featured_image",
    "gallery_images"
  ];
}
```

## 👥 Client Management

### Client Profile Structure
```typescript
interface ClientProfile {
  company_name: string;    // Company name (required)
  industry: string;        // Industry sector
  website: string;         // Company website
  logo_url: string;        // Company logo
  contact_person: string;  // Primary contact
  contact_email: string;   // Contact email
  contact_phone: string;   // Contact phone
  address: any;            // Company address (JSONB)
  notes: string;           // Internal notes
  status: ClientStatus;    // Client relationship status
  lead_source: LeadSource; // How they found you
  budget_range: string;    // Typical budget range
}
```

### Client Status Management
```typescript
type ClientStatus = 'prospect' | 'active' | 'inactive' | 'lost';

interface ClientStatusWorkflow {
  prospect: {
    next_steps: ['qualification', 'proposal', 'contract'];
    actions: ['schedule_call', 'send_proposal', 'follow_up'];
  };
  active: {
    next_steps: ['project_delivery', 'maintenance', 'upsell'];
    actions: ['project_update', 'client_meeting', 'feedback_request'];
  };
  inactive: {
    next_steps: ['reengagement', 'referral_request', 'case_study'];
    actions: ['newsletter', 'case_study_share', 'referral_ask'];
  };
}
```

### Client Communication Log
```typescript
interface CommunicationLog {
  date: string;
  type: 'email' | 'call' | 'meeting' | 'proposal';
  subject: string;
  notes: string;
  next_action?: string;
  follow_up_date?: string;
  created_by: string;
}
```

## 📰 Content Management

### Blog Post Management

#### Post Structure
```typescript
interface BlogPost {
  title: string;           // Post title
  slug: string;            // URL slug
  excerpt: string;         // Post excerpt
  content: any;            // Rich content (JSONB)
  featured_image_url: string; // Hero image
  author_id: string;       // Author ID
  category_id: string;     // Category
  tags: string[];          // Tags
  status: PostStatus;      // Draft/Published/Archived
  is_featured: boolean;    // Featured post
  seo_title?: string;      // Custom SEO title
  seo_description?: string; // Custom SEO description
  seo_keywords?: string[]; // SEO keywords
  read_time: number;       // Estimated read time
  published_at: string;    // Publication date
}
```

#### Blog Workflow
```
1. Content Creation
   ├── Topic research
   ├── Outline creation
   ├── Content writing
   └── Image selection

2. Editorial Review
   ├── Content review
   ├── Fact checking
   ├── SEO optimization
   └── Image optimization

3. Publication
   ├── Final review
   ├── Status change
   ├── Social sharing
   └── Newsletter inclusion
```

### Content Editor Features

#### Rich Text Editor
```typescript
interface RichTextEditor {
  features: [
    'headings',
    'paragraphs',
    'bold_italic',
    'lists',
    'links',
    'images',
    'code_blocks',
    'quotes',
    'tables'
  ];
  media_handling: {
    image_upload: true;
    image_optimization: true;
    responsive_images: true;
    alt_text_required: true;
  };
}
```

#### Block-Based Editor
```typescript
interface BlockEditor {
  block_types: [
    'text',
    'image',
    'gallery',
    'video',
    'quote',
    'code',
    'table',
    'cta',
    'testimonial'
  ];
  block_actions: [
    'add_block',
    'delete_block',
    'move_block',
    'duplicate_block',
    'block_settings'
  ];
}
```

## 🖼️ Media Management

### Media Library Structure
```typescript
interface MediaLibrary {
  folders: {
    avatars: string;       // User profile pictures
    projects: string;      // Project images
    blog: string;          // Blog post images
    clients: string;       // Client logos
    testimonials: string;  // Testimonial images
    documents: string;     // Project documents
  };
  file_types: {
    images: ['jpg', 'jpeg', 'png', 'webp', 'svg'];
    documents: ['pdf', 'doc', 'docx', 'txt'];
    videos: ['mp4', 'webm', 'mov'];
  };
}
```

### Image Optimization
```typescript
interface ImageOptimization {
  formats: {
    webp: true;           // Modern web format
    avif: true;           // Next-gen format
    responsive: true;      // Multiple sizes
  };
  optimization: {
    quality: 85;          // JPEG quality
    compression: 'high';  // Compression level
    metadata: 'stripped'; // Remove metadata
  };
  sizes: {
    thumbnail: '150x150';
    small: '300x300';
    medium: '600x600';
    large: '1200x1200';
    original: 'full_size';
  };
}
```

### File Upload Process
```typescript
interface FileUpload {
  validation: {
    max_size: '10MB';
    allowed_types: string[];
    required_fields: ['file', 'alt_text'];
  };
  processing: {
    image_optimization: true;
    thumbnail_generation: true;
    metadata_extraction: true;
  };
  storage: {
    local: 'development';
    cloud: 'production';
    cdn: 'production';
  };
}
```

## 🔍 SEO Management

### SEO Fields
```typescript
interface SEOFields {
  title: string;           // Page title (50-60 characters)
  description: string;      // Meta description (150-160 characters)
  keywords: string[];       // Meta keywords
  canonical_url?: string;  // Canonical URL
  og_title?: string;       // Open Graph title
  og_description?: string; // Open Graph description
  og_image?: string;       // Open Graph image
  twitter_card?: string;   // Twitter card type
  structured_data?: any;   // JSON-LD structured data
}
```

### SEO Optimization Process
```
1. Keyword Research
   ├── Primary keywords
   ├── Long-tail keywords
   ├── Competitor analysis
   └── Search volume data

2. On-Page Optimization
   ├── Title tag optimization
   ├── Meta description
   ├── Header structure
   └── Content optimization

3. Technical SEO
   ├── Page speed optimization
   ├── Mobile responsiveness
   ├── Schema markup
   └── Internal linking
```

### SEO Monitoring
```typescript
interface SEOMonitoring {
  metrics: [
    'page_rank',
    'organic_traffic',
    'keyword_positions',
    'click_through_rate',
    'bounce_rate',
    'time_on_page'
  ];
  tools: [
    'google_search_console',
    'google_analytics',
    'semrush',
    'ahrefs'
  ];
}
```

## 📊 Content Analytics

### Content Performance Metrics
```typescript
interface ContentMetrics {
  views: number;           // Page views
  unique_visitors: number; // Unique visitors
  time_on_page: number;    // Average time on page
  bounce_rate: number;     // Bounce rate
  social_shares: number;   // Social media shares
  comments: number;        // User comments
  conversions: number;     // Goal conversions
}
```

### Content Analytics Dashboard
```typescript
interface AnalyticsDashboard {
  overview: {
    total_views: number;
    total_posts: number;
    average_engagement: number;
    top_performing_content: Content[];
  };
  trends: {
    views_over_time: TimeSeriesData[];
    popular_content: Content[];
    traffic_sources: SourceData[];
  };
  insights: {
    best_posting_times: string[];
    optimal_content_length: number;
    top_keywords: string[];
  };
}
```

## 🔄 Content Workflow

### Editorial Calendar
```typescript
interface EditorialCalendar {
  planned_content: {
    date: string;
    type: 'blog_post' | 'case_study' | 'newsletter';
    title: string;
    author: string;
    status: 'planned' | 'in_progress' | 'review' | 'published';
    assigned_to: string;
  }[];
  content_themes: {
    month: string;
    theme: string;
    content_ideas: string[];
  }[];
}
```

### Content Approval Process
```
1. Content Creation
   ├── Author creates content
   ├── Self-review and editing
   └── Submit for review

2. Editorial Review
   ├── Content quality check
   ├── Fact verification
   ├── SEO optimization
   └── Image optimization

3. Final Approval
   ├── Final review
   ├── Legal compliance check
   └── Publication approval

4. Publication
   ├── Status update
   ├── Social media sharing
   ├── Newsletter inclusion
   └── Analytics tracking
```

## 🚀 Content Publishing

### Publishing Options
```typescript
interface PublishingOptions {
  immediate: boolean;       // Publish immediately
  scheduled: string;        // Schedule for specific date/time
  draft: boolean;           // Save as draft
  private: boolean;         // Private content (password protected)
}
```

### Social Media Integration
```typescript
interface SocialMediaIntegration {
  platforms: [
    'twitter',
    'linkedin',
    'facebook',
    'instagram'
  ];
  auto_sharing: {
    enabled: boolean;
    platforms: string[];
    custom_message: string;
    image_selection: 'featured' | 'custom';
  };
}
```

### Content Distribution
```typescript
interface ContentDistribution {
  channels: [
    'website',
    'newsletter',
    'social_media',
    'syndication',
    'guest_posting'
  ];
  audience_segments: [
    'existing_clients',
    'prospects',
    'industry_peers',
    'potential_partners'
  ];
}
```

## 📱 Mobile Content Management

### Mobile App Features
```typescript
interface MobileCMS {
  content_creation: {
    text_editor: boolean;
    image_upload: boolean;
    media_library: boolean;
    draft_saving: boolean;
  };
  content_management: {
    view_content: boolean;
    edit_content: boolean;
    publish_content: boolean;
    analytics_view: boolean;
  };
  notifications: {
    content_approval: boolean;
    comment_notifications: boolean;
    performance_alerts: boolean;
  };
}
```

### Responsive Content
```typescript
interface ResponsiveContent {
  breakpoints: {
    mobile: '320px - 768px';
    tablet: '768px - 1024px';
    desktop: '1024px+';
  };
  content_adaptation: {
    image_sizes: string[];
    text_scaling: boolean;
    layout_adjustments: boolean;
  };
}
```

## 🔒 Content Security

### Access Control
```typescript
interface ContentAccessControl {
  roles: {
    admin: ['read', 'write', 'delete', 'publish'];
    editor: ['read', 'write', 'publish'];
    author: ['read', 'write'];
    viewer: ['read'];
  };
  content_permissions: {
    public: 'everyone';
    private: 'authenticated_users';
    restricted: 'specific_users';
    password_protected: 'password_required';
  };
}
```

### Content Backup
```typescript
interface ContentBackup {
  frequency: 'daily' | 'weekly' | 'monthly';
  retention: '30_days' | '90_days' | '1_year' | 'indefinite';
  storage: 'local' | 'cloud' | 'hybrid';
  versioning: boolean;
  recovery: {
    point_in_time: boolean;
    selective_restore: boolean;
    full_restore: boolean;
  };
}
```

This content management system provides a comprehensive solution for agencies to manage their digital content, maintain quality standards, and optimize for search engines while ensuring efficient workflows and team collaboration.
