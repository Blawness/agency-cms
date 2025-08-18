// Design tokens that map to our shadcn/ui CSS variables
export const designTokens = {
  colors: {
    primary: {
      50: 'hsl(var(--primary-50))',
      100: 'hsl(var(--primary-100))',
      200: 'hsl(var(--primary-200))',
      300: 'hsl(var(--primary-300))',
      400: 'hsl(var(--primary-400))',
      500: 'hsl(var(--primary-500))',
      600: 'hsl(var(--primary))', // Main primary color
      700: 'hsl(var(--primary-700))',
      800: 'hsl(var(--primary-800))',
      900: 'hsl(var(--primary-900))',
    },
    secondary: {
      50: 'hsl(var(--secondary-50))',
      100: 'hsl(var(--secondary-100))',
      200: 'hsl(var(--secondary-200))',
      300: 'hsl(var(--secondary-300))',
      400: 'hsl(var(--secondary-400))',
      500: 'hsl(var(--secondary-500))',
      600: 'hsl(var(--secondary))', // Main secondary color
      700: 'hsl(var(--secondary-700))',
      800: 'hsl(var(--secondary-800))',
      900: 'hsl(var(--secondary-900))',
    },
    neutral: {
      50: 'hsl(var(--background))',
      100: 'hsl(var(--muted))',
      200: 'hsl(var(--border))',
      300: 'hsl(var(--input))',
      400: 'hsl(var(--muted-foreground))',
      500: 'hsl(var(--muted-foreground))',
      600: 'hsl(var(--muted-foreground))',
      700: 'hsl(var(--foreground))',
      800: 'hsl(var(--foreground))',
      900: 'hsl(var(--foreground))',
    },
    success: 'hsl(var(--success))',
    warning: 'hsl(var(--warning))',
    error: 'hsl(var(--destructive))',
    info: 'hsl(var(--primary))',
  },
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
    '3xl': '4rem',    // 64px
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',    // 4px
    md: '0.5rem',     // 8px
    lg: '0.75rem',    // 12px
    xl: '1rem',       // 16px
    full: '9999px',
  },
  typography: {
    fontSizes: {
      xs: '0.75rem',   // 12px
      sm: '0.875rem',  // 14px
      md: '1rem',      // 16px
      lg: '1.125rem',  // 18px
      xl: '1.25rem',   // 20px
      '2xl': '1.5rem', // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem',  // 36px
    },
    fontWeights: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
} as const;

export type DesignTokens = typeof designTokens;
