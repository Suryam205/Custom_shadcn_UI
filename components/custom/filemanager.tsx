import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Loader2, AlertCircle, CheckCircle } from "lucide-react"

const FileManagerVariants = cva(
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
)

export interface FileManagerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof FileManagerVariants> {
  data?: any[]
  loading?: boolean
  error?: string | null
  emptyMessage?: string
  onRefresh?: () => void
}

const FileManager = React.forwardRef<HTMLDivElement, FileManagerProps>(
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
        className={cn(FileManagerVariants({ variant: getVariant(), size, className }))}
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
FileManager.displayName = "FileManager"

export { FileManager, FileManagerVariants }