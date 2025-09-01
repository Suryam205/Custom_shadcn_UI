import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronRight, Plus, Minus } from "lucide-react"

const NotificationCenterVariants = cva(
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
)

export interface NotificationCenterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof NotificationCenterVariants> {
  title?: string
  description?: string
  isExpanded?: boolean
  onToggle?: (expanded: boolean) => void
  children?: React.ReactNode
}

const NotificationCenter = React.forwardRef<HTMLDivElement, NotificationCenterProps>(
  ({ className, variant, size, title, description, isExpanded = false, onToggle, children, ...props }, ref) => {
    const [expanded, setExpanded] = React.useState(isExpanded)

    const handleToggle = () => {
      const newExpanded = !expanded
      setExpanded(newExpanded)
      onToggle?.(newExpanded)
    }

    return (
      <div
        className={cn(NotificationCenterVariants({ variant, size, className }))}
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
NotificationCenter.displayName = "NotificationCenter"

export { NotificationCenter, NotificationCenterVariants }