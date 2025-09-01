# 🚀 Shadcn++ MCP Workflow Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Current Project Status](#current-project-status)
3. [Prerequisites](#prerequisites)
4. [Initial Setup](#initial-setup)
5. [Cursor AI Integration](#cursor-ai-integration)
6. [Building Projects from Scratch](#building-projects-from-scratch)
7. [Creating New Components](#creating-new-components)
8. [Advanced Workflows](#advanced-workflows)
9. [Component Showcase](#component-showcase)
10. [Troubleshooting](#troubleshooting)
11. [Best Practices](#best-practices)
12. [Flowcharts](#flowcharts)

---

## 🎯 Overview

This guide walks you through the complete workflow of using **Shadcn++ MCP** with **Cursor AI** to build React projects from scratch. You'll learn how to:

- ✅ Set up the Shadcn++ MCP server with **dual server support**
- ✅ Connect Cursor AI to your MCP servers
- ✅ Generate new projects with **44 consistent components**
- ✅ Create custom components using AI with **advanced features**
- ✅ Maintain a growing component library with **automated validation**

---

## 📊 Current Project Status

### **✅ System Overview**
- **44 Total Components** in registry
- **2 MCP Servers** running (Shadcn + Shadcn++)
- **13 Custom Components** with advanced features
- **Advanced DataTable** with sorting/filtering/pagination
- **Interactive Demos** for all components
- **TypeScript Support** throughout
- **Responsive Design** with Tailwind CSS

### **🚀 Featured Components**
- **DataTable** - Advanced table with sorting, filtering, pagination
- **KanbanBoard** - Drag-and-drop project management
- **Calendar** - Interactive calendar component
- **Timeline** - Collapsible timeline with events
- **FileManager** - File browser with upload/download
- **RichTextEditor** - WYSIWYG text editor
- **NotificationCenter** - Real-time notification system

### **📁 Project Structure**
```
MCP/
├── mcp/                    # MCP server and configuration
│   ├── server.ts          # Main MCP server (308 lines)
│   ├── registry.json      # Component registry (44 components)
│   ├── style-guide.md     # Component standards
│   ├── theme.md           # Design tokens
│   └── generators/        # Component generation tools
│       ├── generate-component.ts    # Component generator (557 lines)
│       ├── validate-components.ts   # Quality validation (333 lines)
│       └── templates/              # Component templates
├── components/            # All UI components
│   ├── ui/               # Core Shadcn components (1 component)
│   ├── custom/           # Extended components (13 components)
│   ├── layout/           # Layout components (1 component)
│   ├── data/             # Data components (1 component)
│   └── form/             # Form components (1 component)
├── demos/                # Interactive component demos
│   ├── custom-components-demo.html
│   ├── datatable-demo.html
│   └── kanban-demo.html
└── docs/                 # Documentation
```

---

## 📋 Prerequisites

Before starting, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Cursor** (latest version)
- **Git** (for version control)
- **TypeScript** knowledge (basic)
- **React** knowledge (basic)

---

## 🛠️ Initial Setup

### Step 1: Clone/Create Your Shadcn++ Repository

```bash
# Option 1: Clone existing repo
git clone <your-shadcn-plus-repo>
cd MCP

# Option 2: Create new repo
mkdir my-shadcn-plus
cd my-shadcn-plus
```

### Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 3: Verify MCP Server

```bash
# Test the MCP server
npm run mcp:start

# You should see: "Shadcn++ MCP server started"
```

### Step 4: View Component Demos

```bash
# Open demos in browser
open custom-components-demo.html
open datatable-demo.html
open kanban-demo.html
```

---

## 🔗 Cursor AI Integration

### Step 1: Configure Cursor AI

Your `cursor.json` is already configured with **dual MCP servers**:

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["@shadcn/ui@latest", "mcp"],
      "cwd": "/Users/suryamkandapu/Desktop/MCP"
    },
    "shadcn-plus": {
      "command": "npm",
      "args": ["run", "mcp:start"],
      "cwd": "/Users/suryamkandapu/Desktop/MCP"
    }
  }
}
```

**Important**: Replace `/Users/suryamkandapu/Desktop/MCP` with your actual repository path.

### Step 2: Restart Cursor

1. **Quit Cursor completely** (Cmd+Q on Mac, Ctrl+Q on Windows/Linux)
2. **Wait 10 seconds**
3. **Reopen Cursor**

### Step 3: Verify Integration

In Cursor, ask:
```
"What MCP servers do you have access to?"
```

**Expected Response:**
```
I have access to the following MCP servers:

1. shadcn - Official Shadcn UI MCP server
   - Available tools: Official Shadcn UI components and tools

2. shadcn-plus - Custom Shadcn++ component generation system
   - Available tools:
     - list_components: List all 44 available components
     - get_component: Get source code and metadata
     - generate_component: Generate new components with advanced features
     - validate_component: Validate components against standards
     - update_registry: Update component registry with metadata
```

---

## 🏗️ Building Projects from Scratch

### Workflow 1: New React Project Setup

#### Step 1: Create New Project

```bash
# Create new React project
npx create-react-app my-app --template typescript
cd my-app

# Or with Vite
npm create vite@latest my-app -- --template react-ts
cd my-app
```

#### Step 2: Install Shadcn++ Dependencies

```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react
npm install -D tailwindcss postcss autoprefixer
```

#### Step 3: Configure Tailwind CSS

```bash
npx tailwindcss init -p
```

Update `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
    },
  },
  plugins: [],
}
```

#### Step 4: Add CSS Variables

Create `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 84% 4.9%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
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
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

#### Step 5: Create Utils File

Create `src/lib/utils.ts`:
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Workflow 2: Generate Components Using Cursor AI

#### Step 1: Ask Cursor to List Available Components

```
"Can you list all the components in the shadcn-plus registry?"
```

#### Step 2: Generate Basic Components

```
"Generate a button component for my project"
```

#### Step 3: Generate Complex Components

```
"Create a user profile card component with avatar, name, email, and edit button"
```

#### Step 4: Generate Advanced Components

```
"Create a data table component with sorting, filtering, and pagination"
```

#### Step 5: Generate Layout Components

```
"Build a dashboard layout with sidebar, header, and main content area"
```

---

## 🎨 Creating New Components

### Method 1: Using Cursor AI (Recommended)

#### Step 1: Describe Your Component

Be specific about what you want:

```
"Create a product card component that displays:
- Product image
- Product name
- Price
- Rating stars
- Add to cart button
- Wishlist button
Use the 'complex' template and make it responsive"
```

#### Step 2: Review Generated Code

Cursor will generate the component and show you the code. Review it and ask for modifications if needed:

```
"Can you add hover effects to the product card?"
"Make the price text larger and bold"
"Add a discount badge if the product is on sale"
```

#### Step 3: Copy to Your Project

Copy the generated component code to your project's `src/components/` directory.

### Method 2: Using CLI Commands

#### Step 1: Navigate to Shadcn++ Directory

```bash
cd /path/to/your/MCP
```

#### Step 2: Generate Component

```bash
# Basic component
npm run generate:component -- --name ProductCard --type basic

# Complex component
npm run generate:component -- --name UserDashboard --type complex

# Form component
npm run generate:component -- --name ContactForm --type form

# Data component
npm run generate:component -- --name DataTable --type data

# Layout component
npm run generate:component -- --name Dashboard --type layout
```

#### Step 3: Copy to Your Project

```bash
cp components/custom/ProductCard.tsx /path/to/your/project/src/components/
```

### Method 3: Advanced Component Generation

#### Step 1: Generate with Advanced Features

```
"Generate a data table component with:
- Sorting (click headers to sort)
- Filtering (individual column filters)
- Search (global search across all columns)
- Pagination (configurable page size)
- Custom column rendering
- Loading states
- Error handling
- Responsive design"
```

#### Step 2: Customize Generated Component

```
"Add these features to the data table:
- Export to CSV functionality
- Bulk selection with checkboxes
- Row actions dropdown menu
- Column visibility toggle
- Save filter preferences"
```

---

## 🚀 Advanced Workflows

### Workflow 1: Complete E-commerce Dashboard

#### Step 1: Generate Core Components

```
"Create an e-commerce dashboard with:
1. Product management table with CRUD operations
2. Order tracking timeline
3. Sales analytics charts
4. Customer profile management
5. Inventory management system"
```

#### Step 2: Integrate Components

```typescript
// Combine generated components
import { DataTable } from '@/components/custom/datatable'
import { Timeline } from '@/components/custom/timeline'
import { Dashboard } from '@/components/layout/dashboard'

function EcommerceDashboard() {
  return (
    <Dashboard>
      <DataTable data={products} columns={productColumns} />
      <Timeline events={orderEvents} />
      {/* Other components */}
    </Dashboard>
  )
}
```

### Workflow 2: Project Management System

#### Step 1: Generate Project Components

```
"Create a project management system with:
1. Kanban board for task management
2. Project timeline with milestones
3. Team member profiles
4. File upload and management
5. Notification center for updates"
```

#### Step 2: Build Complete System

```typescript
import { KanbanBoard } from '@/components/custom/kanbanboard'
import { Timeline } from '@/components/custom/timeline'
import { UserProfile } from '@/components/custom/userprofile'
import { FileManager } from '@/components/custom/filemanager'
import { NotificationCenter } from '@/components/custom/notificationcenter'
```

### Workflow 3: Content Management System

#### Step 1: Generate CMS Components

```
"Create a content management system with:
1. Rich text editor for content creation
2. Media library with file management
3. Content scheduling calendar
4. User role management
5. Analytics dashboard"
```

---

## 🎯 Component Showcase

### **DataTable Component (Latest)**

```typescript
import { DataTable } from '@/components/custom/datatable'

const columns = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true, filterable: true },
  { key: 'status', label: 'Status', sortable: true, filterable: true, 
    render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {value}
      </span>
    )
  },
  { key: 'actions', label: 'Actions', 
    render: (value, row) => (
      <div className="flex gap-2">
        <button className="text-blue-600 hover:underline text-sm">Edit</button>
        <button className="text-red-600 hover:underline text-sm">Delete</button>
      </div>
    )
  }
]

<DataTable 
  data={userData}
  columns={columns}
  pageSize={10}
  showSearch={true}
  showFilters={true}
  showPagination={true}
/>
```

**Features:**
- ✅ **Sorting** - Click headers to sort ascending/descending
- ✅ **Filtering** - Global search + column filters
- ✅ **Pagination** - Navigate large datasets
- ✅ **Custom Rendering** - Custom cell content
- ✅ **Loading States** - Loading spinners
- ✅ **Error Handling** - Error states with retry
- ✅ **Responsive** - Mobile-friendly design

### **KanbanBoard Component**

```typescript
import { KanbanBoard } from '@/components/custom/kanbanboard'

const columns = [
  { id: 'todo', title: 'To Do', items: todoItems },
  { id: 'in-progress', title: 'In Progress', items: inProgressItems },
  { id: 'done', title: 'Done', items: doneItems }
]

<KanbanBoard 
  columns={columns}
  onDragEnd={handleDragEnd}
  onItemClick={handleItemClick}
/>
```

### **Timeline Component**

```typescript
import { Timeline } from '@/components/custom/timeline'

const events = [
  { id: 1, title: 'Project Started', date: '2024-01-01', description: 'Project initialization' },
  { id: 2, title: 'Design Phase', date: '2024-01-15', description: 'UI/UX design completed' },
  { id: 3, title: 'Development', date: '2024-02-01', description: 'Core development phase' }
]

<Timeline events={events} />
```

---

## 🔧 Available Scripts

```bash
npm run mcp:start          # Start MCP server
npm run mcp:dev            # Start in development mode
npm run generate:component # Generate new component
npm run validate:all       # Validate all components
npm run build              # Build TypeScript
```

---

## 🛠️ Troubleshooting

### Common Issues

#### Issue 1: MCP Server Not Starting
```bash
# Check if dependencies are installed
npm install

# Check if TypeScript is compiled
npm run build

# Start server manually
npx tsx mcp/server.ts
```

#### Issue 2: Components Not Generating
```bash
# Check registry
cat mcp/registry.json

# Validate components
npm run validate:all

# Check generator logs
npm run generate:component -- --name TestComponent --type basic
```

#### Issue 3: Cursor AI Not Responding
```bash
# Restart Cursor completely
# Check cursor.json configuration
# Verify MCP server is running
npm run mcp:start
```

---

## 📋 Best Practices

### Component Development
1. **Use TypeScript** - Full type safety for all components
2. **Follow Style Guide** - Consistent naming and structure
3. **Test Responsively** - Mobile-first design approach
4. **Accessibility First** - ARIA labels and keyboard navigation
5. **Performance Optimized** - Use React.memo and useMemo

### AI Integration
1. **Be Specific** - Detailed component descriptions
2. **Iterate** - Ask for modifications and improvements
3. **Validate** - Always run validation after generation
4. **Document** - Update registry with proper metadata
5. **Test** - Create demos for all components

### Project Structure
1. **Organize by Category** - ui, custom, layout, data, form
2. **Consistent Naming** - PascalCase components, kebab-case files
3. **Proper Imports** - Use @/ aliases for clean imports
4. **Version Control** - Track all component changes
5. **Documentation** - Maintain up-to-date README and demos

---

## 📊 Flowcharts

### Component Generation Flow
```
User Request → AI Agent → MCP Server → Template Selection → Code Generation → File Creation → Registry Update → Validation → Ready to Use
```

### MCP Server Flow
```
Cursor AI → cursor.json → MCP Server → Tool Handler → Generator/Validator → Component Files → Registry → AI Response
```

### Development Workflow
```
Plan Component → Generate with AI → Validate → Test → Document → Deploy
```

---

## 🎉 Success Metrics

### Current Achievements
- ✅ **44 Components** in production
- ✅ **2 MCP Servers** running
- ✅ **13 Custom Components** with advanced features
- ✅ **Interactive Demos** for all components
- ✅ **TypeScript Integration** with full type safety
- ✅ **Responsive Design** with mobile-first approach
- ✅ **Quality Assurance** with automated validation

### Future Goals
- 🎯 **100+ Components** in registry
- 🎯 **Advanced Templates** for specific domains
- 🎯 **Plugin System** for custom generators
- 🎯 **Component Marketplace** for sharing
- 🎯 **Performance Analytics** for components
- 🎯 **Automated Testing** for all components

---

**Built with ❤️ using MCP, React, TypeScript, and Tailwind CSS**
