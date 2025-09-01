import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const CustomLayoutVariants = cva(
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
)

export interface CustomLayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof CustomLayoutVariants> {
  children?: React.ReactNode
}

const CustomLayout = React.forwardRef<HTMLDivElement, CustomLayoutProps>(
  ({ className, direction, align, justify, gap, children, ...props }, ref) => {
    return (
      <div
        className={cn(CustomLayoutVariants({ direction, align, justify, gap, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CustomLayout.displayName = "CustomLayout"

export { CustomLayout, CustomLayoutVariants }