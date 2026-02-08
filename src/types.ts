export type NodeStatus = 'locked' | 'available' | 'unlocked';

export interface Position {
    x: number;
    y: number;
}

export interface SkillChoice {
    id: string;
    name: string;
    description: string;
    icon: string; // Emoji or specific character for now
    color: string; // CSS variable or hex
}

export interface SkillNodeData {
    id: string;
    position: Position;
    status: NodeStatus;

    // Variable-length array of choices available at this node
    choices: SkillChoice[];

    // The choice that was selected (null if not yet unlocked)
    selectedChoiceId: string | null;

    // Cost in skill points to unlock this node
    cost: number;

    // Depth/tier from center (0 = center, 1 = first ring, etc.)
    depth: number;
}

export interface SkillConnection {
    id: string;
    fromNodeId: string;
    toNodeId: string;
}
