import type { NodeDescription } from './nodeDescriptions';

// Icon path prefix
const ICON_PATH = '/ui/ability_flaticons/';
const icon = (filename: string) => `${ICON_PATH}${filename}`;

/**
 * Warrior Node Descriptions & Icons
 *
 * Branch mapping:
 * - str = Might
 * - int = Arms
 * - dex = Agility
 * - wis = Tactics
 * - pre = Command
 * - tou = Fortitude
 */
export const warriorNodeDescriptions: Record<string, NodeDescription> = {
    // ============================================
    // MIGHT BRANCH (str)
    // ============================================
    'str-2': {
        nameA: 'Brutal Force',
        descriptionA: 'Increases physical damage by 15%. Your attacks hit harder and break through armor.',
        nameB: 'Enduring Might',
        descriptionB: 'Reduces stamina costs by 10%. Sustain your attacks longer in battle.',
        choiceA: icon('001.PNG'),
        choiceB: icon('002.PNG'),
    },
    'str-3': {
        nameA: 'Crushing Blow',
        descriptionA: 'Critical hits deal 25% more damage. Devastate foes with powerful strikes.',
        nameB: 'Fortified Assault',
        descriptionB: 'Gain 5% damage reduction while attacking. Offense becomes defense.',
        choiceA: icon('003.png'),
        choiceB: icon('004.png'),
    },
    'str-4': {
        nameA: 'Titan\'s Wrath',
        descriptionA: 'Unlock devastating area attacks. Cleave through multiple enemies at once.',
        nameB: 'Unyielding Champion',
        descriptionB: 'Cannot be stunned while above 50% health. Stand firm against all odds.',
        choiceA: icon('005.png'),
        choiceB: icon('006.png'),
    },

    // ============================================
    // ARMS BRANCH (int)
    // ============================================
    'int-2': {
        nameA: 'Weapon Mastery',
        descriptionA: 'Weapon damage increased by 12%. Every swing carries lethal precision.',
        nameB: 'Combat Discipline',
        descriptionB: 'Reduce ability costs by 8%. Fight longer with disciplined technique.',
        choiceA: icon('007.png'),
        choiceB: icon('008.png'),
    },
    'int-3': {
        nameA: 'Blade Storm',
        descriptionA: 'Attacks have 15% chance to strike twice. A flurry of deadly steel.',
        nameB: 'Focused Assault',
        descriptionB: 'Reduce attack recovery time by 10%. Press the advantage relentlessly.',
        choiceA: icon('009.png'),
        choiceB: icon('010.png'),
    },
    'int-4': {
        nameA: 'Master at Arms',
        descriptionA: 'Unlock dual-wielding mastery. Wield two weapons with deadly efficiency.',
        nameB: 'Parry Riposte',
        descriptionB: 'Absorb 20% of melee damage as counterattack energy. Turn defense into offense.',
        choiceA: icon('011.png'),
        choiceB: icon('012.png'),
    },

    // ============================================
    // AGILITY BRANCH (dex)
    // ============================================
    'dex-2': {
        nameA: 'Swift Strikes',
        descriptionA: 'Attack speed increased by 12%. Land more blows in rapid succession.',
        nameB: 'Evasive Maneuvers',
        descriptionB: 'Dodge chance increased by 8%. Dance around enemy attacks.',
        choiceA: icon('013.png'),
        choiceB: icon('014.png'),
    },
    'dex-3': {
        nameA: 'Deadly Precision',
        descriptionA: 'Critical hit chance increased by 10%. Find the weak points in any armor.',
        nameB: 'Fleet Footed',
        descriptionB: 'Movement speed increased by 15%. Outrun any threat.',
        choiceA: icon('015.png'),
        choiceB: icon('016.png'),
    },
    'dex-4': {
        nameA: 'Whirlwind',
        descriptionA: 'Unlock spinning attack combos. Each hit empowers the next.',
        nameB: 'Untouchable',
        descriptionB: 'After dodging, gain 100% dodge chance for 1 second. Become a blur.',
        choiceA: icon('017.png'),
        choiceB: icon('018.png'),
    },

    // ============================================
    // TACTICS BRANCH (wis)
    // ============================================
    'wis-2': {
        nameA: 'Battle Wisdom',
        descriptionA: 'All skill effects increased by 10%. Master every technique.',
        nameB: 'Tactical Awareness',
        descriptionB: 'Cooldown reduction increased by 8%. React faster to changing battles.',
        choiceA: icon('019.png'),
        choiceB: icon('020.png'),
    },
    'wis-3': {
        nameA: 'Veteran\'s Insight',
        descriptionA: 'Health and stamina regeneration increased by 15%. Recover swiftly between fights.',
        nameB: 'Strategic Mind',
        descriptionB: 'Debuff durations on enemies increased by 20%. Prolong their suffering.',
        choiceA: icon('021.png'),
        choiceB: icon('022.png'),
    },
    'wis-4': {
        nameA: 'Warlord',
        descriptionA: 'Unlock battle meditation. Restore resources rapidly out of combat.',
        nameB: 'Prescient Defense',
        descriptionB: 'Gain brief immunity after taking a killing blow. Cheat death once per battle.',
        choiceA: icon('023.png'),
        choiceB: icon('024.png'),
    },

    // ============================================
    // COMMAND BRANCH (pre)
    // ============================================
    'pre-2': {
        nameA: 'Commanding Aura',
        descriptionA: 'Nearby allies deal 8% more damage. Your presence inspires greatness.',
        nameB: 'Intimidating Presence',
        descriptionB: 'Enemies deal 5% less damage to you. Fear weakens their resolve.',
        choiceA: icon('025.png'),
        choiceB: icon('026.png'),
    },
    'pre-3': {
        nameA: 'Rally Cry',
        descriptionA: 'Activated abilities affect nearby allies. Share your power with friends.',
        nameB: 'Unshakeable Will',
        descriptionB: 'Resistance to fear and mind control increased by 50%. Your mind is a fortress.',
        choiceA: icon('027.png'),
        choiceB: icon('028.png'),
    },
    'pre-4': {
        nameA: 'Legendary Presence',
        descriptionA: 'Unlock war cry abilities. Buff allies and debuff enemies in a massive radius.',
        nameB: 'Aura of Protection',
        descriptionB: 'Nearby allies take 15% reduced damage. Shield those who follow you.',
        choiceA: icon('029.png'),
        choiceB: icon('030.png'),
    },

    // ============================================
    // FORTITUDE BRANCH (tou)
    // ============================================
    'tou-2': {
        nameA: 'Iron Skin',
        descriptionA: 'Physical damage reduction increased by 10%. Shrug off lesser blows.',
        nameB: 'Quick Recovery',
        descriptionB: 'Health regeneration increased by 15%. Wounds close faster.',
        choiceA: icon('031.png'),
        choiceB: icon('032.png'),
    },
    'tou-3': {
        nameA: 'Stalwart Defense',
        descriptionA: 'Maximum health increased by 12%. A larger pool to draw from.',
        nameB: 'Resilient Body',
        descriptionB: 'Reduce duration of debuffs on you by 25%. Shake off afflictions.',
        choiceA: icon('033.png'),
        choiceB: icon('034.png'),
    },
    'tou-4': {
        nameA: 'Indomitable',
        descriptionA: 'Unlock last stand abilities. Become stronger as health decreases.',
        nameB: 'Phoenix Spirit',
        descriptionB: 'Once per battle, automatically heal 30% health when near death.',
        choiceA: icon('035.png'),
        choiceB: icon('036.png'),
    },
};
