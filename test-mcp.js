#!/usr/bin/env node

import { spawn } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';

// Test MCP server functionality
async function testMCPServer() {
  console.log('🧪 Testing MCP Server for Custom Component Generation...\n');

  // Test 1: Generate a custom component using the generator
  console.log('1️⃣ Testing Component Generator...');
  try {
    const result = await generateComponent('TestComponent', 'basic', 'custom');
    console.log('✅ Component generation successful:', result.message);
  } catch (error) {
    console.log('❌ Component generation failed:', error.message);
  }

  // Test 2: Check if component was created
  console.log('\n2️⃣ Verifying Component Creation...');
  try {
    const fs = await import('fs');
    const path = await import('path');
    const componentPath = path.join('components', 'custom', 'testcomponent.tsx');
    
    if (fs.existsSync(componentPath)) {
      console.log('✅ Component file created successfully');
      const content = fs.readFileSync(componentPath, 'utf-8');
      console.log('📄 Component content length:', content.length, 'characters');
    } else {
      console.log('❌ Component file not found');
    }
  } catch (error) {
    console.log('❌ File verification failed:', error.message);
  }

  // Test 3: Check registry update
  console.log('\n3️⃣ Verifying Registry Update...');
  try {
    const registry = JSON.parse(readFileSync('mcp/registry.json', 'utf-8'));
    const testComponent = registry.components.testcomponent;
    
    if (testComponent) {
      console.log('✅ Component added to registry');
      console.log('📊 Total components:', registry.metadata.totalComponents);
    } else {
      console.log('❌ Component not found in registry');
    }
  } catch (error) {
    console.log('❌ Registry verification failed:', error.message);
  }

  // Test 4: Test different component types
  console.log('\n4️⃣ Testing Different Component Types...');
  const testCases = [
    { name: 'CustomButton', type: 'basic', category: 'custom' },
    { name: 'CustomForm', type: 'form', category: 'custom' },
    { name: 'CustomLayout', type: 'layout', category: 'custom' },
    { name: 'CustomData', type: 'data', category: 'custom' }
  ];

  for (const testCase of testCases) {
    try {
      const result = await generateComponent(testCase.name, testCase.type, testCase.category);
      console.log(`✅ ${testCase.name} (${testCase.type}) generated successfully`);
    } catch (error) {
      console.log(`❌ ${testCase.name} generation failed:`, error.message);
    }
  }

  console.log('\n🎉 MCP Server Testing Complete!');
}

// Helper function to generate component
function generateComponent(name, type, category) {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', 'generate:component', '--', '--name', name, '--type', type, '--category', category], {
      stdio: ['pipe', 'pipe', 'pipe'],
      shell: true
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
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          reject(new Error('Failed to parse output'));
        }
      } else {
        reject(new Error(error || 'Process failed'));
      }
    });
  });
}

// Run the test
testMCPServer().catch(console.error);
