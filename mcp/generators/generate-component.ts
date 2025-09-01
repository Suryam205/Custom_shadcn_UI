#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface GenerateComponentOptions {
  name: string;
  type: "basic" | "complex" | "form" | "layout" | "data";
  props?: Record<string, any>;
  description?: string;
  category?: string;
}

interface ComponentTemplate {
  imports: string;
  variants: string;
  interface: string;
  component: string;
  exports: string;
}

// Load templates
function loadTemplates(): Record<string, ComponentTemplate> {
  const templatesPath = join(__dirname, "templates");
  
  if (!existsSync(templatesPath)) {
    mkdirSync(templatesPath, { recursive: true });
  }

  return {
    basic: {
      imports: `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"`,
      variants: `const {{componentName}}Variants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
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
)`,
      interface: `export interface {{componentName}}Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof {{componentName}}Variants> {
  // Add custom props here
}`,
      component: `const {{componentName}} = React.forwardRef<HTMLDivElement, {{componentName}}Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        className={cn({{componentName}}Variants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
{{componentName}}.displayName = "{{componentName}}"`,
      exports: `export { {{componentName}}, {{componentName}}Variants }`
    },
    complex: {
      imports: `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronRight, Plus, Minus } from "lucide-react"`,
      variants: `const {{componentName}}Variants = cva(
  "relative w-full rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      variant: {
        default: "border-border",
        destructive: "border-destructive",
        success: "border-green-500",
      },
      size: {
        default: "p-4",
        sm: "p-3",
        lg: "p-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)`,
      interface: `export interface {{componentName}}Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof {{componentName}}Variants> {
  title?: string
  description?: string
  isExpanded?: boolean
  onToggle?: (expanded: boolean) => void
  children?: React.ReactNode
}`,
      component: `const {{componentName}} = React.forwardRef<HTMLDivElement, {{componentName}}Props>(
  ({ className, variant, size, title, description, isExpanded = false, onToggle, children, ...props }, ref) => {
    const [expanded, setExpanded] = React.useState(isExpanded)

    const handleToggle = () => {
      const newExpanded = !expanded
      setExpanded(newExpanded)
      onToggle?.(newExpanded)
    }

    return (
      <div
        className={cn({{componentName}}Variants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {title && (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleToggle}
                className="flex items-center space-x-2 text-left font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {expanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <span>{title}</span>
              </button>
            </div>
          </div>
        )}
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
        {expanded && children && (
          <div className="mt-4 pt-4 border-t border-border">
            {children}
          </div>
        )}
      </div>
    )
  }
)
{{componentName}}.displayName = "{{componentName}}"`,
      exports: `export { {{componentName}}, {{componentName}}Variants }`
    },
    form: {
      imports: `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"`,
      variants: `const {{componentName}}Variants = cva(
  "space-y-4",
  {
    variants: {
      variant: {
        default: "",
        compact: "space-y-2",
        spacious: "space-y-6",
      },
      size: {
        default: "",
        sm: "text-sm",
        lg: "text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)`,
      interface: `export interface {{componentName}}Props
  extends React.HTMLAttributes<HTMLFormElement>,
    VariantProps<typeof {{componentName}}Variants> {
  onSubmit?: (data: any) => void
  onCancel?: () => void
  submitLabel?: string
  cancelLabel?: string
  loading?: boolean
}`,
      component: `const {{componentName}} = React.forwardRef<HTMLFormElement, {{componentName}}Props>(
  ({ className, variant, size, onSubmit, onCancel, submitLabel = "Submit", cancelLabel = "Cancel", loading = false, children, ...props }, ref) => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData)
      onSubmit?.(data)
    }

    return (
      <form
        ref={ref}
        onSubmit={handleSubmit}
        className={cn({{componentName}}Variants({ variant, size, className }))}
        {...props}
      >
        {children}
        <div className="flex items-center justify-end space-x-2 pt-4">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={loading}
            >
              {cancelLabel}
            </Button>
          )}
          <Button type="submit" disabled={loading}>
            {loading ? "Loading..." : submitLabel}
          </Button>
        </div>
      </form>
    )
  }
)
{{componentName}}.displayName = "{{componentName}}"`,
      exports: `export { {{componentName}}, {{componentName}}Variants }`
    },
    layout: {
      imports: `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"`,
      variants: `const {{componentName}}Variants = cva(
  "flex",
  {
    variants: {
      direction: {
        row: "flex-row",
        column: "flex-col",
        "row-reverse": "flex-row-reverse",
        "column-reverse": "flex-col-reverse",
      },
      align: {
        start: "items-start",
        center: "items-center",
        end: "items-end",
        stretch: "items-stretch",
        baseline: "items-baseline",
      },
      justify: {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly",
      },
      gap: {
        none: "",
        sm: "gap-2",
        md: "gap-4",
        lg: "gap-6",
        xl: "gap-8",
      },
    },
    defaultVariants: {
      direction: "row",
      align: "start",
      justify: "start",
      gap: "none",
    },
  }
)`,
      interface: `export interface {{componentName}}Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof {{componentName}}Variants> {
  children?: React.ReactNode
}`,
      component: `const {{componentName}} = React.forwardRef<HTMLDivElement, {{componentName}}Props>(
  ({ className, direction, align, justify, gap, children, ...props }, ref) => {
    return (
      <div
        className={cn({{componentName}}Variants({ direction, align, justify, gap, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    )
  }
)
{{componentName}}.displayName = "{{componentName}}"`,
      exports: `export { {{componentName}}, {{componentName}}Variants }`
    },
    data: {
      imports: `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Loader2, AlertCircle, CheckCircle } from "lucide-react"`,
      variants: `const {{componentName}}Variants = cva(
  "w-full",
  {
    variants: {
      variant: {
        default: "",
        loading: "opacity-50",
        error: "border-destructive",
        success: "border-green-500",
      },
      size: {
        default: "",
        sm: "text-sm",
        lg: "text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)`,
      interface: `export interface {{componentName}}Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof {{componentName}}Variants> {
  data?: any[]
  loading?: boolean
  error?: string | null
  emptyMessage?: string
  onRefresh?: () => void
}`,
      component: `const {{componentName}} = React.forwardRef<HTMLDivElement, {{componentName}}Props>(
  ({ className, variant, size, data = [], loading = false, error = null, emptyMessage = "No data available", onRefresh, ...props }, ref) => {
    const getVariant = () => {
      if (loading) return "loading"
      if (error) return "error"
      if (data.length === 0) return "default"
      return "default"
    }

    return (
      <div
        ref={ref}
        className={cn({{componentName}}Variants({ variant: getVariant(), size, className }))}
        {...props}
      >
        {loading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="ml-2">Loading...</span>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center p-8 text-destructive">
            <AlertCircle className="h-6 w-6 mr-2" />
            <span>{error}</span>
            {onRefresh && (
              <button
                onClick={onRefresh}
                className="ml-4 text-sm underline hover:no-underline"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {!loading && !error && data.length === 0 && (
          <div className="flex items-center justify-center p-8 text-muted-foreground">
            <span>{emptyMessage}</span>
          </div>
        )}

        {!loading && !error && data.length > 0 && (
          <div className="space-y-2">
            {data.map((item, index) => (
              <div key={index} className="p-4 border rounded-lg">
                {/* Render your data item here */}
                <pre className="text-sm">{JSON.stringify(item, null, 2)}</pre>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }
)
{{componentName}}.displayName = "{{componentName}}"`,
      exports: `export { {{componentName}}, {{componentName}}Variants }`
    }
  };
}

// Generate component code
function generateComponentCode(options: GenerateComponentOptions): string {
  const { name, type } = options;
  
  // Check for custom template first
  const customTemplatePath = join(__dirname, "templates", `${name.toLowerCase()}.ts`);
  const kebabTemplatePath = join(__dirname, "templates", `${name.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '')}.ts`);
  
  if (existsSync(customTemplatePath)) {
    return readFileSync(customTemplatePath, "utf-8");
  }
  
  if (existsSync(kebabTemplatePath)) {
    return readFileSync(kebabTemplatePath, "utf-8");
  }
  
  const templates = loadTemplates();
  const template = templates[type] || templates.basic;

  let code = template.imports + "\n\n";
  code += template.variants.replace(/\{\{componentName\}\}/g, name) + "\n\n";
  code += template.interface.replace(/\{\{componentName\}\}/g, name) + "\n\n";
  code += template.component.replace(/\{\{componentName\}\}/g, name) + "\n\n";
  code += template.exports.replace(/\{\{componentName\}\}/g, name);

  return code;
}

// Update registry
function updateRegistry(options: GenerateComponentOptions) {
  const registryPath = join(__dirname, "..", "registry.json");
  const registry = JSON.parse(readFileSync(registryPath, "utf-8"));

  const componentName = options.name.toLowerCase();
  const fileName = `${componentName}.tsx`;
  const filePath = `components/${options.category || "custom"}/${fileName}`;

  registry.components[componentName] = {
    name: componentName,
    category: options.category || "custom",
    type: options.type,
    description: options.description || `A ${options.type} component`,
    filePath,
    dependencies: getDependencies(options.type),
    props: options.props || {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Update category count
  const category = options.category || "custom";
  if (registry.categories[category]) {
    registry.categories[category].count += 1;
  }

  // Update total count
  registry.metadata.totalComponents += 1;
  registry.metadata.lastUpdated = new Date().toISOString();

  writeFileSync(registryPath, JSON.stringify(registry, null, 2));
}

// Get dependencies based on component type
function getDependencies(type: string): string[] {
  const baseDeps = ["react", "class-variance-authority", "clsx"];
  
  switch (type) {
    case "complex":
      return [...baseDeps, "lucide-react"];
    case "form":
      return [...baseDeps, "@radix-ui/react-label"];
    case "data":
      return [...baseDeps, "lucide-react"];
    default:
      return baseDeps;
  }
}

// Main function
export async function generateComponent(options: GenerateComponentOptions) {
  const { name, type, category = "custom" } = options;

  // Validate component name
  if (!/^[A-Z][a-zA-Z0-9]*$/.test(name)) {
    throw new Error("Component name must be PascalCase and start with a capital letter");
  }

  // Create component directory
  const componentDir = join(__dirname, "..", "..", "components", category);
  if (!existsSync(componentDir)) {
    mkdirSync(componentDir, { recursive: true });
  }

  // Generate component code
  const componentCode = generateComponentCode(options);
  const fileName = `${name.toLowerCase()}.tsx`;
  const filePath = join(componentDir, fileName);

  // Write component file
  writeFileSync(filePath, componentCode);

  // Update registry
  updateRegistry(options);

  return {
    success: true,
    component: {
      name,
      type,
      category,
      filePath: `components/${category}/${fileName}`,
      code: componentCode,
    },
    message: `Component '${name}' generated successfully in ${filePath}`,
  };
}

// CLI support
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  
  // Parse arguments in format: --name value --type value --category value
  let name: string | undefined;
  let type: string | undefined;
  let category: string | undefined;
  
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i];
    const value = args[i + 1];
    
    if (flag === "--name") name = value;
    if (flag === "--type") type = value;
    if (flag === "--category") category = value;
  }

  if (!name) {
    console.error("Usage: npx tsx generate-component.ts --name ComponentName --type basic --category custom");
    process.exit(1);
  }

  generateComponent({
    name,
    type: type || "basic",
    category: category || "custom",
  }).then(result => {
    console.log(JSON.stringify(result, null, 2));
  }).catch(error => {
    console.error("Error generating component:", error.message);
    process.exit(1);
  });
}
