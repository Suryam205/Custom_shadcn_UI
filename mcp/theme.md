# Shadcn++ Theme Configuration

This document defines the design tokens, color schemes, and styling standards for the Shadcn++ component system.

## 🎨 Color Palette

### Primary Colors
```css
--primary: 222.2 84% 4.9%;
--primary-foreground: 210 40% 98%;
```

### Secondary Colors
```css
--secondary: 210 40% 96%;
--secondary-foreground: 222.2 84% 4.9%;
```

### Muted Colors
```css
--muted: 210 40% 96%;
--muted-foreground: 215.4 16.3% 46.9%;
```

### Accent Colors
```css
--accent: 210 40% 96%;
--accent-foreground: 222.2 84% 4.9%;
```

### Destructive Colors
```css
--destructive: 0 84.2% 60.2%;
--destructive-foreground: 210 40% 98%;
```

### Border Colors
```css
--border: 214.3 31.8% 91.4%;
--input: 214.3 31.8% 91.4%;
--ring: 222.2 84% 4.9%;
```

### Background Colors
```css
--background: 0 0% 100%;
--foreground: 222.2 84% 4.9%;
--card: 0 0% 100%;
--card-foreground: 222.2 84% 4.9%;
--popover: 0 0% 100%;
--popover-foreground: 222.2 84% 4.9%;
```

### Dark Mode Colors
```css
--primary: 210 40% 98%;
--primary-foreground: 222.2 84% 4.9%;
--secondary: 217.2 32.6% 17.5%;
--secondary-foreground: 210 40% 98%;
--muted: 217.2 32.6% 17.5%;
--muted-foreground: 215 20.2% 65.1%;
--accent: 217.2 32.6% 17.5%;
--accent-foreground: 210 40% 98%;
--destructive: 0 62.8% 30.6%;
--destructive-foreground: 210 40% 98%;
--border: 217.2 32.6% 17.5%;
--input: 217.2 32.6% 17.5%;
--ring: 212.7 26.8% 83.9%;
--background: 222.2 84% 4.9%;
--foreground: 210 40% 98%;
--card: 222.2 84% 4.9%;
--card-foreground: 210 40% 98%;
--popover: 222.2 84% 4.9%;
--popover-foreground: 210 40% 98%;
```

## 📏 Spacing Scale

### Base Spacing Units
```css
--radius: 0.5rem;
--spacing-1: 0.25rem;  /* 4px */
--spacing-2: 0.5rem;   /* 8px */
--spacing-3: 0.75rem;  /* 12px */
--spacing-4: 1rem;     /* 16px */
--spacing-5: 1.25rem;  /* 20px */
--spacing-6: 1.5rem;   /* 24px */
--spacing-8: 2rem;     /* 32px */
--spacing-10: 2.5rem;  /* 40px */
--spacing-12: 3rem;    /* 48px */
--spacing-16: 4rem;    /* 64px */
--spacing-20: 5rem;    /* 80px */
--spacing-24: 6rem;    /* 96px */
```

### Tailwind Spacing Classes
```typescript
// Padding
"p-1 p-2 p-3 p-4 p-5 p-6 p-8 p-10 p-12 p-16 p-20 p-24"

// Margin
"m-1 m-2 m-3 m-4 m-5 m-6 m-8 m-10 m-12 m-16 m-20 m-24"

// Gap
"gap-1 gap-2 gap-3 gap-4 gap-5 gap-6 gap-8 gap-10 gap-12 gap-16"
```

## 🔤 Typography Scale

### Font Sizes
```css
--font-size-xs: 0.75rem;    /* 12px */
--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.25rem;    /* 20px */
--font-size-2xl: 1.5rem;    /* 24px */
--font-size-3xl: 1.875rem;  /* 30px */
--font-size-4xl: 2.25rem;   /* 36px */
--font-size-5xl: 3rem;      /* 48px */
--font-size-6xl: 3.75rem;   /* 60px */
```

### Font Weights
```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

### Line Heights
```css
--line-height-tight: 1.25;
--line-height-normal: 1.5;
--line-height-relaxed: 1.75;
```

### Tailwind Typography Classes
```typescript
// Font sizes
"text-xs text-sm text-base text-lg text-xl text-2xl text-3xl text-4xl text-5xl text-6xl"

// Font weights
"font-normal font-medium font-semibold font-bold"

// Line heights
"leading-tight leading-normal leading-relaxed"
```

## 🎯 Component-Specific Tokens

### Button Tokens
```typescript
// Button variants
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### Input Tokens
```typescript
// Input base styles
"flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
```

### Card Tokens
```typescript
// Card base styles
"rounded-lg border bg-card text-card-foreground shadow-sm"
```

## 🌙 Dark Mode Support

### Automatic Dark Mode
All components should support automatic dark mode using CSS custom properties:

```typescript
// Light mode
"bg-white text-gray-900 border-gray-200"

// Dark mode
"dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
```

### Dark Mode Utilities
```typescript
// Use semantic color names
"bg-background text-foreground"
"bg-card text-card-foreground"
"bg-primary text-primary-foreground"
"bg-secondary text-secondary-foreground"
"bg-muted text-muted-foreground"
"bg-accent text-accent-foreground"
```

## 🎨 Animation Tokens

### Transition Durations
```css
--transition-fast: 150ms;
--transition-normal: 200ms;
--transition-slow: 300ms;
```

### Easing Functions
```css
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
```

### Tailwind Animation Classes
```typescript
// Transitions
"transition-all transition-colors transition-opacity transition-transform"

// Durations
"duration-150 duration-200 duration-300 duration-500"

// Easing
"ease-in-out ease-out ease-in"
```

## 📱 Responsive Design

### Breakpoints
```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

### Responsive Utilities
```typescript
// Mobile first approach
"w-full md:w-auto lg:w-1/2 xl:w-1/3"

// Responsive spacing
"p-4 md:p-6 lg:p-8"

// Responsive typography
"text-sm md:text-base lg:text-lg"
```

## 🎯 Focus States

### Focus Ring
```typescript
// Standard focus ring
"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

// Custom focus styles
"focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
```

## 🔧 Utility Classes

### Common Patterns
```typescript
// Flexbox utilities
"flex items-center justify-center"
"flex flex-col space-y-4"
"flex flex-row space-x-4"

// Grid utilities
"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"

// Position utilities
"relative absolute fixed sticky"

// Overflow utilities
"overflow-hidden overflow-auto overflow-scroll"
```

## 📋 Usage Guidelines

### 1. Color Usage
- Always use semantic color names
- Support both light and dark modes
- Use opacity modifiers for hover states
- Maintain sufficient contrast ratios

### 2. Spacing Usage
- Use consistent spacing scale
- Prefer spacing utilities over custom values
- Consider responsive spacing needs
- Use logical spacing relationships

### 3. Typography Usage
- Use appropriate font sizes for hierarchy
- Maintain consistent line heights
- Consider readability and accessibility
- Use font weights for emphasis

### 4. Animation Usage
- Keep animations subtle and purposeful
- Use consistent timing and easing
- Consider reduced motion preferences
- Ensure animations enhance UX

### 5. Responsive Usage
- Design mobile-first
- Use appropriate breakpoints
- Test across device sizes
- Maintain functionality at all sizes
