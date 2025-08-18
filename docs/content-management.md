# Content Management - Context Engineering Guide

This document helps developers quickly understand and debug the content management system for the Agency CMS. Use this as a reference when working with AI agents or troubleshooting CMS issues.

## 🚨 Quick CMS Debugging

### Common CMS Issues & Solutions

**"Content not saving" Error:**
- Check if user has proper permissions
- Verify form validation is passing
- Check database connection and RLS policies
- Look for JavaScript errors in console

**"Image not uploading" Error:**
- Check file size limits (10MB default)
- Verify file type is allowed
- Check Supabase Storage bucket permissions
- Verify environment variables for storage

**"Rich text editor not working" Error:**
- Check if editor component is properly imported
- Verify editor dependencies are installed
- Check for CSS conflicts with Tamagui
- Look for JavaScript errors in console

**"Content not displaying" Error:**
- Check if content is published
- Verify content status in database
- Check if user has access permissions
- Look for API endpoint errors

## 🎯 CMS Overview

The Agency CMS manages:
- **Portfolio Projects**: Client work and case studies
- **Client Management**: Company information and relationships
- **Content Marketing**: Blog posts, testimonials, services
- **Media Assets**: Images, documents, project files
- **SEO Management**: Meta tags, structured data, optimization

## 🏗️ Content Architecture

### Content Types Structure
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
```typescript
// Project can have multiple relationships
interface Project {
  id: string;
  title: string;
  client_id?: string;        // Links to client
  category_id?: string;       // Links to category
  tags: string[];            // Multiple tags
  technologies: string[];     // Multiple technologies
  media: Media[];            // Multiple media files
  author_id: string;         // Links to user profile
}

// Client can have multiple projects
interface Client {
  id: string;
  company_name: string;
  projects: Project[];       // One-to-many with projects
  testimonials: Testimonial[]; // One-to-many with testimonials
}
```

## 📝 Content Creation Workflow

### Project Creation Process
```typescript
// 1. Basic Information
interface ProjectBasicInfo {
  title: string;           // Required
  slug: string;            // Required, URL-friendly
  description: string;     // Required
  excerpt: string;         // Brief summary for listings
  featured_image_url: string; // Main project image
}

// 2. Content Details
interface ProjectContent {
  content: any;            // Rich text content from editor
  gallery_urls: string[];  // Additional project images
  project_url?: string;    // Live project link
  github_url?: string;     // Source code link
}

// 3. Categorization
interface ProjectCategorization {
  category_id?: string;    // Project category
  tags: string[];          // Searchable tags
  technologies: string[];  // Technologies used
  is_featured: boolean;    // Featured on homepage
}

// 4. SEO Information
interface ProjectSEO {
  seo_title?: string;      // Custom page title
  seo_description?: string; // Meta description
  seo_keywords?: string[]; // Meta keywords
}
```

### Content Editor Implementation
```typescript
// packages/ui/components/content/ContentEditor.tsx
interface ContentEditorProps {
  value: any;
  onChange: (content: any) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export function ContentEditor({
  value,
  onChange,
  placeholder = 'Start writing...',
  readOnly = false,
}: ContentEditorProps) {
  const [editor, setEditor] = useState<any>(null);

  const handleEditorReady = (editorInstance: any) => {
    setEditor(editorInstance);
  };

  const handleChange = (content: any) => {
    onChange(content);
  };

  return (
    <Stack gap="$md">
      <Stack
        borderWidth={1}
        borderColor="$neutral300"
        borderRadius="$md"
        minHeight={300}
      >
        {readOnly ? (
          <div
            dangerouslySetInnerHTML={{ __html: value }}
            style={{ padding: '16px' }}
          />
        ) : (
          <Editor
            onReady={handleEditorReady}
            onChange={handleChange}
            init={{
              height: 300,
              menubar: false,
              plugins: [
                'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                'preview', 'anchor', 'searchreplace', 'visualblocks', 'code',
                'fullscreen', 'insertdatetime', 'media', 'table', 'code', 'help',
                'wordcount'
              ],
              toolbar: 'undo redo | blocks | ' +
                'bold italic forecolor | alignleft aligncenter ' +
                'alignright alignjustify | bullist numlist outdent indent | ' +
                'removeformat | help',
              content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
            }}
          />
        )}
      </Stack>
      
      {!readOnly && (
        <Text fontSize="$sm" color="$neutral500">
          Use the toolbar above to format your content
        </Text>
      )}
    </Stack>
  );
}
```

### Form Validation
```typescript
// packages/api/validators/project.ts
import { z } from 'zod';

export const createProjectSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(200, 'Title must be less than 200 characters'),
  
  slug: z.string()
    .min(1, 'Slug is required')
    .max(100, 'Slug must be less than 100 characters')
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  
  description: z.string()
    .min(1, 'Description is required')
    .max(1000, 'Description must be less than 1000 characters'),
  
  content: z.any().optional(),
  
  client_id: z.string().uuid().optional(),
  
  status: z.enum(['draft', 'in_progress', 'review', 'completed', 'archived']),
  
  category_id: z.string().uuid().optional(),
  
  tags: z.array(z.string()).optional(),
  
  technologies: z.array(z.string()).optional(),
  
  is_featured: z.boolean().optional(),
  
  seo_title: z.string().max(60, 'SEO title must be less than 60 characters').optional(),
  
  seo_description: z.string().max(160, 'SEO description must be less than 160 characters').optional(),
});

export const updateProjectSchema = createProjectSchema.partial();
```

## 🖼️ Media Management

### File Upload System
```typescript
// packages/ui/components/media/FileUpload.tsx
interface FileUploadProps {
  onUpload: (file: File) => Promise<string>;
  acceptedTypes?: string[];
  maxSize?: number;
  multiple?: boolean;
  onError?: (error: string) => void;
}

export function FileUpload({
  onUpload,
  acceptedTypes = ['image/*', 'application/pdf'],
  maxSize = 10 * 1024 * 1024, // 10MB
  multiple = false,
  onError,
}: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    // Validate file type
    if (!acceptedTypes.some(type => {
      if (type.endsWith('/*')) {
        return file.type.startsWith(type.slice(0, -1));
      }
      return file.type === type;
    })) {
      onError?.(`File type ${file.type} is not allowed`);
      return;
    }

    // Validate file size
    if (file.size > maxSize) {
      onError?.(`File size ${(file.size / 1024 / 1024).toFixed(2)}MB exceeds limit`);
      return;
    }

    setIsUploading(true);
    try {
      const url = await onUpload(file);
      // Handle successful upload
    } catch (error) {
      onError?.(error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <Stack
      borderWidth={2}
      borderColor={dragActive ? '$primary' : '$neutral300'}
      borderStyle="dashed"
      borderRadius="$lg"
      padding="$xl"
      alignItems="center"
      justifyContent="center"
      backgroundColor={dragActive ? '$primary50' : '$neutral50'}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onDragEnter={() => setDragActive(true)}
      onDragLeave={() => setDragActive(false)}
    >
      {isUploading ? (
        <Stack alignItems="center" gap="$md">
          <Spinner size="large" />
          <Text>Uploading...</Text>
        </Stack>
      ) : (
        <Stack alignItems="center" gap="$md">
          <Icon name="upload" size={48} color="$neutral400" />
          <Text fontSize="$lg" fontWeight="$semibold" color="$neutral600">
            Drop files here or click to upload
          </Text>
          <Text fontSize="$sm" color="$neutral500" textAlign="center">
            Supported formats: {acceptedTypes.join(', ')}
            <br />
            Max size: {(maxSize / 1024 / 1024).toFixed(0)}MB
          </Text>
          <input
            type="file"
            accept={acceptedTypes.join(',')}
            multiple={multiple}
            onChange={(e) => {
              if (e.target.files?.[0]) {
                handleFile(e.target.files[0]);
              }
            }}
            style={{ display: 'none' }}
            id="file-upload"
          />
          <Button asChild>
            <label htmlFor="file-upload">
              Choose Files
            </label>
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
```

### Media Library
```typescript
// packages/ui/components/media/MediaLibrary.tsx
interface MediaLibraryProps {
  onSelect: (media: Media) => void;
  selectedMedia?: Media[];
  multiple?: boolean;
  filterType?: string;
}

export function MediaLibrary({
  onSelect,
  selectedMedia = [],
  multiple = false,
  filterType,
}: MediaLibraryProps) {
  const [media, setMedia] = useState<Media[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchMedia();
  }, [filterType]);

  const fetchMedia = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('media')
        .select('*')
        .eq('mime_type', filterType)
        .ilike('filename', `%${searchQuery}%`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMedia(data || []);
    } catch (error) {
      console.error('Failed to fetch media:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (media: Media) => {
    if (multiple) {
      // Toggle selection
      const isSelected = selectedMedia.some(m => m.id === media.id);
      if (isSelected) {
        onSelect(media); // Remove from selection
      } else {
        onSelect(media); // Add to selection
      }
    } else {
      onSelect(media);
    }
  };

  return (
    <Stack gap="$lg">
      {/* Search */}
      <Input
        placeholder="Search media files..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        leftIcon={<Icon name="search" size={20} />}
        onBlur={fetchMedia}
      />

      {/* Media Grid */}
      {isLoading ? (
        <Stack alignItems="center" padding="$xl">
          <Spinner size="large" />
          <Text>Loading media...</Text>
        </Stack>
      ) : (
        <Stack
          flexDirection="row"
          flexWrap="wrap"
          gap="$md"
          justifyContent="center"
        >
          {media.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => handleSelect(item)}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  borderWidth: 2,
                  borderColor: selectedMedia.some(m => m.id === item.id) 
                    ? '$primary' 
                    : 'transparent',
                  borderRadius: '$md',
                  overflow: 'hidden',
                },
              ]}
            >
              {item.mime_type.startsWith('image/') ? (
                <Image
                  source={{ uri: item.url }}
                  style={{ width: 120, height: 120 }}
                  resizeMode="cover"
                />
              ) : (
                <Stack
                  width={120}
                  height={120}
                  backgroundColor="$neutral100"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Icon name="file" size={48} color="$neutral400" />
                  <Text fontSize="$xs" color="$neutral500" textAlign="center">
                    {item.original_name}
                  </Text>
                </Stack>
              )}
            </Pressable>
          ))}
        </Stack>
      )}

      {media.length === 0 && !isLoading && (
        <Stack alignItems="center" padding="$xl">
          <Text color="$neutral500">No media files found</Text>
        </Stack>
      )}
    </Stack>
  );
}
```

## 🔄 Content Workflow

### Content Status Management
```typescript
// Content workflow states
type ContentStatus = 'draft' | 'review' | 'published' | 'archived';

// Workflow transitions
const WORKFLOW_TRANSITIONS = {
  draft: ['review', 'archived'],
  review: ['published', 'draft', 'archived'],
  published: ['archived', 'draft'],
  archived: ['draft'],
} as const;

// Check if transition is allowed
function canTransition(from: ContentStatus, to: ContentStatus): boolean {
  return WORKFLOW_TRANSITIONS[from]?.includes(to) || false;
}

// Get available transitions for current status
function getAvailableTransitions(currentStatus: ContentStatus): ContentStatus[] {
  return WORKFLOW_TRANSITIONS[currentStatus] || [];
}
```

### Content Approval Process
```typescript
// packages/ui/components/content/ContentApproval.tsx
interface ContentApprovalProps {
  content: {
    id: string;
    title: string;
    status: ContentStatus;
    author_id: string;
  };
  onStatusChange: (status: ContentStatus) => Promise<void>;
  currentUserRole: string;
}

export function ContentApproval({
  content,
  onStatusChange,
  currentUserRole,
}: ContentApprovalProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [comment, setComment] = useState('');

  const canApprove = currentUserRole === 'admin' || currentUserRole === 'manager';
  const canPublish = currentUserRole === 'admin';
  const availableTransitions = getAvailableTransitions(content.status);

  const handleStatusChange = async (newStatus: ContentStatus) => {
    if (!canTransition(content.status, newStatus)) {
      alert('Invalid status transition');
      return;
    }

    setIsUpdating(true);
    try {
      await onStatusChange(newStatus);
      
      // Log the status change
      await supabase.from('content_status_changes').insert({
        content_id: content.id,
        from_status: content.status,
        to_status: newStatus,
        changed_by: currentUser.id,
        comment: comment,
      });
      
      setComment('');
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update status');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Stack gap="$md" padding="$lg" backgroundColor="$neutral50" borderRadius="$md">
      <Text fontSize="$lg" fontWeight="$semibold">
        Content Approval
      </Text>
      
      <Stack gap="$sm">
        <Text fontSize="$sm" color="$neutral600">
          Current Status: <Text fontWeight="$semibold">{content.status}</Text>
        </Text>
        
        <Text fontSize="$sm" color="$neutral600">
          Author: {content.author_id}
        </Text>
      </Stack>

      {canApprove && availableTransitions.length > 0 && (
        <Stack gap="$sm">
          <Text fontSize="$sm" fontWeight="$medium">
            Available Actions:
          </Text>
          
          <Stack flexDirection="row" gap="$sm" flexWrap="wrap">
            {availableTransitions.map((status) => (
              <Button
                key={status}
                variant={status === 'published' ? 'primary' : 'outline'}
                size="sm"
                onPress={() => handleStatusChange(status)}
                disabled={isUpdating || (status === 'published' && !canPublish)}
              >
                {status === 'published' ? 'Publish' : 
                 status === 'review' ? 'Send for Review' :
                 status === 'draft' ? 'Return to Draft' :
                 'Archive'}
              </Button>
            ))}
          </Stack>
        </Stack>
      )}

      <Input
        placeholder="Add a comment (optional)"
        value={comment}
        onChangeText={setComment}
        multiline
        numberOfLines={3}
      />

      {!canApprove && (
        <Text fontSize="$sm" color="$neutral500" textAlign="center">
          You don't have permission to change content status
        </Text>
      )}
    </Stack>
  );
}
```

## 📊 Content Analytics

### Content Performance Tracking
```typescript
// Track content views
async function trackContentView(contentId: string, contentType: string) {
  try {
    await supabase.from('content_views').insert({
      content_id: contentId,
      content_type: contentType,
      user_id: user?.id || null,
      session_id: sessionId,
      viewed_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Failed to track content view:', error);
  }
}

// Get content analytics
async function getContentAnalytics(contentId: string) {
  const { data: views } = await supabase
    .from('content_views')
    .select('*')
    .eq('content_id', contentId);

  const { data: engagement } = await supabase
    .from('content_engagement')
    .select('*')
    .eq('content_id', contentId);

  return {
    totalViews: views?.length || 0,
    uniqueViews: new Set(views?.map(v => v.user_id || v.session_id)).size,
    averageTimeOnPage: engagement?.[0]?.average_time || 0,
    bounceRate: engagement?.[0]?.bounce_rate || 0,
  };
}
```

### SEO Management
```typescript
// Generate SEO-friendly slugs
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim();
}

// Validate SEO fields
function validateSEO(seoTitle?: string, seoDescription?: string) {
  const errors: string[] = [];

  if (seoTitle && seoTitle.length > 60) {
    errors.push('SEO title should be under 60 characters');
  }

  if (seoDescription && seoDescription.length > 160) {
    errors.push('SEO description should be under 160 characters');
  }

  return errors;
}

// Generate meta tags
function generateMetaTags(content: any) {
  return {
    title: content.seo_title || content.title,
    description: content.seo_description || content.description,
    keywords: content.seo_keywords?.join(', ') || '',
    ogTitle: content.seo_title || content.title,
    ogDescription: content.seo_description || content.description,
    ogImage: content.featured_image_url,
    twitterCard: 'summary_large_image',
  };
}
```

## 🔍 Content Search and Filtering

### Advanced Search Implementation
```typescript
// packages/ui/components/content/ContentSearch.tsx
interface ContentSearchProps {
  onSearch: (query: string, filters: SearchFilters) => void;
  contentType?: string;
}

interface SearchFilters {
  status?: string;
  author?: string;
  category?: string;
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export function ContentSearch({ onSearch, contentType }: ContentSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({});
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleSearch = () => {
    onSearch(searchQuery, filters);
  };

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Stack gap="$md">
      {/* Basic Search */}
      <Stack flexDirection="row" gap="$sm">
        <Input
          placeholder="Search content..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          flex={1}
          leftIcon={<Icon name="search" size={20} />}
        />
        <Button onPress={handleSearch}>
          Search
        </Button>
        <Button
          variant="outline"
          onPress={() => setIsAdvancedOpen(!isAdvancedOpen)}
        >
          {isAdvancedOpen ? 'Hide' : 'Advanced'} Filters
        </Button>
      </Stack>

      {/* Advanced Filters */}
      {isAdvancedOpen && (
        <Stack
          padding="$md"
          backgroundColor="$neutral50"
          borderRadius="$md"
          gap="$md"
        >
          <Stack flexDirection="row" gap="$md">
            <Select
              label="Status"
              value={filters.status}
              onValueChange={(value) => handleFilterChange('status', value)}
            >
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </Select>

            <Select
              label="Category"
              value={filters.category}
              onValueChange={(value) => handleFilterChange('category', value)}
            >
              <SelectItem value="web-design">Web Design</SelectItem>
              <SelectItem value="development">Development</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
            </Select>
          </Stack>

          <Input
            label="Tags (comma-separated)"
            placeholder="design, responsive, modern"
            value={filters.tags?.join(', ') || ''}
            onChangeText={(text) => handleFilterChange('tags', text.split(',').map(t => t.trim()))}
          />

          <Stack flexDirection="row" gap="$md">
            <Input
              label="Start Date"
              type="date"
              value={filters.dateRange?.start?.toISOString().split('T')[0] || ''}
              onChangeText={(text) => {
                const start = new Date(text);
                handleFilterChange('dateRange', { ...filters.dateRange, start });
              }}
            />
            <Input
              label="End Date"
              type="date"
              value={filters.dateRange?.end?.toISOString().split('T')[0] || ''}
              onChangeText={(text) => {
                const end = new Date(text);
                handleFilterChange('dateRange', { ...filters.dateRange, end });
              }}
            />
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}
```

## 🚨 Troubleshooting CMS Issues

### Content Not Saving
```typescript
// Check form validation
const validationResult = createProjectSchema.safeParse(formData);
if (!validationResult.success) {
  console.error('Validation errors:', validationResult.error.errors);
  return;
}

// Check user permissions
const { data: profile } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', user.id)
  .single();

if (!['admin', 'manager', 'designer'].includes(profile.role)) {
  throw new Error('Insufficient permissions');
}

// Check database connection
const { error } = await supabase.from('projects').select('count');
if (error) {
  console.error('Database connection error:', error);
  throw new Error('Database connection failed');
}
```

### Image Upload Issues
```typescript
// Check file size
if (file.size > 10 * 1024 * 1024) { // 10MB
  throw new Error('File too large');
}

// Check file type
const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
if (!allowedTypes.includes(file.type)) {
  throw new Error('File type not allowed');
}

// Check storage bucket permissions
const { data: bucket } = await supabase.storage.getBucket('project-images');
if (!bucket) {
  throw new Error('Storage bucket not found');
}

// Check environment variables
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase configuration');
}
```

### Rich Text Editor Problems
```typescript
// Check if editor is loaded
if (!editor) {
  console.error('Editor not initialized');
  return;
}

// Check for CSS conflicts
const editorStyles = `
  .tox-tinymce {
    border: none !important;
    font-family: inherit !important;
  }
  
  .tox .tox-toolbar {
    background-color: #f8fafc !important;
  }
`;

// Inject custom styles
const styleElement = document.createElement('style');
styleElement.textContent = editorStyles;
document.head.appendChild(styleElement);

// Check editor dependencies
if (typeof window !== 'undefined' && !window.tinymce) {
  console.error('TinyMCE not loaded');
  // Load TinyMCE dynamically
  const script = document.createElement('script');
  script.src = 'https://cdn.tiny.cloud/1/your-api-key/tinymce/6/tinymce.min.js';
  document.head.appendChild(script);
}
```

## 📚 Related Files

- `docs/project-structure.md` - Project organization and file locations
- `docs/database-schema.md` - Database structure and relationships
- `docs/api-endpoints.md` - API routes and validation
- `docs/component-library.md` - UI component usage
