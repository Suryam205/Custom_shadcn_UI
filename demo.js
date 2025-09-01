#!/usr/bin/env node

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function runDemo() {
  console.log("🚀 Starting Shadcn++ MCP Demo...\n");

  // Create MCP client
  const client = new Client({
    name: "shadcn-plus-demo",
    version: "1.0.0",
  });

  // Connect to the MCP server
  const transport = new StdioClientTransport({
    command: "npx",
    args: ["tsx", join(__dirname, "mcp/server.ts")],
  });

  try {
    await client.connect(transport);
    console.log("✅ Connected to Shadcn++ MCP server\n");

    // Demo 1: List all components
    console.log("📋 Demo 1: Listing all components");
    const listResult = await client.callTool({
      name: "list_components",
      arguments: {},
    });
    console.log("Available components:", JSON.parse(listResult.content[0].text));
    console.log();

    // Demo 2: Get a specific component
    console.log("🔍 Demo 2: Getting button component");
    const getResult = await client.callTool({
      name: "get_component",
      arguments: { name: "button" },
    });
    const buttonData = JSON.parse(getResult.content[0].text);
    console.log(`Component: ${buttonData.name}`);
    console.log(`Category: ${buttonData.metadata.category}`);
    console.log(`Type: ${buttonData.metadata.type}`);
    console.log(`Description: ${buttonData.metadata.description}`);
    console.log();

    // Demo 3: Generate a new component
    console.log("⚡ Demo 3: Generating a new KanbanBoard component");
    const generateResult = await client.callTool({
      name: "generate_component",
      arguments: {
        name: "KanbanBoard",
        type: "complex",
        props: {
          columns: "Column[]",
          items: "Item[]",
          onDragEnd: "(result: DropResult) => void",
        },
        description: "A drag-and-drop kanban board component",
        category: "custom",
      },
    });
    const generatedData = JSON.parse(generateResult.content[0].text);
    console.log(`✅ Generated: ${generatedData.component.name}`);
    console.log(`📁 File: ${generatedData.component.filePath}`);
    console.log(`📝 Message: ${generatedData.message}`);
    console.log();

    // Demo 4: Validate the generated component
    console.log("🔍 Demo 4: Validating the generated component");
    const validateResult = await client.callTool({
      name: "validate_component",
      arguments: { name: "kanbanboard" },
    });
    const validationData = JSON.parse(validateResult.content[0].text);
    console.log(`Component: ${validationData.component}`);
    console.log(`Valid: ${validationData.isValid ? "✅ Yes" : "❌ No"}`);
    if (validationData.errors.length > 0) {
      console.log("Errors:", validationData.errors);
    }
    if (validationData.warnings.length > 0) {
      console.log("Warnings:", validationData.warnings);
    }
    console.log();

    // Demo 5: Update registry
    console.log("📝 Demo 5: Updating component registry");
    const updateResult = await client.callTool({
      name: "update_registry",
      arguments: {
        name: "DemoComponent",
        metadata: {
          category: "demo",
          type: "basic",
          description: "A demo component for testing",
          dependencies: ["react", "class-variance-authority"],
          props: {
            text: { type: "string", default: "Hello World" },
          },
        },
      },
    });
    const updateData = JSON.parse(updateResult.content[0].text);
    console.log(`✅ ${updateData.message}`);
    console.log();

    // Demo 6: List custom components
    console.log("📋 Demo 6: Listing custom components");
    const customResult = await client.callTool({
      name: "list_components",
      arguments: { category: "custom" },
    });
    console.log("Custom components:", JSON.parse(customResult.content[0].text));
    console.log();

    console.log("🎉 Demo completed successfully!");
    console.log("\n📚 Next steps:");
    console.log("1. Check the generated components in the components/ directory");
    console.log("2. Review the updated registry in mcp/registry.json");
    console.log("3. Try generating more components with different types");
    console.log("4. Integrate with your AI agent (Claude, Cursor, etc.)");

  } catch (error) {
    console.error("❌ Demo failed:", error.message);
    process.exit(1);
  } finally {
    await client.close();
  }
}

// Run the demo
runDemo().catch(console.error);
