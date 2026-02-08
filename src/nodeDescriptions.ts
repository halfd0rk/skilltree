/**
 * Node Descriptions, Icons, Subclasses & Talents
 *
 * Central file for all editable skill tree content:
 * - Skill node names, descriptions, and icons (cost >= 2 nodes)
 * - Subclass definitions per class
 * - Talent definitions per class
 */

// =============================================
// SUBCLASS DESCRIPTIONS (per class)
// =============================================

export interface SubclassDescription {
    name: string;
    description: string;
    icon: string;
    color: string;
}

export const classSubclasses: Record<string, [SubclassDescription, SubclassDescription, SubclassDescription]> = {
    // ============================================
    // WARRIOR SUBCLASSES
    // ============================================
    warrior: [
        { name: 'Berserker', description: 'Unleash devastating fury in battle.', icon: '⚡', color: '#ffaa00' },
        { name: 'Tactician', description: 'Master strategic combat and positioning.', icon: '🔮', color: '#aa00ff' },
        { name: 'Guardian', description: 'Protect allies with unwavering defense.', icon: '⚖️', color: '#00aaff' },
    ],
    // ============================================
    // MAGE SUBCLASSES
    // ============================================
    mage: [
        { name: 'Pyromancer', description: 'Command devastating fire magic.', icon: '🔥', color: '#ffaa00' },
        { name: 'Archmage', description: 'Master all schools of magic.', icon: '🔮', color: '#aa00ff' },
        { name: 'Spellblade', description: 'Blend magic with martial prowess.', icon: '⚖️', color: '#00aaff' },
    ],
    // ============================================
    // ROGUE SUBCLASSES
    // ============================================
    rogue: [
        { name: 'Assassin', description: 'Strike from shadows with lethal precision.', icon: '🗡️', color: '#ffaa00' },
        { name: 'Trickster', description: 'Outwit foes with deception and cunning.', icon: '🎭', color: '#aa00ff' },
        { name: 'Duelist', description: 'Excel in one-on-one combat finesse.', icon: '⚔️', color: '#00aaff' },
    ],
};

/** Default subclasses when no class is selected */
export const defaultSubclasses: [SubclassDescription, SubclassDescription, SubclassDescription] = [
    { name: 'Subclass of Power', description: 'Unlocks powerful abilities and increases raw strength.', icon: '⚡', color: '#ffaa00' },
    { name: 'Subclass of Wisdom', description: 'Unlocks mystical abilities and enhances knowledge.', icon: '🔮', color: '#aa00ff' },
    { name: 'Subclass of Balance', description: 'Unlocks versatile abilities and harmonizes all attributes.', icon: '⚖️', color: '#00aaff' },
];

// =============================================
// TALENT DESCRIPTIONS (per class)
// =============================================

export interface TalentDescription {
    name: string;
    powerDescription: string;
    wisdomDescription: string;
    balanceDescription: string;
}

export const classTalents: Record<string, TalentDescription[]> = {
    // ============================================
    // WARRIOR TALENTS
    // ============================================
    warrior: [
        { name: 'Battle Stance', powerDescription: 'Enter a powerful offensive stance.', wisdomDescription: 'Analyze enemy weaknesses strategically.', balanceDescription: 'Maintain equilibrium in combat.' },
        { name: 'War Cry', powerDescription: 'Intimidate foes with raw power.', wisdomDescription: 'Inspire allies with tactical calls.', balanceDescription: 'Rally the team with balanced leadership.' },
        { name: 'Shield Wall', powerDescription: 'Crush enemies against your shield.', wisdomDescription: 'Create strategic defensive formations.', balanceDescription: 'Deflect attacks while counter-striking.' },
        { name: 'Cleave', powerDescription: 'Strike multiple foes with brute force.', wisdomDescription: 'Target vital points precisely.', balanceDescription: 'Sweep attacks hitting all directions.' },
        { name: 'Endurance', powerDescription: 'Push through pain with raw grit.', wisdomDescription: 'Conserve energy efficiently.', balanceDescription: 'Steady stamina regeneration.' },
        { name: 'Execution', powerDescription: 'Deliver crushing finishing blows.', wisdomDescription: 'Strike at the perfect moment.', balanceDescription: 'Finish foes with measured precision.' },
    ],
    // ============================================
    // MAGE TALENTS
    // ============================================
    mage: [
        { name: 'Arcane Surge', powerDescription: 'Unleash raw magical energy.', wisdomDescription: 'Channel refined arcane power.', balanceDescription: 'Balance magical and physical force.' },
        { name: 'Mana Shield', powerDescription: 'Create an explosive barrier.', wisdomDescription: 'Weave a perfect defensive ward.', balanceDescription: 'Shield that reflects damage.' },
        { name: 'Blink', powerDescription: 'Teleport leaving fire in your wake.', wisdomDescription: 'Phase through dimensions precisely.', balanceDescription: 'Short-range tactical teleport.' },
        { name: 'Spell Mastery', powerDescription: 'Overcharge spells for more damage.', wisdomDescription: 'Reduce casting time significantly.', balanceDescription: 'Improve all spell efficiency.' },
        { name: 'Elemental Affinity', powerDescription: 'Fire spells burn hotter.', wisdomDescription: 'All elements answer your call.', balanceDescription: 'Combine elements harmoniously.' },
        { name: 'Time Warp', powerDescription: 'Accelerate to devastating speed.', wisdomDescription: 'Slow enemies methodically.', balanceDescription: 'Control time flow around you.' },
    ],
    // ============================================
    // ROGUE TALENTS
    // ============================================
    rogue: [
        { name: 'Shadow Step', powerDescription: 'Dash through enemies dealing damage.', wisdomDescription: 'Vanish and reappear anywhere.', balanceDescription: 'Quick repositioning strike.' },
        { name: 'Poison Blade', powerDescription: 'Coat weapons in deadly toxins.', wisdomDescription: 'Apply weakening poisons.', balanceDescription: 'Versatile poison effects.' },
        { name: 'Evasion', powerDescription: 'Counter-attack when dodging.', wisdomDescription: 'Predict and avoid all attacks.', balanceDescription: 'Fluid defensive movements.' },
        { name: 'Backstab', powerDescription: 'Devastating strikes from behind.', wisdomDescription: 'Find weak points from any angle.', balanceDescription: 'Reliable bonus damage.' },
        { name: 'Smoke Bomb', powerDescription: 'Explosive smoke that damages.', wisdomDescription: 'Tactical concealment field.', balanceDescription: 'Obscure vision and escape.' },
        { name: 'Marked Target', powerDescription: 'Mark for increased damage.', wisdomDescription: 'Reveal enemy weaknesses.', balanceDescription: 'Track and exploit targets.' },
    ],
};

/** Default talent names when no class is selected */
export const defaultTalentNames = [
    'Swift Strike',
    'Arcane Ward',
    'Shadow Step',
    'Battle Cry',
    'Mana Surge',
    'Iron Will',
];

// =============================================
// SKILL NODE DESCRIPTIONS & ICONS (cost >= 2)
// =============================================

export interface NodeDescription {
    nameA: string;        // Name for first choice (Power)
    descriptionA: string; // Description for first choice
    nameB: string;        // Name for second choice (Utility)
    descriptionB: string; // Description for second choice
    choiceA: string;      // Icon for first choice
    choiceB: string;      // Icon for second choice
}

/**
 * Per-Class Node Descriptions & Icons
 *
 * Each class has its own file:
 * - nodeDescriptionsWarrior.ts
 * - nodeDescriptionsMage.ts
 * - nodeDescriptionsRogue.ts
 *
 * Branch mapping per class:
 * - str = Might (Warrior) / Fire (Mage) / Lethality (Rogue)
 * - int = Arms (Warrior) / Ice (Mage) / Subtlety (Rogue)
 * - dex = Agility (Warrior) / Lightning (Mage) / Acrobatics (Rogue)
 * - wis = Tactics (Warrior) / Arcane (Mage) / Deception (Rogue)
 * - pre = Command (Warrior) / Shadow (Mage) / Precision (Rogue)
 * - tou = Fortitude (Warrior) / Nature (Mage) / Survival (Rogue)
 */
import { warriorNodeDescriptions } from './nodeDescriptionsWarrior';
import { mageNodeDescriptions } from './nodeDescriptionsMage';
import { rogueNodeDescriptions } from './nodeDescriptionsRogue';

export const classNodeDescriptions: Record<string, Record<string, NodeDescription>> = {
    warrior: warriorNodeDescriptions,
    mage: mageNodeDescriptions,
    rogue: rogueNodeDescriptions,
};

/**
 * Get description mapping for a node, optionally filtered by class
 * Falls back to warrior descriptions if classId not found
 * Returns undefined if no mapping exists (1-cost nodes use generic descriptions)
 */
export const getNodeDescription = (nodeId: string, classId?: string): NodeDescription | undefined => {
    const classDescs = classNodeDescriptions[classId || 'warrior'] || classNodeDescriptions['warrior'];
    return classDescs?.[nodeId];
};

/**
 * Check if a node has custom descriptions
 */
export const hasCustomDescription = (nodeId: string, classId?: string): boolean => {
    const classDescs = classNodeDescriptions[classId || 'warrior'] || classNodeDescriptions['warrior'];
    return classDescs ? nodeId in classDescs : false;
};
