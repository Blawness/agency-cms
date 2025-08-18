# Component Library - Context Engineering Guide

This document helps developers quickly understand and debug the UI component library for the Agency CMS. Use this as a reference when working with AI agents or troubleshooting styling and component issues.

## 🚨 Quick Component Debugging

### Common Component Issues & Solutions

**"Component not found" Error:**
- Check if component is exported from `packages/ui/index.ts`
- Verify import path matches export
- Check if component file exists in correct location

**"Style not applied" Error:**
- Check Tamagui provider is wrapping the app
- Verify theme tokens are correctly defined
- Check if using correct prop names (e.g., `backgroundColor` not `background-color`)

**"Mobile styles not working" Error:**
- Check if `.native.tsx` file exists for mobile-specific component
- Verify platform detection logic
- Check if using correct responsive props

**"Theme not loading" Error:**
- Check theme provider in `_app.tsx` or root layout
- Verify theme import path
- Check if theme tokens are properly exported

## 🎨 Design System Overview

### Design Tokens
```typescript
// packages/ui/theme/tokens.ts
export const tokens = {
  colors: {
    primary: {
      50: '#EFF6FF',
      100: '#DBEAFE',
      200: '#BFDBFE',
      300: '#93C5FD',
      400: '#60A5FA',
      500: '#3B82F6',
      600: '#2563EB',
      700: '#1D4ED8',
      800: '#1E40AF',
      900: '#1E3A8A',
    },
    secondary: {
      50: '#F0FDF4',
      100: '#DCFCE7',
      200: '#BBF7D0',
      300: '#86EFAC',
      400: '#4ADE80',
      500: '#22C55E',
      600: '#16A34A',
      700: '#15803D',
      800: '#166534',
      900: '#14532D',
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
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
  },
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  typography: {
    fontSizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
      '4xl': 36,
    },
    fontWeights: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
};
```

### Theme Configuration
```typescript
// packages/ui/theme/index.ts
import { createTamagui } from 'tamagui';
import { tokens } from './tokens';

export const config = createTamagui({
  tokens,
  themes: {
    light: {
      background: tokens.colors.neutral[50],
      foreground: tokens.colors.neutral[900],
      primary: tokens.colors.primary[600],
      secondary: tokens.colors.secondary[600],
    },
    dark: {
      background: tokens.colors.neutral[900],
      foreground: tokens.colors.neutral[50],
      primary: tokens.colors.primary[400],
      secondary: tokens.colors.secondary[400],
    },
  },
  media: {
    xs: { maxWidth: 480 },
    sm: { maxWidth: 768 },
    md: { maxWidth: 1024 },
    lg: { maxWidth: 1280 },
    xl: { maxWidth: 1536 },
    gtXs: { minWidth: 480 + 1 },
    gtSm: { minWidth: 768 + 1 },
    gtMd: { minWidth: 1024 + 1 },
    gtLg: { minWidth: 1280 + 1 },
    gtXl: { minWidth: 1536 + 1 },
  },
});

export type AppConfig = typeof config;
```

## 🧩 Atomic Components

### Button Component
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
  const baseStyles = {
    borderRadius: '$md',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: '$sm',
  };

  const variantStyles = {
    primary: {
      backgroundColor: '$primary',
      color: 'white',
    },
    secondary: {
      backgroundColor: '$secondary',
      color: 'white',
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: '$primary',
      color: '$primary',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: '$primary',
    },
    danger: {
      backgroundColor: '$error',
      color: 'white',
    },
  };

  const sizeStyles = {
    sm: {
      paddingHorizontal: '$sm',
      paddingVertical: '$xs',
      fontSize: '$sm',
    },
    md: {
      paddingHorizontal: '$md',
      paddingVertical: '$sm',
      fontSize: '$md',
    },
    lg: {
      paddingHorizontal: '$lg',
      paddingVertical: '$md',
      fontSize: '$lg',
    },
  };

  return (
    <Pressable
      style={[
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        disabled && { opacity: 0.5 },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner size="small" color="currentColor" />}
      {!loading && icon && iconPosition === 'left' && icon}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </Pressable>
  );
}
```

**Common Button Issues:**
```typescript
// ❌ Wrong: Using CSS class names
<Button className="btn-primary">Click me</Button>

// ✅ Correct: Using Tamagui props
<Button backgroundColor="$primary" color="white">Click me</Button>

// ❌ Wrong: Using HTML attributes
<Button onclick={handleClick}>Click me</Button>

// ✅ Correct: Using React props
<Button onPress={handleClick}>Click me</Button>
```

### Input Component
```typescript
// packages/ui/components/atoms/Input.tsx
interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  type?: 'text' | 'email' | 'password' | 'number';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  disabled = false,
  required = false,
  type = 'text',
  leftIcon,
  rightIcon,
  ...props
}: InputProps) {
  return (
    <Stack gap="$xs">
      {label && (
        <Text fontSize="$sm" fontWeight="$medium" color="$foreground">
          {label}
          {required && <Text color="$error"> *</Text>}
        </Text>
      )}
      
      <Stack
        flexDirection="row"
        alignItems="center"
        borderWidth={1}
        borderColor={error ? '$error' : '$neutral300'}
        borderRadius="$md"
        paddingHorizontal="$md"
        paddingVertical="$sm"
        backgroundColor={disabled ? '$neutral100' : 'white'}
        gap="$sm"
      >
        {leftIcon && leftIcon}
        
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          editable={!disabled}
          secureTextEntry={type === 'password'}
          keyboardType={type === 'number' ? 'numeric' : 'default'}
          style={{ flex: 1, fontSize: 16 }}
          {...props}
        />
        
        {rightIcon && rightIcon}
      </Stack>
      
      {error && (
        <Text fontSize="$xs" color="$error">
          {error}
        </Text>
      )}
    </Stack>
  );
}
```

**Input Validation Example:**
```typescript
// Using with form validation
const [email, setEmail] = useState('');
const [emailError, setEmailError] = useState('');

const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setEmailError('Email is required');
    return false;
  }
  if (!emailRegex.test(email)) {
    setEmailError('Invalid email format');
    return false;
  }
  setEmailError('');
  return true;
};

<Input
  label="Email"
  placeholder="Enter your email"
  value={email}
  onChangeText={setEmail}
  error={emailError}
  required
  type="email"
  onBlur={() => validateEmail(email)}
/>
```

## 🧬 Molecular Components

### Form Component
```typescript
// packages/ui/components/molecules/Form.tsx
interface FormProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void;
  initialValues?: Record<string, any>;
  validationSchema?: any;
}

export function Form({ children, onSubmit, initialValues = {}, validationSchema }: FormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (validationSchema) {
      try {
        const validatedData = validationSchema.parse(values);
        setIsSubmitting(true);
        await onSubmit(validatedData);
      } catch (error) {
        if (error.errors) {
          const newErrors: Record<string, string> = {};
          error.errors.forEach((err: any) => {
            newErrors[err.path[0]] = err.message;
          });
          setErrors(newErrors);
        }
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setIsSubmitting(true);
      await onSubmit(values);
      setIsSubmitting(false);
    }
  };

  const setValue = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <Stack gap="$lg">
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            value: values[child.props.name] || '',
            onChangeText: (text: string) => setValue(child.props.name, text),
            error: errors[child.props.name] || '',
            ...child.props,
          });
        }
        return child;
      })}
      
      <Button
        onPress={handleSubmit}
        loading={isSubmitting}
        disabled={isSubmitting}
      >
        Submit
      </Button>
    </Stack>
  );
}
```

**Form Usage Example:**
```typescript
// Using Form component with validation
const validationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

<Form
  onSubmit={handleSubmit}
  validationSchema={validationSchema}
>
  <Input name="name" label="Name" placeholder="Enter your name" />
  <Input name="email" label="Email" placeholder="Enter your email" type="email" />
  <TextArea name="message" label="Message" placeholder="Enter your message" />
</Form>
```

### DataTable Component
```typescript
// packages/ui/components/molecules/DataTable.tsx
interface DataTableProps<T> {
  data: T[];
  columns: {
    key: string;
    header: string;
    render?: (value: any, item: T) => React.ReactNode;
  }[];
  onRowPress?: (item: T) => void;
  loading?: boolean;
  emptyMessage?: string;
}

export function DataTable<T>({
  data,
  columns,
  onRowPress,
  loading = false,
  emptyMessage = 'No data available',
}: DataTableProps<T>) {
  if (loading) {
    return (
      <Stack alignItems="center" padding="$xl">
        <Spinner size="large" />
        <Text marginTop="$md">Loading...</Text>
      </Stack>
    );
  }

  if (data.length === 0) {
    return (
      <Stack alignItems="center" padding="$xl">
        <Text color="$neutral500">{emptyMessage}</Text>
      </Stack>
    );
  }

  return (
    <Stack>
      {/* Header */}
      <Stack
        flexDirection="row"
        paddingVertical="$md"
        paddingHorizontal="$lg"
        backgroundColor="$neutral100"
        borderBottomWidth={1}
        borderBottomColor="$neutral200"
      >
        {columns.map(column => (
          <Text
            key={column.key}
            flex={1}
            fontWeight="$semibold"
            color="$neutral700"
          >
            {column.header}
          </Text>
        ))}
      </Stack>

      {/* Rows */}
      {data.map((item, index) => (
        <Pressable
          key={index}
          onPress={() => onRowPress?.(item)}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Stack
            flexDirection="row"
            paddingVertical="$md"
            paddingHorizontal="$lg"
            borderBottomWidth={1}
            borderBottomColor="$neutral200"
            backgroundColor={index % 2 === 0 ? 'white' : '$neutral50'}
          >
            {columns.map(column => (
              <Stack key={column.key} flex={1}>
                {column.render ? (
                  column.render((item as any)[column.key], item)
                ) : (
                  <Text>{(item as any)[column.key]}</Text>
                )}
              </Stack>
            ))}
          </Stack>
        </Pressable>
      ))}
    </Stack>
  );
}
```

**DataTable Usage:**
```typescript
const projects = [
  { id: '1', title: 'Project A', status: 'completed', client: 'Client A' },
  { id: '2', title: 'Project B', status: 'in_progress', client: 'Client B' },
];

const columns = [
  { key: 'title', header: 'Project Title' },
  { key: 'status', header: 'Status' },
  { key: 'client', header: 'Client' },
  {
    key: 'actions',
    header: 'Actions',
    render: (_, item) => (
      <Button size="sm" onPress={() => editProject(item.id)}>
        Edit
      </Button>
    ),
  },
];

<DataTable
  data={projects}
  columns={columns}
  onRowPress={(project) => navigateToProject(project.id)}
/>
```

## 🏗️ Organism Components

### Header Component
```typescript
// packages/ui/components/organisms/Header.tsx
interface HeaderProps {
  logo?: React.ReactNode;
  navigation?: Array<{
    label: string;
    href: string;
    active?: boolean;
  }>;
  userMenu?: React.ReactNode;
  onMenuToggle?: () => void;
}

export function Header({
  logo,
  navigation = [],
  userMenu,
  onMenuToggle,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Stack
      backgroundColor="white"
      borderBottomWidth={1}
      borderBottomColor="$neutral200"
      paddingHorizontal="$lg"
      paddingVertical="$md"
    >
      <Stack flexDirection="row" alignItems="center" justifyContent="space-between">
        {/* Logo */}
        {logo && (
          <Stack>
            {logo}
          </Stack>
        )}

        {/* Desktop Navigation */}
        <Stack
          flexDirection="row"
          gap="$lg"
          $gtSm={{ display: 'flex' }}
          $sm={{ display: 'none' }}
        >
          {navigation.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              style={{
                color: item.active ? '$primary' : '$neutral700',
                fontWeight: item.active ? '$semibold' : '$normal',
              }}
            >
              {item.label}
            </Link>
          ))}
        </Stack>

        {/* User Menu */}
        <Stack flexDirection="row" alignItems="center" gap="$md">
          {userMenu}
          
          {/* Mobile Menu Toggle */}
          <Pressable
            onPress={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            $gtSm={{ display: 'none' }}
          >
            <Icon name="menu" size={24} />
          </Pressable>
        </Stack>
      </Stack>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <Stack
          $sm={{ display: 'flex' }}
          $gtSm={{ display: 'none' }}
          paddingTop="$md"
          borderTopWidth={1}
          borderTopColor="$neutral200"
        >
          {navigation.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              style={{
                paddingVertical: '$sm',
                color: item.active ? '$primary' : '$neutral700',
                fontWeight: item.active ? '$semibold' : '$normal',
              }}
            >
              {item.label}
            </Link>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
```

### ProjectCard Component
```typescript
// packages/ui/components/organisms/ProjectCard.tsx
interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    featured_image_url?: string;
    status: string;
    client?: {
      company_name: string;
      logo_url?: string;
    };
    tags?: string[];
    technologies?: string[];
  };
  onPress?: () => void;
  variant?: 'default' | 'featured' | 'compact';
}

export function ProjectCard({
  project,
  onPress,
  variant = 'default',
}: ProjectCardProps) {
  const cardStyles = {
    default: {
      padding: '$lg',
      borderRadius: '$lg',
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '$neutral200',
    },
    featured: {
      padding: '$xl',
      borderRadius: '$xl',
      backgroundColor: '$primary50',
      borderWidth: 2,
      borderColor: '$primary200',
    },
    compact: {
      padding: '$md',
      borderRadius: '$md',
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '$neutral200',
    },
  };

  return (
    <Pressable onPress={onPress}>
      <Stack
        {...cardStyles[variant]}
        gap="$md"
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.8 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
      >
        {/* Image */}
        {project.featured_image_url && (
          <Stack
            height={variant === 'featured' ? 200 : 150}
            borderRadius="$md"
            overflow="hidden"
          >
            <Image
              source={{ uri: project.featured_image_url }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </Stack>
        )}

        {/* Content */}
        <Stack gap="$sm">
          <Text
            fontSize={variant === 'featured' ? '$xl' : '$lg'}
            fontWeight="$semibold"
            color="$neutral900"
            numberOfLines={2}
          >
            {project.title}
          </Text>

          <Text
            fontSize="$sm"
            color="$neutral600"
            numberOfLines={variant === 'compact' ? 1 : 2}
          >
            {project.description}
          </Text>

          {/* Client */}
          {project.client && (
            <Stack flexDirection="row" alignItems="center" gap="$sm">
              {project.client.logo_url && (
                <Image
                  source={{ uri: project.client.logo_url }}
                  style={{ width: 20, height: 20 }}
                  borderRadius={10}
                />
              )}
              <Text fontSize="$xs" color="$neutral500">
                {project.client.company_name}
              </Text>
            </Stack>
          )}

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <Stack flexDirection="row" flexWrap="wrap" gap="$xs">
              {project.tags.slice(0, 3).map((tag, index) => (
                <Text
                  key={index}
                  fontSize="$xs"
                  paddingHorizontal="$xs"
                  paddingVertical="$xs"
                  backgroundColor="$neutral100"
                  color="$neutral600"
                  borderRadius="$sm"
                >
                  {tag}
                </Text>
              ))}
            </Stack>
          )}

          {/* Status */}
          <Stack
            alignSelf="flex-start"
            paddingHorizontal="$sm"
            paddingVertical="$xs"
            backgroundColor={
              project.status === 'completed' ? '$success100' :
              project.status === 'in_progress' ? '$warning100' :
              '$neutral100'
            }
            borderRadius="$sm"
          >
            <Text
              fontSize="$xs"
              color={
                project.status === 'completed' ? '$success700' :
                project.status === 'in_progress' ? '$warning700' :
                '$neutral600'
              }
              textTransform="capitalize"
            >
              {project.status.replace('_', ' ')}
            </Text>
          </Stack>
        </Stack>
      </Stack>
    </Pressable>
  );
}
```

## 📱 Platform-Specific Components

### Mobile-Specific Button
```typescript
// packages/ui/components/atoms/Button.native.tsx
import { TouchableOpacity, ActivityIndicator } from 'react-native';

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
  const baseStyles = {
    borderRadius: 8,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    flexDirection: 'row' as const,
    gap: 8,
  };

  const variantStyles = {
    primary: {
      backgroundColor: '#3B82F6',
    },
    secondary: {
      backgroundColor: '#10B981',
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: '#3B82F6',
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    danger: {
      backgroundColor: '#EF4444',
    },
  };

  const sizeStyles = {
    sm: {
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    md: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    lg: {
      paddingHorizontal: 20,
      paddingVertical: 16,
    },
  };

  return (
    <TouchableOpacity
      style={[
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        disabled && { opacity: 0.5 },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading && <ActivityIndicator size="small" color="white" />}
      {!loading && icon && iconPosition === 'left' && icon}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </TouchableOpacity>
  );
}
```

### Platform Detection
```typescript
// packages/ui/utils/platform.ts
import { Platform } from 'react-native';

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

export function getPlatformComponent<T>(
  webComponent: T,
  mobileComponent: T
): T {
  return isWeb ? webComponent : mobileComponent;
}

// Usage example
const Button = getPlatformComponent(WebButton, MobileButton);
```

## 🎨 Styling Best Practices

### Using Design Tokens
```typescript
// ✅ Good: Using design tokens
<Stack
  padding="$lg"
  backgroundColor="$primary"
  borderRadius="$md"
  gap="$sm"
>
  <Text color="white" fontSize="$lg" fontWeight="$semibold">
    Title
  </Text>
</Stack>

// ❌ Bad: Hardcoded values
<Stack
  padding={24}
  backgroundColor="#3B82F6"
  borderRadius={8}
  gap={8}
>
  <Text color="white" fontSize={18} fontWeight="600">
    Title
  </Text>
</Stack>
```

### Responsive Design
```typescript
// Using responsive props
<Stack
  flexDirection="row"
  $gtMd={{ flexDirection: 'column' }}
  gap="$md"
  $sm={{ gap: '$sm' }}
  $lg={{ gap: '$lg' }}
>
  <Stack flex={1}>
    <Text fontSize="$lg" $sm={{ fontSize: '$md' }}>
      Content
    </Text>
  </Stack>
</Stack>
```

### Theme Switching
```typescript
// packages/ui/hooks/useTheme.ts
import { useColorScheme } from 'react-native';
import { useTheme } from '@tamagui/core';

export function useAppTheme() {
  const colorScheme = useColorScheme();
  const theme = useTheme();
  
  return {
    theme: colorScheme === 'dark' ? 'dark' : 'light',
    colors: theme,
    isDark: colorScheme === 'dark',
  };
}

// Usage in components
function MyComponent() {
  const { theme, colors, isDark } = useAppTheme();
  
  return (
    <Stack
      backgroundColor={colors.background}
      padding="$lg"
    >
      <Text color={colors.foreground}>
        Current theme: {theme}
      </Text>
    </Stack>
  );
}
```

## 🧪 Testing Components

### Component Testing
```typescript
// packages/ui/components/__tests__/Button.test.tsx
import { render, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button Component', () => {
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

  it('disables button when loading', () => {
    const { getByText } = render(
      <Button loading>Loading...</Button>
    );

    expect(getByText('Loading...')).toBeDisabled();
  });

  it('applies correct variant styles', () => {
    const { getByText } = render(
      <Button variant="danger">Delete</Button>
    );

    const button = getByText('Delete');
    expect(button).toHaveStyle({ backgroundColor: '#EF4444' });
  });
});
```

### Storybook Integration
```typescript
// packages/ui/components/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Button',
    variant: 'secondary',
  },
};

export const Loading: Story = {
  args: {
    children: 'Loading...',
    loading: true,
  },
};
```

## 🔍 Debugging Styling Issues

### Common Styling Problems

**Theme not loading:**
```typescript
// Check theme provider in _app.tsx
import { TamaguiProvider } from '@tamagui/core';
import { config } from '@agency-cms/ui/theme';

export default function App({ Component, pageProps }) {
  return (
    <TamaguiProvider config={config}>
      <Component {...pageProps} />
    </TamaguiProvider>
  );
}
```

**Responsive styles not working:**
```typescript
// Check media query syntax
<Stack
  flexDirection="row"
  $gtMd={{ flexDirection: 'column' }} // ✅ Correct
  $gt-md={{ flexDirection: 'column' }} // ❌ Wrong
>
```

**Platform-specific styles:**
```typescript
// Check if .native.tsx file exists
// packages/ui/components/Button.tsx (web)
// packages/ui/components/Button.native.tsx (mobile)

// Use platform detection
import { Platform } from 'react-native';

const styles = {
  container: {
    padding: Platform.OS === 'ios' ? 20 : 16,
  },
};
```

## 📚 Related Files

- `docs/project-structure.md` - Project organization and file locations
- `docs/development-workflow.md` - Development processes and commands
- `docs/api-endpoints.md` - API routes and validation
