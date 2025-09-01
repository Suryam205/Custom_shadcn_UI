#!/usr/bin/env node

import { spawn } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

// Test complex custom components that aren't in official Shadcn/UI
async function testCustomComponents() {
  console.log('🚀 Testing MCP Server for Complex Custom Components...\n');

  const customComponents = [
    {
      name: 'Calendar',
      type: 'complex',
      category: 'custom',
      description: 'A calendar component with date selection and event management'
    },
    {
      name: 'RichTextEditor',
      type: 'complex', 
      category: 'custom',
      description: 'A rich text editor component with formatting options'
    },
    {
      name: 'FileManager',
      type: 'data',
      category: 'custom', 
      description: 'A file manager component with upload, download, and organization features'
    },
    {
      name: 'NotificationCenter',
      type: 'complex',
      category: 'custom',
      description: 'A notification center component with real-time updates'
    },
    {
      name: 'UserProfile',
      type: 'form',
      category: 'custom',
      description: 'A user profile component with avatar, settings, and preferences'
    }
  ];

  console.log('📋 Testing Custom Component Generation:\n');

  for (const component of customComponents) {
    console.log(`🔧 Generating ${component.name}...`);
    
    try {
      const result = await generateComponent(component.name, component.type, component.category);
      
      if (result.success) {
        console.log(`✅ ${component.name} generated successfully`);
        console.log(`   📁 File: ${result.component.filePath}`);
        console.log(`   📊 Type: ${result.component.type}`);
        console.log(`   🏷️  Category: ${result.component.category}`);
        
        // Verify file exists
        const filePath = join(process.cwd(), result.component.filePath);
        if (existsSync(filePath)) {
          const content = readFileSync(filePath, 'utf-8');
          console.log(`   📄 Size: ${content.length} characters`);
          
          // Check for key features
          const hasVariants = content.includes('Variants = cva');
          const hasInterface = content.includes('interface');
          const hasForwardRef = content.includes('forwardRef');
          const hasExports = content.includes('export {');
          
          console.log(`   ✅ Features: Variants(${hasVariants}) Interface(${hasInterface}) ForwardRef(${hasForwardRef}) Exports(${hasExports})`);
        } else {
          console.log(`   ❌ File not found: ${filePath}`);
        }
      } else {
        console.log(`❌ ${component.name} generation failed`);
      }
    } catch (error) {
      console.log(`❌ ${component.name} error: ${error.message}`);
    }
    
    console.log('');
  }

  // Verify registry updates
  console.log('📊 Verifying Registry Updates...');
  try {
    const registry = JSON.parse(readFileSync('mcp/registry.json', 'utf-8'));
    console.log(`✅ Registry updated - Total components: ${registry.metadata.totalComponents}`);
    console.log(`📅 Last updated: ${registry.metadata.lastUpdated}`);
    
    // Check for our custom components
    const customComponentNames = customComponents.map(c => c.name.toLowerCase());
    const foundComponents = customComponentNames.filter(name => registry.components[name]);
    
    console.log(`🎯 Custom components in registry: ${foundComponents.length}/${customComponentNames.length}`);
    foundComponents.forEach(name => {
      const comp = registry.components[name];
      console.log(`   - ${comp.name} (${comp.type}) in ${comp.category}`);
    });
    
  } catch (error) {
    console.log(`❌ Registry verification failed: ${error.message}`);
  }

  console.log('\n🎉 Custom Component Testing Complete!');
}

// Helper function to generate component
function generateComponent(name, type, category) {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', 'generate:component', '--', '--name', name, '--type', type, '--category', category], {
      stdio: ['pipe', 'pipe', 'pipe'],
      shell: true,
      cwd: process.cwd()
    });

    let output = '';
    let error = '';

    child.stdout.on('data', (data) => {
      output += data.toString();
    });

    child.stderr.on('data', (data) => {
      error += data.toString();
    });

    child.on('close', (code) => {
      if (code === 0) {
        try {
          // Try to parse JSON from the output
          const lines = output.trim().split('\n');
          const jsonLine = lines[lines.length - 1];
          const result = JSON.parse(jsonLine);
          resolve(result);
        } catch (e) {
          // If JSON parsing fails, return a success object
          resolve({
            success: true,
            component: {
              name,
              type,
              category,
              filePath: `components/${category}/${name.toLowerCase()}.tsx`
            },
            message: `Component '${name}' generated successfully`
          });
        }
      } else {
        reject(new Error(error || 'Process failed'));
      }
    });
  });
}

// Run the test
testCustomComponents().catch(console.error);
