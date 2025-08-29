# Biome noUnresolvedImports Issue with lucide-react

This reproduction case demonstrates an issue with Biome's `noUnresolvedImports` rule when used with the `lucide-react` package.

## Issue Description

Biome's `noUnresolvedImports` rule incorrectly reports that `lucide-react` imports cannot be resolved, showing the error:

```
× The import specifier lucide-react cannot be resolved: found directory without index
```

## Steps to Reproduce

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run Biome linting:
   ```bash
   npx @biomejs/biome check .
   ```

## Expected Behavior

The imports from `lucide-react` should be resolved successfully since:
- The package is properly installed in `node_modules`
- The package has proper `main`, `module`, and `typings` entries in `package.json`
- The imports work correctly with other tools (TypeScript, bundlers, etc.)

## Actual Behavior

Biome reports `noUnresolvedImports` errors for all `lucide-react` imports in both `.js` and `.tsx` files.

## Environment

- Biome version: 2.2.2
- lucide-react version: 0.542.0
- Node.js: Latest LTS

## Files

- `biome.json` - Biome configuration with `noUnresolvedImports` rule enabled
- `test-imports.tsx` - TypeScript React file with various lucide-react import patterns
- `test-imports.js` - JavaScript file with lucide-react imports
- `package.json` - Project dependencies

## Analysis

The issue appears to be related to how Biome resolves packages that don't have an `index.js` file in the root directory. The `lucide-react` package uses:
- `main`: `dist/cjs/lucide-react.js`  
- `module`: `dist/esm/lucide-react.js`
- `typings`: `dist/lucide-react.d.ts`

Biome seems to expect an `index.js` file in the package root, which `lucide-react` doesn't provide.