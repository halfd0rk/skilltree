import type { NodeDescription } from './nodeDescriptions';

// Icon path prefix
const ICON_PATH = '/ui/ability_flaticons/';
const icon = (filename: string) => `${ICON_PATH}${filename}`;

/**
 * Mage Node Descriptions & Icons
 *
 * Branch mapping:
 * - str = Fire
 * - int = Ice
 * - dex = Lightning
 * - wis = Arcane
 * - pre = Shadow
 * - tou = Nature
 */
export const mageNodeDescriptions: Record<string, NodeDescription> = {
    // ============================================
    // FIRE BRANCH (str)
    // ============================================
    'str-2': {
        nameA: 'Searing Flames',
        descriptionA: 'Fire damage increased by 15%. Your flames burn hotter and spread faster.',
        nameB: 'Ember Shield',
        descriptionB: 'Fire spells cost 10% less mana. Conserve power for devastating combos.',
        choiceA: icon('001.PNG'),
        choiceB: icon('002.PNG'),
    },
    'str-3': {
        nameA: 'Pyroclasm',
        descriptionA: 'Critical fire spells ignite enemies for 25% bonus burn damage over time.',
        nameB: 'Flame Barrier',
        descriptionB: 'Gain 5% damage reduction from a shimmering heat haze. Fire protects its master.',
        choiceA: icon('003.png'),
        choiceB: icon('004.png'),
    },
    'str-4': {
        nameA: 'Inferno',
        descriptionA: 'Unlock cataclysmic fire storms. Engulf entire areas in devastating flames.',
        nameB: 'Phoenix Rebirth',
        descriptionB: 'Cannot be killed while a fire spell is active. The flame sustains you.',
        choiceA: icon('005.png'),
        choiceB: icon('006.png'),
    },

    // ============================================
    // ICE BRANCH (int)
    // ============================================
    'int-2': {
        nameA: 'Glacial Spike',
        descriptionA: 'Frost damage increased by 12%. Your ice pierces deeper and chills to the bone.',
        nameB: 'Frost Efficiency',
        descriptionB: 'Reduce mana costs by 8%. Channel the cold with effortless precision.',
        choiceA: icon('007.png'),
        choiceB: icon('008.png'),
    },
    'int-3': {
        nameA: 'Shatter',
        descriptionA: 'Frozen enemies have 15% chance to shatter instantly. Absolute zero awaits.',
        nameB: 'Chill Mind',
        descriptionB: 'Reduce spell cast times by 10%. Ice sharpens thought to razor clarity.',
        choiceA: icon('009.png'),
        choiceB: icon('010.png'),
    },
    'int-4': {
        nameA: 'Absolute Zero',
        descriptionA: 'Unlock ice storm abilities. Freeze and shatter groups of enemies at once.',
        nameB: 'Frost Armor',
        descriptionB: 'Absorb 20% of incoming damage as mana. The cold feeds your power.',
        choiceA: icon('011.png'),
        choiceB: icon('012.png'),
    },

    // ============================================
    // LIGHTNING BRANCH (dex)
    // ============================================
    'dex-2': {
        nameA: 'Chain Lightning',
        descriptionA: 'Cast speed increased by 12%. Electricity surges through your spells faster.',
        nameB: 'Static Charge',
        descriptionB: 'Spell dodge chance increased by 8%. Lightning reflexes evade counterattacks.',
        choiceA: icon('013.png'),
        choiceB: icon('014.png'),
    },
    'dex-3': {
        nameA: 'Thunderstrike',
        descriptionA: 'Critical spell chance increased by 10%. Lightning finds the path of least resistance.',
        nameB: 'Storm Step',
        descriptionB: 'Movement speed increased by 15%. Move with the speed of lightning.',
        choiceA: icon('015.png'),
        choiceB: icon('016.png'),
    },
    'dex-4': {
        nameA: 'Tempest',
        descriptionA: 'Unlock chain-cast combos. Each spell amplifies the next in a storm of magic.',
        nameB: 'Eye of the Storm',
        descriptionB: 'After evading, gain spell immunity for 1 second. Stand in the calm center.',
        choiceA: icon('017.png'),
        choiceB: icon('018.png'),
    },

    // ============================================
    // ARCANE BRANCH (wis)
    // ============================================
    'wis-2': {
        nameA: 'Arcane Insight',
        descriptionA: 'All spell effects increased by 10%. Deeper understanding yields greater power.',
        nameB: 'Mystic Flow',
        descriptionB: 'Cooldown reduction increased by 8%. Arcane energy flows without interruption.',
        choiceA: icon('019.png'),
        choiceB: icon('020.png'),
    },
    'wis-3': {
        nameA: 'Sage\'s Blessing',
        descriptionA: 'Health and mana regeneration increased by 15%. The arcane sustains body and mind.',
        nameB: 'Arcane Dominion',
        descriptionB: 'Debuff durations on enemies increased by 20%. Your curses linger endlessly.',
        choiceA: icon('021.png'),
        choiceB: icon('022.png'),
    },
    'wis-4': {
        nameA: 'Enlightenment',
        descriptionA: 'Unlock meditation abilities. Restore resources rapidly through arcane focus.',
        nameB: 'Arcane Contingency',
        descriptionB: 'Gain brief immunity after taking a killing blow. Magic preserves your life.',
        choiceA: icon('023.png'),
        choiceB: icon('024.png'),
    },

    // ============================================
    // SHADOW BRANCH (pre)
    // ============================================
    'pre-2': {
        nameA: 'Dark Empowerment',
        descriptionA: 'Nearby allies deal 8% more damage. Shadow magic fuels their strikes.',
        nameB: 'Dread Aura',
        descriptionB: 'Enemies deal 5% less damage near you. Darkness saps their courage.',
        choiceA: icon('025.png'),
        choiceB: icon('026.png'),
    },
    'pre-3': {
        nameA: 'Shadow Pact',
        descriptionA: 'Activated abilities affect nearby allies. Share dark blessings with your coven.',
        nameB: 'Mind Ward',
        descriptionB: 'Resistance to crowd control increased by 50%. Your mind is a void fortress.',
        choiceA: icon('027.png'),
        choiceB: icon('028.png'),
    },
    'pre-4': {
        nameA: 'Shadowlord',
        descriptionA: 'Unlock mass curse abilities. Debilitate all enemies in a massive radius.',
        nameB: 'Veil of Darkness',
        descriptionB: 'Nearby allies take 15% reduced damage. Shadows conceal and protect.',
        choiceA: icon('029.png'),
        choiceB: icon('030.png'),
    },

    // ============================================
    // NATURE BRANCH (tou)
    // ============================================
    'tou-2': {
        nameA: 'Bark Skin',
        descriptionA: 'Magic damage reduction increased by 10%. Nature hardens your defenses.',
        nameB: 'Natural Recovery',
        descriptionB: 'Health regeneration increased by 15%. The earth mends your wounds.',
        choiceA: icon('031.png'),
        choiceB: icon('032.png'),
    },
    'tou-3': {
        nameA: 'Earthen Fortitude',
        descriptionA: 'Maximum health increased by 12%. Draw vitality from the living world.',
        nameB: 'Purifying Growth',
        descriptionB: 'Reduce duration of debuffs on you by 25%. Nature cleanses all corruption.',
        choiceA: icon('033.png'),
        choiceB: icon('034.png'),
    },
    'tou-4': {
        nameA: 'Force of Nature',
        descriptionA: 'Unlock primal abilities. Channel raw natural energy as health decreases.',
        nameB: 'Regrowth',
        descriptionB: 'Once per battle, automatically heal 30% health. Life finds a way.',
        choiceA: icon('035.png'),
        choiceB: icon('036.png'),
    },
};
