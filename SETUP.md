# Shadcn++ MCP Setup Guide

This guide will help you set up and use the Shadcn++ MCP system for AI agent component generation.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Build the MCP Server

```bash
npm run build
```

### 3. Start the MCP Server

```bash
npm run mcp:start
```

## 🤖 AI Agent Integration

### For Claude Desktop

1. Create or edit your `.clauderc` file in your home directory:

```json
{
  "mcpServers": {
    "shadcn-plus": {
      "command": "node",
      "args": ["/path/to/your/project/mcp/server.js"]
    }
  }
}
```

2. Restart Claude Desktop

3. Test the integration:
   - Ask Claude: "List all available components in the shadcn-plus registry"
   - Ask Claude: "Generate a new KanbanBoard component"

### For Cursor

1. Create or edit your `cursor.json` file:

```json
{
  "mcpServers": {
    "shadcn-plus": {
      "command": "node",
      "args": ["/path/to/your/project/mcp/server.js"]
    }
  }
}
```

2. Restart Cursor

3. Test the integration in the chat

### For Custom AI Applications

```typescript
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const client = new Client({
  name: "shadcn-plus-client",
  version: "1.0.0",
});

const transport = new StdioClientTransport({
  command: "node",
  args: ["/path/to/your/project/mcp/server.js"],
});

await client.connect(transport);

// List components
const tools = await client.listTools();
console.log("Available tools:", tools);

// Generate a component
const result = await client.callTool({
  name: "generate_component",
  arguments: {
    name: "KanbanBoard",
    type: "complex",
    category: "custom"
  }
});

console.log("Generated component:", result);
```

## 🛠️ Available Commands

### Generate Components

```bash
# Generate a basic component
npm run generate:component -- --name MyComponent --type basic

# Generate a complex component
npm run generate:component -- --name KanbanBoard --type complex --category custom

# Generate a form component
npm run generate:component -- --name UserForm --type form --category form
```

### Validate Components

```bash
# Validate all components
npm run validate:all

# Validate specific component
npm run validate:component -- --component button
```

### Update Registry

```bash
# Update component registry
npm run update:registry
```

## 📋 MCP Tools Reference

### `list_components`
Lists all available components in the registry.

**Parameters:**
- `category` (optional): Filter by component category

**Example:**
```typescript
await client.callTool({
  name: "list_components",
  arguments: { category: "custom" }
});
```

### `get_component`
Retrieves the source code and metadata for a specific component.

**Parameters:**
- `name` (required): Name of the component

**Example:**
```typescript
await client.callTool({
  name: "get_component",
  arguments: { name: "button" }
});
```

### `generate_component`
Generates a new component following Shadcn++ standards.

**Parameters:**
- `name` (required): Component name (PascalCase)
- `type` (optional): Component type (`basic`, `complex`, `form`, `layout`, `data`)
- `props` (optional): Component props definition
- `description` (optional): Component description
- `category` (optional): Component category

**Example:**
```typescript
await client.callTool({
  name: "generate_component",
  arguments: {
    name: "KanbanBoard",
    type: "complex",
    props: {
      columns: "Column[]",
      items: "Item[]",
      onDragEnd: "(result: DropResult) => void"
    },
    description: "A drag-and-drop kanban board component",
    category: "custom"
  }
});
```

### `validate_component`
Validates if a component follows Shadcn++ standards.

**Parameters:**
- `name` (required): Name of the component to validate

**Example:**
```typescript
await client.callTool({
  name: "validate_component",
  arguments: { name: "button" }
});
```

### `update_registry`
Updates the component registry with new component metadata.

**Parameters:**
- `name` (required): Component name
- `metadata` (required): Component metadata

**Example:**
```typescript
await client.callTool({
  name: "update_registry",
  arguments: {
    name: "MyComponent",
    metadata: {
      category: "custom",
      type: "basic",
      description: "A custom component",
      dependencies: ["react", "class-variance-authority"]
    }
  }
});
```

## 🎨 Component Types

### Basic Components
Simple UI elements with minimal props and high reusability.

**Template Features:**
- Standard variant system (default, secondary, destructive, outline, ghost, link)
- Size variants (default, sm, lg, icon)
- Accessibility features
- Dark mode support

### Complex Components
Components with multiple sub-components and complex state management.

**Template Features:**
- Expandable/collapsible sections
- State management with React hooks
- Icon integration
- Rich interactions

### Form Components
Components designed for form interactions and data entry.

**Template Features:**
- Form submission handling
- Loading states
- Cancel/submit actions
- Form validation support

### Layout Components
Structural components for page and content layout.

**Template Features:**
- Flexbox layout system
- Direction variants (row, column, row-reverse, column-reverse)
- Alignment options (start, center, end, stretch, baseline)
- Justification options (start, center, end, between, around, evenly)
- Gap spacing (none, sm, md, lg, xl)

### Data Components
Components for displaying and managing data.

**Template Features:**
- Loading states
- Error handling
- Empty states
- Data rendering
- Refresh functionality

## 🔧 Customization

### Adding New Component Types

1. **Update Templates**
   Edit `mcp/generators/generate-component.ts` and add a new template:

```typescript
const templates = {
  // ... existing templates
  custom: {
    imports: `import * as React from "react"`,
    variants: `const {{componentName}}Variants = cva(...)`,
    interface: `export interface {{componentName}}Props {...}`,
    component: `const {{componentName}} = React.forwardRef(...)`,
    exports: `export { {{componentName}}, {{componentName}}Variants }`
  }
};
```

2. **Update Registry Schema**
   Add the new type to `mcp/registry.json`:

```json
{
  "templates": {
    "custom": {
      "name": "Custom Component",
      "description": "Custom component template",
      "complexity": "medium"
    }
  }
}
```

3. **Update MCP Server**
   Add the new type to the enum in `mcp/server.ts`:

```typescript
type: {
  type: "string",
  description: "Type of component (basic, complex, form, layout, data, custom)",
  enum: ["basic", "complex", "form", "layout", "data", "custom"],
},
```

### Customizing Themes

1. **Update Theme Tokens**
   Edit `mcp/theme.md` to add new design tokens.

2. **Update Style Guide**
   Edit `mcp/style-guide.md` to add new patterns and standards.

3. **Regenerate Components**
   Run validation to ensure all components follow new standards:

```bash
npm run validate:all
```

## 🐛 Troubleshooting

### MCP Server Not Starting

1. **Check Dependencies**
   ```bash
   npm install
   ```

2. **Check TypeScript Compilation**
   ```bash
   npm run build
   ```

3. **Check File Permissions**
   ```bash
   chmod +x mcp/server.js
   ```

### Components Not Generating

1. **Check Registry**
   ```bash
   cat mcp/registry.json
   ```

2. **Check Component Directory**
   ```bash
   ls -la components/
   ```

3. **Check Logs**
   ```bash
   npm run mcp:dev
   ```

### AI Agent Not Connecting

1. **Check MCP Configuration**
   Ensure the path in `.clauderc` or `cursor.json` is correct.

2. **Check Server Status**
   ```bash
   npm run mcp:start
   ```

3. **Test Manual Connection**
   ```bash
   echo '{"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "test", "version": "1.0.0"}}}' | node mcp/server.js
   ```

## 📚 Examples

### Example 1: Generate a Kanban Board

```typescript
// AI Agent Request
await client.callTool({
  name: "generate_component",
  arguments: {
    name: "KanbanBoard",
    type: "complex",
    props: {
      columns: "Column[]",
      items: "Item[]",
      onDragEnd: "(result: DropResult) => void",
      onColumnAdd: "() => void",
      onItemAdd: "(columnId: string) => void"
    },
    description: "A drag-and-drop kanban board with column and item management",
    category: "custom"
  }
});
```

### Example 2: Generate a Data Table

```typescript
// AI Agent Request
await client.callTool({
  name: "generate_component",
  arguments: {
    name: "DataTable",
    type: "data",
    props: {
      data: "any[]",
      columns: "Column[]",
      loading: "boolean",
      error: "string | null",
      onSort: "(column: string, direction: 'asc' | 'desc') => void",
      onPageChange: "(page: number) => void"
    },
    description: "A data table with sorting, pagination, and loading states",
    category: "data"
  }
});
```

### Example 3: Validate Generated Component

```typescript
// AI Agent Request
await client.callTool({
  name: "validate_component",
  arguments: { name: "KanbanBoard" }
});
```

## 🎯 Best Practices

1. **Component Naming**
   - Use PascalCase for component names
   - Use descriptive, semantic names
   - Avoid abbreviations

2. **Props Design**
   - Use TypeScript interfaces
   - Provide sensible defaults
   - Include proper JSDoc comments

3. **Styling**
   - Use semantic color names
   - Support dark mode
   - Follow accessibility guidelines

4. **Testing**
   - Validate components after generation
   - Test in different contexts
   - Ensure responsive behavior

5. **Documentation**
   - Include usage examples
   - Document all props
   - Provide migration guides

## 🔄 Updates and Maintenance

### Updating the System

1. **Pull Latest Changes**
   ```bash
   git pull origin main
   ```

2. **Update Dependencies**
   ```bash
   npm update
   ```

3. **Rebuild**
   ```bash
   npm run build
   ```

4. **Validate All Components**
   ```bash
   npm run validate:all
   ```

### Adding New Features

1. **Update MCP Server**
   Add new tools to `mcp/server.ts`

2. **Update Generators**
   Add new templates to `mcp/generators/generate-component.ts`

3. **Update Documentation**
   Update this guide and other documentation

4. **Test Thoroughly**
   Test with AI agents and validate generated components

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the logs and error messages
3. Validate your configuration
4. Test with a simple component first
5. Check the GitHub issues for known problems

For additional help, refer to:
- [MCP Documentation](https://modelcontextprotocol.io/)
- [Shadcn/ui Documentation](https://ui.shadcn.com/)
- [React Documentation](https://react.dev/)
