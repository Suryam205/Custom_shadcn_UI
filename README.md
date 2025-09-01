# Shadcn++ MCP System

A Model Context Protocol (MCP) server that extends Shadcn/ui with custom components and provides AI agents with the ability to generate new components following Shadcn standards.

## 🚀 What is this?

This is a comprehensive component generation system that provides:
- **44 Total Components** - Including 13 custom components and 31 UI components
- **Dual MCP Servers** - Official Shadcn UI + Custom Shadcn++ server
- **Advanced Component Generation** - AI-powered component creation with sorting, filtering, and pagination
- **Component Registry** - Centralized component management and metadata
- **Style Guide Enforcement** - Ensure all components follow Shadcn patterns
- **Auto-generation Tools** - Create new components programmatically

## 📊 Current Status

- **✅ 44 Components** in registry
- **✅ 2 MCP Servers** running
- **✅ Advanced DataTable** with sorting/filtering/pagination
- **✅ Interactive Demos** for all components
- **✅ TypeScript Support** throughout
- **✅ Responsive Design** with Tailwind CSS

## 📁 Project Structure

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
│           ├── dashboard.ts        # Dashboard template
│           └── kanban-board.ts     # Kanban template
├── components/            # All UI components
│   ├── ui/               # Core Shadcn components (1 component)
│   ├── custom/           # Extended components (13 components)
│   ├── layout/           # Layout components (1 component)
│   ├── data/             # Data components (1 component)
│   └── form/             # Form components (1 component)
├── lib/                  # Utilities
├── demos/                # Interactive component demos
│   ├── custom-components-demo.html
│   ├── datatable-demo.html
│   └── kanban-demo.html
└── docs/                 # Documentation
```

## 🛠️ Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start the MCP server:**
```bash
npm run mcp:start
```

3. **Generate a new component:**
```bash
npm run generate:component -- --name DataTable --type data
```

4. **View component demos:**
```bash
# Open in browser
open custom-components-demo.html
open datatable-demo.html
```

## 🤖 AI Agent Integration

### For Cursor (Current Setup):
Your `cursor.json` is already configured with **two MCP servers**:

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

### For Claude/ChatGPT:
Add this to your `.clauderc`:
```json
{
  "mcpServers": {
    "shadcn-plus": {
      "command": "npm",
      "args": ["run", "mcp:start"],
      "cwd": "/path/to/your/MCP"
    }
  }
}
```

## 📋 Available MCP Tools

- `list_components` - Get all 44 available components
- `get_component` - Retrieve component code and metadata
- `generate_component` - Create new component with advanced features
- `validate_component` - Check component standards and quality
- `update_registry` - Add component to registry with metadata

## 🎨 Component Categories

### **Custom Components (13)**
- **DataTable** - Advanced table with sorting, filtering, pagination
- **KanbanBoard** - Drag-and-drop project management board
- **Calendar** - Interactive calendar component
- **Timeline** - Collapsible timeline with events
- **FileManager** - File browser with upload/download
- **RichTextEditor** - WYSIWYG text editor
- **NotificationCenter** - Real-time notification system
- **UserProfile** - User profile management
- **FileUpload** - Drag-and-drop file upload
- **CustomForm** - Advanced form components
- **CustomButton** - Enhanced button variants
- **CustomData** - Data visualization components
- **CustomLayout** - Layout management components

### **UI Components (1)**
- **Button** - Core button with variants and sizes

### **Layout Components (1)**
- **Dashboard** - Complete dashboard layout

### **Data Components (1)**
- **DataTable** - Enhanced data table (in data category)

### **Form Components (1)**
- **UserForm** - User registration/editing forms

## 🚀 Featured Components

### **DataTable Component**
```typescript
import { DataTable } from '@/components/custom/datatable'

const columns = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true, filterable: true },
  { key: 'status', label: 'Status', sortable: true, filterable: true },
  { key: 'actions', label: 'Actions', render: (value, row) => (
    <button className="text-blue-600 hover:underline">Edit</button>
  )}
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

## 📚 Usage Examples

### Generate a Component via AI:
```typescript
// Just ask AI: "Generate a data table component with sorting and filtering"
// AI will use MCP servers to create the component automatically
```

### Generate via Command Line:
```bash
npm run generate:component -- --name UserCard --type complex
npm run generate:component -- --name DataChart --type data
npm run generate:component -- --name LoginForm --type form
```

### Get Existing Component:
```typescript
// AI agent can query:
get_component("datatable")
get_component("kanbanboard")
get_component("calendar")
```

## 🎨 Component Standards

All components follow these standards:
- **Radix UI primitives** - Accessibility-first components
- **Tailwind CSS styling** - Utility-first CSS framework
- **TypeScript definitions** - Full type safety
- **Consistent prop patterns** - Standardized interfaces
- **Dark/light mode support** - Theme-aware components
- **Accessibility features** - ARIA labels, keyboard navigation
- **Responsive design** - Mobile-first approach
- **Performance optimized** - React.memo, useMemo, useCallback

## 🔧 Development

### Adding New Component Types:
1. Update `mcp/style-guide.md` with new patterns
2. Add templates to `mcp/generators/templates/`
3. Update `mcp/registry.json` schema
4. Test with `npm run validate:all`

### Customizing Themes:
1. Modify `mcp/theme.md`
2. Update `lib/utils.ts` with new tokens
3. Regenerate existing components if needed

### Available Scripts:
```bash
npm run mcp:start          # Start MCP server
npm run mcp:dev            # Start in development mode
npm run generate:component # Generate new component
npm run validate:all       # Validate all components
npm run build              # Build TypeScript
```

## 🌟 Recent Updates

### **DataTable Component (Latest)**
- Advanced sorting with visual indicators
- Real-time filtering and search
- Pagination with configurable page sizes
- Custom column rendering
- Loading and error states
- Responsive design
- TypeScript interfaces

### **Component Registry**
- 44 components tracked
- Detailed metadata for each component
- Dependency tracking
- Version control
- Last updated timestamps

### **MCP Server Enhancements**
- Dual server support (Shadcn + Shadcn++)
- Enhanced component generation
- Quality validation tools
- Template system
- Registry management

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your component using the MCP system
4. Update the registry
5. Submit a pull request

---

**Built with ❤️ using MCP, React, TypeScript, and Tailwind CSS**
