#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize MCP server
const server = new Server(
  {
    name: "shadcn-plus-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Load registry and configuration
const registryPath = join(__dirname, "registry.json");
const styleGuidePath = join(__dirname, "style-guide.md");
const themePath = join(__dirname, "theme.md");

function loadRegistry() {
  if (!existsSync(registryPath)) {
    return { components: {}, metadata: { version: "1.0.0" } };
  }
  return JSON.parse(readFileSync(registryPath, "utf-8"));
}

function saveRegistry(registry: any) {
  writeFileSync(registryPath, JSON.stringify(registry, null, 2));
}

function loadStyleGuide() {
  if (!existsSync(styleGuidePath)) {
    return "# Shadcn++ Style Guide\n\nDefault style guide content.";
  }
  return readFileSync(styleGuidePath, "utf-8");
}

function loadTheme() {
  if (!existsSync(themePath)) {
    return "# Shadcn++ Theme\n\nDefault theme content.";
  }
  return readFileSync(themePath, "utf-8");
}

// MCP Tools
const tools: Tool[] = [
  {
    name: "list_components",
    description: "List all available components in the registry",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Filter by component category (ui, custom, etc.)",
        },
      },
    },
  },
  {
    name: "get_component",
    description: "Get the source code and metadata for a specific component",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Name of the component to retrieve",
          required: true,
        },
      },
    },
  },
  {
    name: "generate_component",
    description: "Generate a new component following Shadcn++ standards",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Name of the component to generate",
          required: true,
        },
        type: {
          type: "string",
          description: "Type of component (basic, complex, form, layout)",
          enum: ["basic", "complex", "form", "layout", "data"],
        },
        props: {
          type: "object",
          description: "Component props definition",
        },
        description: {
          type: "string",
          description: "Component description",
        },
        category: {
          type: "string",
          description: "Component category",
          default: "custom",
        },
      },
    },
  },
  {
    name: "validate_component",
    description: "Validate if a component follows Shadcn++ standards",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Name of the component to validate",
          required: true,
        },
      },
    },
  },
  {
    name: "update_registry",
    description: "Update the component registry with new component metadata",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Component name",
          required: true,
        },
        metadata: {
          type: "object",
          description: "Component metadata",
          required: true,
        },
      },
    },
  },
];

// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools,
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "list_components": {
      const registry = loadRegistry();
      const category = args?.category;
      
      let components = Object.entries(registry.components);
      if (category) {
        components = components.filter(([_, meta]: [string, any]) => 
          meta.category === category
        );
      }
      
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(components, null, 2),
          },
        ],
      };
    }

    case "get_component": {
      const { name: componentName } = args;
      const registry = loadRegistry();
      
      if (!registry.components[componentName]) {
        throw new Error(`Component '${componentName}' not found in registry`);
      }
      
      const componentPath = join(__dirname, "..", "components", "ui", `${componentName}.tsx`);
      const customPath = join(__dirname, "..", "components", "custom", `${componentName}.tsx`);
      
      let componentCode = "";
      if (existsSync(componentPath)) {
        componentCode = readFileSync(componentPath, "utf-8");
      } else if (existsSync(customPath)) {
        componentCode = readFileSync(customPath, "utf-8");
      } else {
        throw new Error(`Component file not found for '${componentName}'`);
      }
      
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              name: componentName,
              code: componentCode,
              metadata: registry.components[componentName],
            }, null, 2),
          },
        ],
      };
    }

    case "generate_component": {
      const { name, type = "basic", props = {}, description = "", category = "custom" } = args;
      
      // Import the generator
      const { generateComponent } = await import("./generators/generate-component.js");
      
      try {
        const result = await generateComponent({
          name,
          type,
          props,
          description,
          category,
        });
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        throw new Error(`Failed to generate component: ${error.message}`);
      }
    }

    case "validate_component": {
      const { name: componentName } = args;
      const registry = loadRegistry();
      
      if (!registry.components[componentName]) {
        throw new Error(`Component '${componentName}' not found in registry`);
      }
      
      // Import the validator
      const { validateComponent } = await import("./generators/validate-components.js");
      
      try {
        const validation = await validateComponent(componentName);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(validation, null, 2),
            },
          ],
        };
      } catch (error) {
        throw new Error(`Failed to validate component: ${error.message}`);
      }
    }

    case "update_registry": {
      const { name, metadata } = args;
      const registry = loadRegistry();
      
      registry.components[name] = {
        ...metadata,
        updatedAt: new Date().toISOString(),
      };
      
      saveRegistry(registry);
      
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ success: true, message: `Registry updated for component '${name}'` }),
          },
        ],
      };
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// Start the server
const transport = new StdioServerTransport();
await server.connect(transport);

console.error("Shadcn++ MCP server started");
