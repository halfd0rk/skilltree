import type { SkillChoice } from './types';
import { classSubclasses, classTalents, type SubclassDescription } from './nodeDescriptions';

// Class definition interface
export interface ClassDefinition {
    id: string;
    name: string;
    icon: string;
    color: string;
    description: string;
    subclasses: [SkillChoice, SkillChoice, SkillChoice];
    talents: TalentDefinition[];
    branches: BranchDefinition[];
}

export interface TalentDefinition {
    name: string;
    powerDescription: string;
    wisdomDescription: string;
    balanceDescription: string;
}

export interface BranchDefinition {
    name: string;
    shortName: string;
    color: string;
    icon: string;
    angle: number;
    tiers: TierDefinition[];
}

export interface TierDefinition {
    choiceA: {
        name: string;
        description: string;
    };
    choiceB?: {
        name: string;
        description: string;
    };
}

// Helper to convert SubclassDescription array to SkillChoice tuple
const toSubclassChoices = (descs: [SubclassDescription, SubclassDescription, SubclassDescription]): [SkillChoice, SkillChoice, SkillChoice] => [
    { id: 'subclass-1', name: descs[0].name, description: descs[0].description, icon: descs[0].icon, color: descs[0].color },
    { id: 'subclass-2', name: descs[1].name, description: descs[1].description, icon: descs[1].icon, color: descs[1].color },
    { id: 'subclass-3', name: descs[2].name, description: descs[2].description, icon: descs[2].icon, color: descs[2].color },
];

// Warrior class definition
const warriorClass: ClassDefinition = {
    id: 'warrior',
    name: 'Warrior',
    icon: '⚔️',
    color: '#ff6b35',
    description: 'A master of martial combat and physical prowess.',
    subclasses: toSubclassChoices(classSubclasses['warrior']),
    talents: classTalents['warrior'],
    branches: [
        { name: 'Might', shortName: 'str', color: '#ff6b35', icon: 'rune:uruz', angle: 0, tiers: [] },      // Uruz - Strength
        { name: 'Arms', shortName: 'int', color: '#00d9ff', icon: 'rune:teiwaz', angle: 60, tiers: [] },    // Teiwaz - Warrior
        { name: 'Agility', shortName: 'dex', color: '#39ff14', icon: 'rune:ehwaz', angle: 120, tiers: [] }, // Ehwaz - Movement
        { name: 'Tactics', shortName: 'wis', color: '#ff10f0', icon: 'rune:kano', angle: 180, tiers: [] },  // Kano - Opening
        { name: 'Command', shortName: 'pre', color: '#9d4edd', icon: 'rune:algiz', angle: 240, tiers: [] }, // Algiz - Protection
        { name: 'Fortitude', shortName: 'tou', color: '#ffd60a', icon: 'rune:eibwaz', angle: 300, tiers: [] } // Eibwaz - Defense
    ]
};

// Mage class definition
const mageClass: ClassDefinition = {
    id: 'mage',
    name: 'Mage',
    icon: '🧙‍♂️',
    color: '#aa00ff',
    description: 'A wielder of arcane magic and mystical forces.',
    subclasses: toSubclassChoices(classSubclasses['mage']),
    talents: classTalents['mage'],
    branches: [
        { name: 'Fire', shortName: 'str', color: '#ff6b35', icon: 'rune:fehu', angle: 0, tiers: [] },       // Fehu - Possessions/Fire
        { name: 'Ice', shortName: 'int', color: '#00d9ff', icon: 'rune:isa', angle: 60, tiers: [] },        // Isa - Standstill/Ice
        { name: 'Lightning', shortName: 'dex', color: '#39ff14', icon: 'rune:sowelu', angle: 120, tiers: [] }, // Sowelu - Wholeness/Energy
        { name: 'Arcane', shortName: 'wis', color: '#ff10f0', icon: 'rune:ansuz', angle: 180, tiers: [] },  // Ansuz - Signals/Magic
        { name: 'Shadow', shortName: 'pre', color: '#9d4edd', icon: 'rune:odin', angle: 240, tiers: [] },   // Odin - Unknowable/Shadow
        { name: 'Nature', shortName: 'tou', color: '#ffd60a', icon: 'rune:berkana', angle: 300, tiers: [] } // Berkana - Growth/Nature
    ]
};

// Rogue class definition
const rogueClass: ClassDefinition = {
    id: 'rogue',
    name: 'Rogue',
    icon: '🗡️',
    color: '#39ff14',
    description: 'A cunning master of stealth and precision.',
    subclasses: toSubclassChoices(classSubclasses['rogue']),
    talents: classTalents['rogue'],
    branches: [
        { name: 'Lethality', shortName: 'str', color: '#ff6b35', icon: 'rune:thurisa', angle: 0, tiers: [] },  // Thurisa - Gateway/Thorn
        { name: 'Subtlety', shortName: 'int', color: '#00d9ff', icon: 'rune:laguz', angle: 60, tiers: [] },    // Laguz - Flow/Water
        { name: 'Acrobatics', shortName: 'dex', color: '#39ff14', icon: 'rune:raido', angle: 120, tiers: [] }, // Raido - Journey/Movement
        { name: 'Deception', shortName: 'wis', color: '#ff10f0', icon: 'rune:perth', angle: 180, tiers: [] },  // Perth - Initiation/Mystery
        { name: 'Precision', shortName: 'pre', color: '#9d4edd', icon: 'rune:nauthiz', angle: 240, tiers: [] }, // Nauthiz - Constraint/Focus
        { name: 'Survival', shortName: 'tou', color: '#ffd60a', icon: 'rune:jera', angle: 300, tiers: [] }     // Jera - Harvest/Endurance
    ]
};

// All available classes
export const classes: ClassDefinition[] = [
    warriorClass,
    mageClass,
    rogueClass
];

// Get class by ID
export const getClassById = (id: string): ClassDefinition | undefined => {
    return classes.find(c => c.id === id);
};

// Default class
export const defaultClassId = 'warrior';
