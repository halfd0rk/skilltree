# Skill Tree Node Editing Implementation Plan

## Goal Description
Allow users to edit skill tree nodes directly within the application. This includes renaming nodes (changing IDs), modifying descriptions and names of choices, and adding new choices to existing nodes. This will be an "Edit Mode" possibly inspired by dev tools or roguelike modifiers.

## User Review Required
> [!IMPORTANT]
> Changing a Node ID will update all connections linking to/from it to maintain graph integrity.

## Proposed Changes

### Data & Types
#### [MODIFY] [types.ts](file:///d:/Website/skilltree/src/types.ts)
- Update `SkillNodeData` to allow `choices` to be a variable-length array `SkillChoice[]` instead of a fixed tuple.

### Components

#### [NEW] [NodeEditor.tsx](file:///d:/Website/skilltree/src/components/NodeEditor.tsx)
- A new modal/panel component for editing node details.
- inputs:
    - Node ID (renaming support)
    - List of Choices:
        - Name
        - Description
        - Icon (emoji picker or text input)
        - Color
        - Action to Add/Remove choices.
- Outputs `onSave` event with the new node data.

#### [NEW] [NodeEditor.css](file:///d:/Website/skilltree/src/components/NodeEditor.css)
- Styles for the editor panel.

#### [MODIFY] [SkillTree.tsx](file:///d:/Website/skilltree/src/components/SkillTree.tsx)
- Add `isEditMode` state.
- Add specific `handleNodeUpdate` function that:
    - Updates the node's data.
    - Updates `connections` if the Node ID changed.
- Modify `handleNodeClick` to open `NodeEditor` if `isEditMode` is true.
- Add a toggle button for Edit Mode (perhaps in `StatsPanel` or a new floating control).

### Data Generation
#### [MODIFY] [data.ts](file:///d:/Website/skilltree/src/data.ts)
- Update `generateSkillTreeData` to fully typecast `choices` if necessary due to the type change (though `SkillChoice[]` is looser than the tuple, so it might just work or need minor casting adjustment).

## Verification Plan

### Manual Verification
1.  **Toggle Edit Mode**: Verify the edit button appears and toggles state.
2.  **Open Editor**: Click a node in Edit Mode; verify the Editor opens with correct data.
3.  **Rename Node**: Change `presence-1` to `pr1`. Save. Verify connections still exist (lines still drawn).
4.  **Edit Choice**: Change a choice name/description. Save. Verify tooltip/modal reflects change.
5.  **Add Choice**: Add a 3rd choice to a node. Save. Open node in "Play Mode" and verify 3 choices are available.
6.  **Gameplay Integrity**: Ensure unlocking logic still works after ID changes.
