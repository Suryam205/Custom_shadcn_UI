# Shadcn++ Style Guide

This document defines the standards and patterns that all components in the Shadcn++ system must follow.

## 📁 File Structure

```
components/
├── ui/           # Core Shadcn components
└── custom/       # Extended components
```

## 🎯 Component Standards

### 1. File Naming
- Use kebab-case for file names: `kanban-board.tsx`
- Use PascalCase for component names: `KanbanBoard`
- Export the component as the default export

### 2. Component Structure

```typescript
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// 1. Define variants using class-variance-authority
const componentVariants = cva(
  "base-classes",
  {
    variants: {
      variant: {
        default: "default-classes",
        secondary: "secondary-classes",
        // ... other variants
      },
      size: {
        default: "default-size",
        sm: "sm-size",
        lg: "lg-size",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// 2. Define interface extending VariantProps
export interface ComponentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof componentVariants> {
  // Additional props
}

// 3. Component implementation
const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        className={cn(componentVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Component.displayName = "Component"

export { Component, componentVariants }
```

### 3. Props Standards

#### Required Props Pattern
```typescript
interface ComponentProps {
  // Required props
  requiredProp: string
  
  // Optional props with defaults
  optionalProp?: string
  
  // Boolean props
  isEnabled?: boolean
  
  // Function props
  onAction?: (value: string) => void
  
  // Complex props
  data?: Array<{ id: string; label: string }>
}
```

#### Event Handler Naming
- Use `on` prefix: `onClick`, `onChange`, `onSubmit`
- Use descriptive names: `onItemSelect`, `onDragEnd`
- Always include proper TypeScript types

### 4. Styling Standards

#### Tailwind CSS
- Use Tailwind utility classes
- Group related classes logically
- Use `cn()` utility for conditional classes
- Follow responsive design patterns

#### Dark Mode Support
```typescript
// Always include dark mode variants
"bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
```

#### Accessibility
```typescript
// Include proper ARIA attributes
<div
  role="button"
  aria-label="Description"
  aria-pressed={isPressed}
  tabIndex={0}
>
```

### 5. Component Types

#### Basic Components
- Simple UI elements (Button, Input, Badge)
- Single responsibility
- Minimal props
- High reusability

#### Complex Components
- Multiple sub-components
- Complex state management
- Multiple variants
- Rich interactions

#### Form Components
- Form validation support
- Error state handling
- Accessibility features
- Label associations

#### Layout Components
- Structural elements
- Spacing and positioning
- Responsive behavior
- Container patterns

#### Data Components
- Data visualization
- State management
- Loading states
- Error handling

## 🔧 Utility Functions

### cn() Function
Always use the `cn()` utility for class merging:
```typescript
import { cn } from "@/lib/utils"

className={cn(
  "base-classes",
  variant && "variant-classes",
  className
)}
```

### forwardRef Pattern
Use `React.forwardRef` for all components:
```typescript
const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={className} {...props} />
  }
)
Component.displayName = "Component"
```

## 📦 Dependencies

### Core Dependencies
- `react` - React library
- `class-variance-authority` - Variant management
- `clsx` - Class name utilities
- `tailwind-merge` - Tailwind class merging

### Radix UI Dependencies
- Use Radix UI primitives when available
- Import specific components: `@radix-ui/react-dialog`
- Follow Radix UI patterns and APIs

### Icon Dependencies
- Use `lucide-react` for icons
- Import specific icons: `import { Plus } from "lucide-react"`

## 🎨 Design Tokens

### Colors
```typescript
// Use semantic color names
"bg-primary text-primary-foreground"
"bg-secondary text-secondary-foreground"
"bg-muted text-muted-foreground"
"bg-accent text-accent-foreground"
```

### Spacing
```typescript
// Use consistent spacing scale
"p-1 p-2 p-3 p-4 p-6 p-8 p-12 p-16"
"m-1 m-2 m-3 m-4 m-6 m-8 m-12 m-16"
```

### Typography
```typescript
// Use typography scale
"text-xs text-sm text-base text-lg text-xl text-2xl"
"font-normal font-medium font-semibold font-bold"
```

## 🔍 Validation Rules

### Required Checks
1. Component follows naming conventions
2. Uses `forwardRef` pattern
3. Includes proper TypeScript types
4. Uses `cn()` utility for classes
5. Includes dark mode support
6. Has proper accessibility attributes
7. Follows variant pattern with `cva`
8. Exports component and variants

### Quality Checks
1. No console.log statements
2. Proper error handling
3. Performance considerations
4. Mobile responsiveness
5. Keyboard navigation support

## 📝 Documentation

### Component Comments
```typescript
/**
 * Component description
 * 
 * @example
 * ```tsx
 * <Component variant="default" size="lg">
 *   Content
 * </Component>
 * ```
 */
```

### Props Documentation
```typescript
interface ComponentProps {
  /** Description of the prop */
  propName: string
  
  /** Description with options */
  variant?: "default" | "secondary" | "destructive"
}
```

## 🚀 Best Practices

1. **Composition over Configuration**: Prefer composition patterns
2. **Single Responsibility**: Each component has one clear purpose
3. **Consistent API**: Similar components should have similar APIs
4. **Performance**: Use React.memo when appropriate
5. **Testing**: Components should be easily testable
6. **Documentation**: Include usage examples
7. **Accessibility**: Follow WCAG guidelines
8. **Internationalization**: Support RTL and translations

## 🔄 Migration Guide

When updating existing components:
1. Follow new naming conventions
2. Update to use `cva` for variants
3. Add proper TypeScript types
4. Include dark mode support
5. Add accessibility features
6. Update documentation
