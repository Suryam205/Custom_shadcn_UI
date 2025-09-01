import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Menu, X, Home, Settings, Users, BarChart3, FileText, Bell, Search, User } from "lucide-react"

const DashboardVariants = cva(
  "min-h-screen bg-background",
  {
    variants: {
      variant: {
        default: "",
        compact: "p-2",
        spacious: "p-6",
      },
      sidebar: {
        default: "sidebar-visible",
        collapsed: "sidebar-collapsed",
        hidden: "sidebar-hidden",
      },
    },
    defaultVariants: {
      variant: "default",
      sidebar: "default",
    },
  }
)

export interface DashboardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof DashboardVariants> {
  children?: React.ReactNode
  sidebarItems?: Array<{
    id: string
    label: string
    icon?: React.ReactNode
    href?: string
    badge?: string
  }>
  headerContent?: React.ReactNode
  onSidebarToggle?: (collapsed: boolean) => void
  onSidebarItemClick?: (itemId: string) => void
}

const Dashboard = React.forwardRef<HTMLDivElement, DashboardProps>(
  ({ className, variant, sidebar, sidebarItems = [], headerContent, onSidebarToggle, onSidebarItemClick, children, ...props }, ref) => {
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

    const handleSidebarToggle = () => {
      const newCollapsed = !sidebarCollapsed
      setSidebarCollapsed(newCollapsed)
      onSidebarToggle?.(newCollapsed)
    }

    const handleSidebarItemClick = (itemId: string) => {
      onSidebarItemClick?.(itemId)
      setMobileMenuOpen(false)
    }

    const defaultSidebarItems = [
      { id: "dashboard", label: "Dashboard", icon: <Home className="h-4 w-4" />, href: "/" },
      { id: "analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" />, href: "/analytics" },
      { id: "users", label: "Users", icon: <Users className="h-4 w-4" />, href: "/users", badge: "12" },
      { id: "reports", label: "Reports", icon: <FileText className="h-4 w-4" />, href: "/reports" },
      { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" />, href: "/settings" },
    ]

    const items = sidebarItems.length > 0 ? sidebarItems : defaultSidebarItems

    return (
      <div
        ref={ref}
        className={cn(DashboardVariants({ variant, sidebar, className }))}
        {...props}
      >
        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={cn(
            "fixed left-0 top-0 z-50 h-full w-64 transform bg-card border-r border-border transition-transform duration-300 ease-in-out lg:translate-x-0",
            sidebarCollapsed && "lg:w-16",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          )}
        >
          <div className="flex h-full flex-col">
            {/* Sidebar Header */}
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              {!sidebarCollapsed && (
                <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
              )}
              <button
                onClick={handleSidebarToggle}
                className="hidden lg:flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Menu className="h-4 w-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden h-8 w-8 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sidebar Navigation */}
            <nav className="flex-1 space-y-1 p-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSidebarItemClick(item.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    sidebarCollapsed && "justify-center px-2"
                  )}
                >
                  {item.icon}
                  {!sidebarCollapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="border-t border-border p-2">
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  sidebarCollapsed && "justify-center px-2"
                )}
              >
                <User className="h-4 w-4" />
                {!sidebarCollapsed && <span>Profile</span>}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div
          className={cn(
            "flex flex-col transition-all duration-300 ease-in-out",
            sidebarCollapsed ? "lg:ml-16" : "lg:ml-64"
          )}
        >
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background px-4 lg:px-6">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden h-8 w-8 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-sm">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-full rounded-md border border-input bg-background pl-10 pr-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2">
              <button className="relative h-8 w-8 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-destructive" />
              </button>
              {headerContent}
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    )
  }
)
Dashboard.displayName = "Dashboard"

export { Dashboard, DashboardVariants }
