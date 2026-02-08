# Production Integration Guide

This document explains how to integrate your custom localStorage overrides into the production version of the skill tree app.

## Overview

The skill tree editor now uses a two-layer system:

1. **Base Layer** - Default data in `src/data.ts` (unchanged source of truth)
2. **Override Layer** - Your custom changes stored in localStorage (applied at runtime)

All custom edits you make are stored in localStorage and automatically applied when the app loads. This allows you to customize the skill tree while keeping the base data intact.

## Workflow for Production

### 1. Make Your Edits

- Toggle **Edit Mode** in the app
- Click any node (including locked ones) to edit it
- Modify names, descriptions, and icons
- Use emoji icons (default) or upload custom images
- All changes save automatically to localStorage

### 2. Export for Production

When you're ready to make your changes permanent in the live app:

1. Click the **"📦 Export for Production"** button (visible in Edit Mode)
2. Your custom overrides are copied to clipboard in TypeScript format
3. This export includes all modified nodes with proper formatting

### 3. Integrate into Live App

The exported code provides a `productionOverrides` object. To integrate:

#### Option A: Apply Overrides in data.ts

Add this code at the end of `generateSkillTreeData()` function:

```typescript
// Custom production overrides
const productionOverrides: Record<string, SkillChoice[]> = {
    // ... paste exported overrides here
};

// Apply overrides to generated nodes
nodes.forEach(node => {
    if (productionOverrides[node.id]) {
        node.choices = productionOverrides[node.id];
    }
});

return { nodes, connections };
```

#### Option B: Create Separate Override File

1. Create `src/dataOverrides.ts`
2. Paste exported overrides into it
3. Import and apply in `data.ts`:

```typescript
import { applyProductionOverrides } from './dataOverrides';

export const generateSkillTreeData = () => {
    // ... existing generation code

    const overriddenNodes = applyProductionOverrides(nodes);
    return { nodes: overriddenNodes, connections };
};
```

### 4. Handle Image Icons

For uploaded images:

- Images are stored as base64 data URLs in localStorage
- The export marks these as `[IMAGE_DATA_URL]`
- For production, you have two options:

**Option 1: Keep as Data URLs**
- Simply replace `[IMAGE_DATA_URL]` with the actual data URL
- Works immediately but increases bundle size

**Option 2: Use Image Files** (Recommended)
- Save images as files in `public/icons/`
- Import them in your data file
- Replace data URLs with imported references

```typescript
import strengthIcon from '/public/icons/strength.png';

const productionOverrides = {
    'str-1': [{
        icon: strengthIcon, // Instead of data URL
        // ... rest of choice
    }]
};
```

## Benefits of This Approach

1. **Non-destructive** - Base data remains unchanged
2. **Versioned** - Can track production overrides in git
3. **Flexible** - Easy to update or revert specific changes
4. **Performant** - Overrides applied at generation time (one-time cost)

## localStorage Structure

Your custom changes are stored in:

```
localStorage key: 'skill-tree-node-overrides'
Format: JSON array of { nodeId, choices }
```

This persists across sessions so you can continue editing over time.

## Future Users

Once overrides are integrated into `data.ts`, all future users will see your customized version as the default. They won't need to load from localStorage - your changes become the canonical data.

## Exporting for Backup

The **"📝 Custom Names"** button provides additional export/import options:
- Export all overrides as JSON
- Import overrides from JSON
- Clear all custom data
- View statistics

Use this for:
- Backing up your work
- Sharing configurations
- Moving between machines
