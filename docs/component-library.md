# Component Library Documentation

This document outlines the comprehensive UI component library for the Agency CMS, built with Tamagui for cross-platform compatibility. All components follow atomic design principles and are designed for reusability across web and mobile platforms.

## 🎨 Design System Overview

### Design Tokens
```typescript
// Color Palette
const colors = {
  primary: {
    50: '#EFF6FF',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    900: '#1E3A8A',
  },
  secondary: {
    50: '#F0FDF4',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
  },
  neutral: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

// Typography Scale
const typography = {
  fontSizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  fontWeights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeights: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Spacing Scale
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

// Border Radius
const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};
```

## 🧩 Atomic Components

### 1. Button Component
```typescript
// packages/ui/components/atoms/Button.tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
  onPress?: () => void;
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  onPress,
  ...props
}: ButtonProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Primary button
<Button onPress={handleSubmit}>
  Submit Project
</Button>

// Secondary button with icon
<Button variant="secondary" icon={<PlusIcon />}>
  Add New Client
</Button>

// Loading state
<Button loading onPress={handleSave}>
  Saving...
</Button>

// Disabled state
<Button disabled onPress={handleDelete}>
  Delete Project
</Button>
```

### 2. Input Component
```typescript
// packages/ui/components/atoms/Input.tsx
interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  helperText?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  required?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  helperText,
  type = 'text',
  required = false,
  disabled = false,
  leftIcon,
  rightIcon,
  ...props
}: InputProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Basic input
<Input
  label="Project Title"
  placeholder="Enter project title"
  value={title}
  onChangeText={setTitle}
  required
/>

// Input with error
<Input
  label="Email"
  type="email"
  value={email}
  onChangeText={setEmail}
  error="Please enter a valid email address"
/>

// Input with icons
<Input
  label="Search Projects"
  placeholder="Search by title, technology..."
  value={searchQuery}
  onChangeText={setSearchQuery}
  leftIcon={<SearchIcon />}
  rightIcon={<FilterIcon />}
/>
```

### 3. Card Component
```typescript
// packages/ui/components/atoms/Card.tsx
interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
  hoverable?: boolean;
  onPress?: () => void;
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  onPress,
  ...props
}: CardProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Basic card
<Card>
  <Text>Simple card content</Text>
</Card>

// Elevated card with hover effect
<Card variant="elevated" hoverable>
  <Image source={{ uri: project.image }} />
  <Text variant="h3">{project.title}</Text>
  <Text variant="body">{project.description}</Text>
</Card>

// Interactive card
<Card onPress={() => navigateToProject(project.id)}>
  <ProjectPreview project={project} />
</Card>
```

## 🧬 Molecular Components

### 1. Form Component
```typescript
// packages/ui/components/molecules/Form.tsx
interface FormProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void;
  initialValues?: Record<string, any>;
  validationSchema?: any; // Zod schema
  submitText?: string;
  loading?: boolean;
}

export function Form({
  children,
  onSubmit,
  initialValues = {},
  validationSchema,
  submitText = 'Submit',
  loading = false,
}: FormProps) {
  // Implementation with React Hook Form + Zod
}
```

**Usage Examples:**
```tsx
// Project creation form
<Form
  onSubmit={handleCreateProject}
  validationSchema={createProjectSchema}
  submitText="Create Project"
>
  <FormField name="title" label="Project Title" required>
    <Input placeholder="Enter project title" />
  </FormField>
  
  <FormField name="description" label="Description">
    <TextArea placeholder="Describe your project" />
  </FormField>
  
  <FormField name="category_id" label="Category">
    <Select options={categories} />
  </FormField>
</Form>
```

### 2. DataTable Component
```typescript
// packages/ui/components/molecules/DataTable.tsx
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  sortable?: boolean;
  searchable?: boolean;
  pagination?: boolean;
  pageSize?: number;
  onRowPress?: (item: T) => void;
  loading?: boolean;
}

export function DataTable<T>({
  data,
  columns,
  sortable = true,
  searchable = true,
  pagination = true,
  pageSize = 20,
  onRowPress,
  loading = false,
}: DataTableProps<T>) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Projects table
<DataTable
  data={projects}
  columns={projectColumns}
  onRowPress={(project) => navigateToProject(project.id)}
  loading={isLoadingProjects}
/>

// Clients table with custom columns
const clientColumns: Column<Client>[] = [
  {
    key: 'company_name',
    title: 'Company',
    sortable: true,
    render: (client) => (
      <View flexDirection="row" alignItems="center">
        <Avatar source={{ uri: client.logo_url }} size="sm" />
        <Text marginLeft="sm">{client.company_name}</Text>
      </View>
    ),
  },
  {
    key: 'status',
    title: 'Status',
    render: (client) => (
      <StatusBadge status={client.status} />
    ),
  },
];
```

### 3. Modal Component
```typescript
// packages/ui/components/molecules/Modal.tsx
interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeOnOverlayPress?: boolean;
  showCloseButton?: boolean;
}

export function Modal({
  isVisible,
  onClose,
  title,
  children,
  size = 'md',
  closeOnOverlayPress = true,
  showCloseButton = true,
}: ModalProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Confirmation modal
<Modal
  isVisible={showDeleteModal}
  onClose={() => setShowDeleteModal(false)}
  title="Delete Project"
  size="sm"
>
  <Text>Are you sure you want to delete this project?</Text>
  <View flexDirection="row" justifyContent="flex-end" marginTop="lg">
    <Button variant="ghost" onPress={() => setShowDeleteModal(false)}>
      Cancel
    </Button>
    <Button variant="danger" onPress={handleDelete} marginLeft="sm">
      Delete
    </Button>
  </View>
</Modal>
```

## 🏗️ Organism Components

### 1. Header Component
```typescript
// packages/ui/components/organisms/Header.tsx
interface HeaderProps {
  logo: React.ReactNode;
  navigation?: NavigationItem[];
  userMenu?: UserMenuProps;
  searchBar?: boolean;
  onSearch?: (query: string) => void;
}

export function Header({
  logo,
  navigation = [],
  userMenu,
  searchBar = false,
  onSearch,
}: HeaderProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Main header
<Header
  logo={<Logo />}
  navigation={[
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]}
  userMenu={{
    user: currentUser,
    onSignOut: handleSignOut,
    menuItems: [
      { label: 'Profile', onPress: () => navigate('/profile') },
      { label: 'Settings', onPress: () => navigate('/settings') },
    ],
  }}
  searchBar
  onSearch={handleSearch}
/>
```

### 2. ProjectCard Component
```typescript
// packages/ui/components/organisms/ProjectCard.tsx
interface ProjectCardProps {
  project: Project;
  variant?: 'default' | 'featured' | 'compact';
  showActions?: boolean;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  onView?: (project: Project) => void;
}

export function ProjectCard({
  project,
  variant = 'default',
  showActions = false,
  onEdit,
  onDelete,
  onView,
}: ProjectCardProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Featured project card
<ProjectCard
  project={featuredProject}
  variant="featured"
  onView={() => navigateToProject(project.id)}
/>

// Project card with actions (admin view)
<ProjectCard
  project={project}
  showActions
  onEdit={() => setEditingProject(project)}
  onDelete={() => setDeletingProject(project)}
  onView={() => navigateToProject(project.id)}
/>
```

### 3. Dashboard Widget Component
```typescript
// packages/ui/components/organisms/DashboardWidget.tsx
interface DashboardWidgetProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info';
  loading?: boolean;
  error?: string;
  onRefresh?: () => void;
}

export function DashboardWidget({
  title,
  children,
  icon,
  variant = 'default',
  loading = false,
  error,
  onRefresh,
}: DashboardWidgetProps) {
  // Implementation
}
```

**Usage Examples:**
```tsx
// Analytics widget
<DashboardWidget
  title="Page Views"
  icon={<ChartIcon />}
  variant="info"
  onRefresh={refetchAnalytics}
>
  <Chart data={analyticsData} />
</DashboardWidget>

// Recent projects widget
<DashboardWidget
  title="Recent Projects"
  icon={<ProjectIcon />}
  loading={isLoadingProjects}
>
  <ProjectList projects={recentProjects} />
</DashboardWidget>
```

## 📱 Platform-Specific Components

### 1. Web-Specific Components
```typescript
// packages/ui/components/web/WebOnlyComponent.tsx
export function WebOnlyComponent() {
  // Web-specific implementation
  return (
    <div className="web-only-styles">
      {/* Web-specific content */}
    </div>
  );
}
```

### 2. Mobile-Specific Components
```typescript
// packages/ui/components/mobile/MobileOnlyComponent.tsx
export function MobileOnlyComponent() {
  // Mobile-specific implementation
  return (
    <View style={mobileStyles}>
      {/* Mobile-specific content */}
    </View>
  );
}
```

### 3. Cross-Platform Components
```typescript
// packages/ui/components/CrossPlatformComponent.tsx
import { Platform } from 'react-native';

export function CrossPlatformComponent() {
  if (Platform.OS === 'web') {
    return <WebVersion />;
  }
  
  return <MobileVersion />;
}
```

## 🎨 Theme System

### Theme Provider
```typescript
// packages/ui/themes/ThemeProvider.tsx
interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: 'light' | 'dark' | 'system';
}

export function ThemeProvider({ children, theme = 'system' }: ThemeProviderProps) {
  // Implementation with Tamagui themes
}
```

### Custom Themes
```typescript
// packages/ui/themes/customTheme.ts
export const customTheme = {
  colors: {
    // Custom color palette
  },
  fonts: {
    // Custom font families
  },
  // Other theme customizations
};
```

## 📱 Responsive Design

### Breakpoint System
```typescript
// packages/ui/hooks/useBreakpoint.ts
export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  
  // Implementation for responsive breakpoints
  
  return breakpoint;
}
```

### Responsive Components
```typescript
// packages/ui/components/ResponsiveContainer.tsx
interface ResponsiveContainerProps {
  children: React.ReactNode;
  mobile?: React.ReactNode;
  tablet?: React.ReactNode;
  desktop?: React.ReactNode;
}

export function ResponsiveContainer({
  children,
  mobile,
  tablet,
  desktop,
}: ResponsiveContainerProps) {
  const breakpoint = useBreakpoint();
  
  if (breakpoint === 'sm' && mobile) return mobile;
  if (breakpoint === 'md' && tablet) return tablet;
  if (breakpoint === 'lg' && desktop) return desktop;
  
  return children;
}
```

## 🧪 Component Testing

### Testing Guidelines
```typescript
// packages/ui/components/__tests__/Button.test.tsx
import { render, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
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
});
```

## 📚 Component Documentation

### Storybook Integration
```typescript
// packages/ui/components/Button.stories.tsx
import { Button } from './Button';

export default {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'A versatile button component with multiple variants and states.',
      },
    },
  },
};

export const Primary = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
};

export const Secondary = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
};
```

## 🚀 Performance Optimization

### Memoization
```typescript
// packages/ui/components/ExpensiveComponent.tsx
import { memo } from 'react';

export const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  // Expensive rendering logic
  return <div>{/* Rendered content */}</div>;
});
```

### Lazy Loading
```typescript
// packages/ui/components/LazyComponent.tsx
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./HeavyComponent'));

export function LazyWrapper() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <LazyComponent />
    </Suspense>
  );
}
```

This component library provides a solid foundation for building consistent, reusable UI components across web and mobile platforms while maintaining performance and accessibility standards.
