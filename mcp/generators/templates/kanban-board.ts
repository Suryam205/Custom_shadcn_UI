import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Plus, MoreHorizontal, GripVertical } from "lucide-react"

const KanbanBoardVariants = cva(
  "w-full h-full bg-background",
  {
    variants: {
      variant: {
        default: "",
        compact: "p-2",
        spacious: "p-6",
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

export interface KanbanBoardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof KanbanBoardVariants> {
  columns?: Array<{
    id: string
    title: string
    items: Array<{
      id: string
      title: string
      description?: string
      status?: string
    }>
  }>
  onDragEnd?: (result: any) => void
  onColumnAdd?: () => void
  onItemAdd?: (columnId: string) => void
  onItemEdit?: (itemId: string, columnId: string) => void
  onItemDelete?: (itemId: string, columnId: string) => void
}

const KanbanBoard = React.forwardRef<HTMLDivElement, KanbanBoardProps>(
  ({ className, variant, size, columns = [], onDragEnd, onColumnAdd, onItemAdd, onItemEdit, onItemDelete, ...props }, ref) => {
    const [draggedItem, setDraggedItem] = React.useState<string | null>(null)

    const handleDragStart = (itemId: string) => {
      setDraggedItem(itemId)
    }

    const handleDragEnd = (itemId: string, targetColumnId: string) => {
      setDraggedItem(null)
      onDragEnd?.({ itemId, targetColumnId })
    }

    return (
      <div
        ref={ref}
        className={cn(KanbanBoardVariants({ variant, size, className }))}
        {...props}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => (
            <div
              key={column.id}
              className="flex-shrink-0 w-80 bg-muted/50 rounded-lg border border-border"
            >
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{column.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {column.items.length}
                    </span>
                    <button
                      onClick={() => onItemAdd?.(column.id)}
                      className="p-1 hover:bg-accent rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      aria-label="Add item"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-2 space-y-2 min-h-[200px]">
                {column.items.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => handleDragStart(item.id)}
                    onDragEnd={() => handleDragEnd(item.id, column.id)}
                    className={cn(
                      "p-3 bg-card border border-border rounded-md cursor-move transition-all hover:shadow-md",
                      draggedItem === item.id && "opacity-50"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {item.description}
                          </p>
                        )}
                        {item.status && (
                          <span className="inline-block mt-2 px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                            {item.status}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onItemEdit?.(item.id, column.id)}
                          className="p-1 hover:bg-accent rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          aria-label="Edit item"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onItemDelete?.(item.id, column.id)}
                          className="p-1 hover:bg-destructive/10 hover:text-destructive rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          aria-label="Delete item"
                        >
                          <GripVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          <div className="flex-shrink-0 w-80">
            <button
              onClick={onColumnAdd}
              className="w-full h-full min-h-[200px] border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                <span>Add Column</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    )
  }
)
KanbanBoard.displayName = "KanbanBoard"

export { KanbanBoard, KanbanBoardVariants }
