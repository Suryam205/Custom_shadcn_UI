import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const UserProfileVariants = cva(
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
)

export interface UserProfileProps
  extends React.HTMLAttributes<HTMLFormElement>,
    VariantProps<typeof UserProfileVariants> {
  onSubmit?: (data: any) => void
  onCancel?: () => void
  submitLabel?: string
  cancelLabel?: string
  loading?: boolean
}

const UserProfile = React.forwardRef<HTMLFormElement, UserProfileProps>(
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
        className={cn(UserProfileVariants({ variant, size, className }))}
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
UserProfile.displayName = "UserProfile"

export { UserProfile, UserProfileVariants }