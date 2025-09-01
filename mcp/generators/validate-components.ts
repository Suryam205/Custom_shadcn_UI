#!/usr/bin/env node

import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface ValidationResult {
  component: string;
  isValid: boolean;
  errors: string[];
  warnings: string[];
  checks: {
    naming: boolean;
    structure: boolean;
    imports: boolean;
    variants: boolean;
    types: boolean;
    accessibility: boolean;
    darkMode: boolean;
    exports: boolean;
  };
}

interface ValidationRule {
  name: string;
  check: (code: string, componentName: string) => boolean;
  errorMessage: string;
  warningMessage?: string;
}

// Validation rules
const validationRules: ValidationRule[] = [
  {
    name: "naming",
    check: (code: string, componentName: string) => {
      // Check if component name is PascalCase
      const pascalCaseRegex = /^[A-Z][a-zA-Z0-9]*$/;
      if (!pascalCaseRegex.test(componentName)) {
        return false;
      }

      // Check if component is defined with the correct name
      const componentRegex = new RegExp(`const\\s+${componentName}\\s*=\\s*React\\.forwardRef`);
      return componentRegex.test(code);
    },
    errorMessage: "Component must be PascalCase and properly defined with forwardRef",
  },
  {
    name: "structure",
    check: (code: string) => {
      // Check for required imports
      const requiredImports = [
        "import * as React from \"react\"",
        "import { cva, type VariantProps } from \"class-variance-authority\"",
        "import { cn } from \"@/lib/utils\"",
      ];

      return requiredImports.every(importStatement => 
        code.includes(importStatement)
      );
    },
    errorMessage: "Missing required imports (React, cva, cn)",
  },
  {
    name: "imports",
    check: (code: string) => {
      // Check for proper import structure
      const importLines = code.split('\n').filter(line => line.trim().startsWith('import'));
      
      // Should have at least 3 imports (React, cva, cn)
      if (importLines.length < 3) {
        return false;
      }

      // Check for proper import order
      const hasReactImport = importLines.some(line => line.includes('import * as React'));
      const hasCvaImport = importLines.some(line => line.includes('class-variance-authority'));
      const hasCnImport = importLines.some(line => line.includes('@/lib/utils'));

      return hasReactImport && hasCvaImport && hasCnImport;
    },
    errorMessage: "Invalid import structure",
  },
  {
    name: "variants",
    check: (code: string, componentName: string) => {
      // Check for variants definition
      const variantsRegex = new RegExp(`const\\s+${componentName}Variants\\s*=\\s*cva\\(`);
      if (!variantsRegex.test(code)) {
        return false;
      }

      // Check for proper variant structure
      const hasVariants = code.includes('variants: {');
      const hasDefaultVariants = code.includes('defaultVariants: {');

      return hasVariants && hasDefaultVariants;
    },
    errorMessage: "Missing or invalid variants definition",
  },
  {
    name: "types",
    check: (code: string, componentName: string) => {
      // Check for interface definition
      const interfaceRegex = new RegExp(`export\\s+interface\\s+${componentName}Props`);
      if (!interfaceRegex.test(code)) {
        return false;
      }

      // Check for proper interface structure
      const extendsHtmlAttributes = code.includes('extends React.HTMLAttributes');
      const extendsVariantProps = code.includes('VariantProps<typeof');

      return extendsHtmlAttributes && extendsVariantProps;
    },
    errorMessage: "Missing or invalid TypeScript interface",
  },
  {
    name: "accessibility",
    check: (code: string) => {
      // Check for basic accessibility patterns
      const hasFocusVisible = code.includes('focus-visible:outline-none');
      const hasRing = code.includes('focus-visible:ring-2');
      const hasDisabled = code.includes('disabled:pointer-events-none');

      return hasFocusVisible && hasRing && hasDisabled;
    },
    errorMessage: "Missing accessibility features (focus-visible, disabled states)",
  },
  {
    name: "darkMode",
    check: (code: string) => {
      // Check for dark mode support
      const hasDarkMode = code.includes('dark:') || code.includes('bg-background') || code.includes('text-foreground');
      
      // If using semantic color names, consider it dark mode compatible
      const hasSemanticColors = code.includes('bg-primary') || code.includes('text-primary-foreground');
      
      return hasDarkMode || hasSemanticColors;
    },
    errorMessage: "Missing dark mode support",
    warningMessage: "Consider adding explicit dark mode variants",
  },
  {
    name: "exports",
    check: (code: string, componentName: string) => {
      // Check for proper exports
      const exportsComponent = code.includes(`export { ${componentName}`) || code.includes(`export default ${componentName}`);
      const exportsVariants = code.includes(`${componentName}Variants`);

      return exportsComponent && exportsVariants;
    },
    errorMessage: "Missing proper exports (component and variants)",
  },
];

// Validate a single component
export async function validateComponent(componentName: string): Promise<ValidationResult> {
  const registryPath = join(__dirname, "..", "registry.json");
  const registry = JSON.parse(readFileSync(registryPath, "utf-8"));

  if (!registry.components[componentName]) {
    throw new Error(`Component '${componentName}' not found in registry`);
  }

  const componentInfo = registry.components[componentName];
  const componentPath = join(__dirname, "..", "..", componentInfo.filePath);

  if (!existsSync(componentPath)) {
    throw new Error(`Component file not found: ${componentPath}`);
  }

  const componentCode = readFileSync(componentPath, "utf-8");
  const errors: string[] = [];
  const warnings: string[] = [];
  const checks: ValidationResult["checks"] = {
    naming: false,
    structure: false,
    imports: false,
    variants: false,
    types: false,
    accessibility: false,
    darkMode: false,
    exports: false,
  };

  // Run validation rules
  for (const rule of validationRules) {
    const isValid = rule.check(componentCode, componentName);
    checks[rule.name as keyof typeof checks] = isValid;

    if (!isValid) {
      errors.push(rule.errorMessage);
    } else if (rule.warningMessage) {
      warnings.push(rule.warningMessage);
    }
  }

  return {
    component: componentName,
    isValid: errors.length === 0,
    errors,
    warnings,
    checks,
  };
}

// Validate all components
export async function validateAllComponents(): Promise<ValidationResult[]> {
  const registryPath = join(__dirname, "..", "registry.json");
  const registry = JSON.parse(readFileSync(registryPath, "utf-8"));

  const results: ValidationResult[] = [];

  for (const componentName of Object.keys(registry.components)) {
    try {
      const result = await validateComponent(componentName);
      results.push(result);
    } catch (error) {
      results.push({
        component: componentName,
        isValid: false,
        errors: [error instanceof Error ? error.message : "Unknown error"],
        warnings: [],
        checks: {
          naming: false,
          structure: false,
          imports: false,
          variants: false,
          types: false,
          accessibility: false,
          darkMode: false,
          exports: false,
        },
      });
    }
  }

  return results;
}

// Generate validation report
export function generateValidationReport(results: ValidationResult[]): string {
  const totalComponents = results.length;
  const validComponents = results.filter(r => r.isValid).length;
  const invalidComponents = totalComponents - validComponents;

  let report = `# Component Validation Report\n\n`;
  report += `## Summary\n`;
  report += `- Total Components: ${totalComponents}\n`;
  report += `- Valid Components: ${validComponents}\n`;
  report += `- Invalid Components: ${invalidComponents}\n`;
  report += `- Success Rate: ${((validComponents / totalComponents) * 100).toFixed(1)}%\n\n`;

  if (invalidComponents > 0) {
    report += `## Issues Found\n\n`;
    
    for (const result of results.filter(r => !r.isValid)) {
      report += `### ${result.component}\n`;
      
      if (result.errors.length > 0) {
        report += `**Errors:**\n`;
        for (const error of result.errors) {
          report += `- ❌ ${error}\n`;
        }
      }
      
      if (result.warnings.length > 0) {
        report += `**Warnings:**\n`;
        for (const warning of result.warnings) {
          report += `- ⚠️ ${warning}\n`;
        }
      }
      
      report += `\n`;
    }
  }

  report += `## Detailed Results\n\n`;
  report += `| Component | Naming | Structure | Imports | Variants | Types | Accessibility | Dark Mode | Exports | Status |\n`;
  report += `|-----------|--------|-----------|---------|----------|-------|---------------|-----------|---------|--------|\n`;

  for (const result of results) {
    const status = result.isValid ? "✅ Valid" : "❌ Invalid";
    const checks = [
      result.checks.naming ? "✅" : "❌",
      result.checks.structure ? "✅" : "❌",
      result.checks.imports ? "✅" : "❌",
      result.checks.variants ? "✅" : "❌",
      result.checks.types ? "✅" : "❌",
      result.checks.accessibility ? "✅" : "❌",
      result.checks.darkMode ? "✅" : "❌",
      result.checks.exports ? "✅" : "❌",
    ].join(" | ");

    report += `| ${result.component} | ${checks} | ${status} |\n`;
  }

  return report;
}

// CLI support
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const componentName = args.find(arg => arg.startsWith("--component="))?.split("=")[1];

  if (componentName) {
    // Validate single component
    validateComponent(componentName).then(result => {
      console.log(JSON.stringify(result, null, 2));
    }).catch(error => {
      console.error("Error validating component:", error.message);
      process.exit(1);
    });
  } else {
    // Validate all components
    validateAllComponents().then(results => {
      const report = generateValidationReport(results);
      console.log(report);
      
      // Also output JSON for programmatic use
      console.error("\n--- JSON Output ---");
      console.log(JSON.stringify(results, null, 2));
    }).catch(error => {
      console.error("Error validating components:", error.message);
      process.exit(1);
    });
  }
}
