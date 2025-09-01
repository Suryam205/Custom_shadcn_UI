import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { 
  Loader2, 
  AlertCircle, 
  CheckCircle, 
  ChevronUp, 
  ChevronDown, 
  Search,
  Filter,
  ChevronLeft,
  ChevronRight
} from "lucide-react"

const DataTableVariants = cva(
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

export interface DataTableColumn {
  key: string
  label: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, row: any) => React.ReactNode
}

export interface DataTableProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof DataTableVariants> {
  data?: any[]
  columns?: DataTableColumn[]
  loading?: boolean
  error?: string | null
  emptyMessage?: string
  onRefresh?: () => void
  pageSize?: number
  showPagination?: boolean
  showSearch?: boolean
  showFilters?: boolean
}

interface SortState {
  key: string | null
  direction: 'asc' | 'desc'
}

interface FilterState {
  [key: string]: string
}

const DataTable = React.forwardRef<HTMLDivElement, DataTableProps>(
  ({ 
    className, 
    variant, 
    size, 
    data = [], 
    columns = [],
    loading = false, 
    error = null, 
    emptyMessage = "No data available", 
    onRefresh,
    pageSize = 10,
    showPagination = true,
    showSearch = true,
    showFilters = true,
    ...props 
  }, ref) => {
    
    // State for sorting and filtering
    const [sortState, setSortState] = React.useState<SortState>({ key: null, direction: 'asc' })
    const [filterState, setFilterState] = React.useState<FilterState>({})
    const [searchTerm, setSearchTerm] = React.useState('')
    const [currentPage, setCurrentPage] = React.useState(1)

    // Process data with sorting and filtering
    const processedData = React.useMemo(() => {
      let result = [...data]

      // Apply search filter
      if (searchTerm) {
        result = result.filter(row => 
          Object.values(row).some(value => 
            String(value).toLowerCase().includes(searchTerm.toLowerCase())
          )
        )
      }

      // Apply column filters
      Object.entries(filterState).forEach(([key, value]) => {
        if (value) {
          result = result.filter(row => 
            String(row[key]).toLowerCase().includes(value.toLowerCase())
          )
        }
      })

      // Apply sorting
      if (sortState.key) {
        result.sort((a, b) => {
          const aVal = a[sortState.key!]
          const bVal = b[sortState.key!]
          
          if (aVal < bVal) return sortState.direction === 'asc' ? -1 : 1
          if (aVal > bVal) return sortState.direction === 'asc' ? 1 : -1
          return 0
        })
      }

      return result
    }, [data, searchTerm, filterState, sortState])

    // Pagination
    const totalPages = Math.ceil(processedData.length / pageSize)
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    const paginatedData = processedData.slice(startIndex, endIndex)

    // Handle sorting
    const handleSort = (key: string) => {
      setSortState(prev => ({
        key,
        direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
      }))
    }

    // Handle filtering
    const handleFilter = (key: string, value: string) => {
      setFilterState(prev => ({
        ...prev,
        [key]: value
      }))
      setCurrentPage(1) // Reset to first page when filtering
    }

    // Handle search
    const handleSearch = (value: string) => {
      setSearchTerm(value)
      setCurrentPage(1) // Reset to first page when searching
    }

    const getVariant = () => {
      if (loading) return "loading"
      if (error) return "error"
      if (data.length === 0) return "default"
      return "default"
    }

    return (
      <div
        ref={ref}
        className={cn(DataTableVariants({ variant: getVariant(), size, className }))}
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
          <div className="space-y-4">
            {/* Search and Filters */}
            {(showSearch || showFilters) && (
              <div className="flex flex-col sm:flex-row gap-4 p-4 bg-muted/50 rounded-lg">
                {showSearch && (
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}
                
                {showFilters && columns.filter(col => col.filterable).map(column => (
                  <div key={column.key} className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder={`Filter ${column.label}...`}
                      value={filterState[column.key] || ''}
                      onChange={(e) => handleFilter(column.key, e.target.value)}
                      className="pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Results count */}
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1}-{Math.min(endIndex, processedData.length)} of {processedData.length} results
            </div>

            {/* Table */}
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    {columns.map(column => (
                      <th
                        key={column.key}
                        className={cn(
                          "px-4 py-3 text-left font-medium",
                          column.sortable && "cursor-pointer hover:bg-muted/70"
                        )}
                        onClick={() => column.sortable && handleSort(column.key)}
                      >
                        <div className="flex items-center gap-2">
                          <span>{column.label}</span>
                          {column.sortable && (
                            <div className="flex flex-col">
                              <ChevronUp 
                                className={cn(
                                  "h-3 w-3",
                                  sortState.key === column.key && sortState.direction === 'asc' 
                                    ? "text-primary" 
                                    : "text-muted-foreground"
                                )}
                              />
                              <ChevronDown 
                                className={cn(
                                  "h-3 w-3 -mt-1",
                                  sortState.key === column.key && sortState.direction === 'desc' 
                                    ? "text-primary" 
                                    : "text-muted-foreground"
                                )}
                              />
                            </div>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((row, index) => (
                    <tr key={index} className="border-t hover:bg-muted/30">
                      {columns.map(column => (
                        <td key={column.key} className="px-4 py-3">
                          {column.render 
                            ? column.render(row[column.key], row)
                            : String(row[column.key] || '')
                          }
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {showPagination && totalPages > 1 && (
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={cn(
                          "px-3 py-2 border rounded-md text-sm",
                          currentPage === page 
                            ? "bg-primary text-primary-foreground" 
                            : "hover:bg-muted/50"
                        )}
                      >
                        {page}
                      </button>
                    )
                  })}
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }
)

DataTable.displayName = "DataTable"

export { DataTable, DataTableVariants }