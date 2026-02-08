import type { NodeDescription } from './nodeDescriptions';

// Icon path prefix
const ICON_PATH = '/ui/ability_flaticons/';
const icon = (filename: string) => `${ICON_PATH}${filename}`;

/**
 * Rogue Node Descriptions & Icons
 *
 * Branch mapping:
 * - str = Lethality
 * - int = Subtlety
 * - dex = Acrobatics
 * - wis = Deception
 * - pre = Precision
 * - tou = Survival
 */
export const rogueNodeDescriptions: Record<string, NodeDescription> = {
    // ============================================
    // LETHALITY BRANCH (str)
    // ============================================
    'str-2': {
        nameA: 'Vicious Strikes',
        descriptionA: 'Damage from ambush increased by 15%. Strike hard from the shadows.',
        nameB: 'Efficient Killer',
        descriptionB: 'Reduces energy costs by 10%. Every motion is precise and economical.',
        choiceA: icon('001.PNG'),
        choiceB: icon('002.PNG'),
    },
    'str-3': {
        nameA: 'Assassinate',
        descriptionA: 'Critical hits deal 25% more damage. One strike is all you need.',
        nameB: 'Serrated Edge',
        descriptionB: 'Attacks apply a bleed for 5% of damage dealt. Death by a thousand cuts.',
        choiceA: icon('003.png'),
        choiceB: icon('004.png'),
    },
    'str-4': {
        nameA: 'Death Mark',
        descriptionA: 'Unlock execution abilities. Finish wounded targets with lethal efficiency.',
        nameB: 'Relentless Killer',
        descriptionB: 'Cannot be slowed while in combat. Nothing escapes your pursuit.',
        choiceA: icon('005.png'),
        choiceB: icon('006.png'),
    },

    // ============================================
    // SUBTLETY BRANCH (int)
    // ============================================
    'int-2': {
        nameA: 'Cunning Strikes',
        descriptionA: 'Skill damage increased by 12%. Exploit every opening with practiced cunning.',
        nameB: 'Resource Management',
        descriptionB: 'Reduce combo point costs by 8%. Waste nothing in your approach.',
        choiceA: icon('007.png'),
        choiceB: icon('008.png'),
    },
    'int-3': {
        nameA: 'Shadow Techniques',
        descriptionA: 'Abilities have 15% chance to refund their cost. Effortless shadow mastery.',
        nameB: 'Patient Blade',
        descriptionB: 'Reduce ability cooldowns by 10%. The patient predator strikes often.',
        choiceA: icon('009.png'),
        choiceB: icon('010.png'),
    },
    'int-4': {
        nameA: 'Shadowcraft',
        descriptionA: 'Unlock shadow clone abilities. Your illusions fight alongside you.',
        nameB: 'Vanishing Act',
        descriptionB: 'Absorb 20% of damage by fading partially into shadow. Hard to hit, harder to kill.',
        choiceA: icon('011.png'),
        choiceB: icon('012.png'),
    },

    // ============================================
    // ACROBATICS BRANCH (dex)
    // ============================================
    'dex-2': {
        nameA: 'Rapid Assault',
        descriptionA: 'Attack speed increased by 12%. A blur of blades and motion.',
        nameB: 'Tumble',
        descriptionB: 'Dodge chance increased by 8%. Roll through danger with practiced grace.',
        choiceA: icon('013.png'),
        choiceB: icon('014.png'),
    },
    'dex-3': {
        nameA: 'Vital Strike',
        descriptionA: 'Critical hit chance increased by 10%. Every blow targets a vital point.',
        nameB: 'Parkour',
        descriptionB: 'Movement speed increased by 15%. The world is your obstacle course.',
        choiceA: icon('015.png'),
        choiceB: icon('016.png'),
    },
    'dex-4': {
        nameA: 'Blade Flurry',
        descriptionA: 'Unlock multi-hit combos. Each successive strike is faster than the last.',
        nameB: 'Slippery',
        descriptionB: 'After dodging, gain 100% dodge chance for 1 second. Impossible to pin down.',
        choiceA: icon('017.png'),
        choiceB: icon('018.png'),
    },

    // ============================================
    // DECEPTION BRANCH (wis)
    // ============================================
    'wis-2': {
        nameA: 'Dirty Tricks',
        descriptionA: 'All debuff effects increased by 10%. Fight without honor, win without fail.',
        nameB: 'Exploit Weakness',
        descriptionB: 'Cooldown reduction increased by 8%. Strike again before they recover.',
        choiceA: icon('019.png'),
        choiceB: icon('020.png'),
    },
    'wis-3': {
        nameA: 'Crippling Poison',
        descriptionA: 'Health and energy regeneration increased by 15%. Toxins sustain as they destroy.',
        nameB: 'Mind Games',
        descriptionB: 'Debuff durations on enemies increased by 20%. Confusion is your weapon.',
        choiceA: icon('021.png'),
        choiceB: icon('022.png'),
    },
    'wis-4': {
        nameA: 'Master Schemer',
        descriptionA: 'Unlock trap abilities. Control the battlefield before combat begins.',
        nameB: 'Feign Death',
        descriptionB: 'Gain brief immunity after taking a killing blow. They thought you were dead.',
        choiceA: icon('023.png'),
        choiceB: icon('024.png'),
    },

    // ============================================
    // PRECISION BRANCH (pre)
    // ============================================
    'pre-2': {
        nameA: 'Coordinated Assault',
        descriptionA: 'Nearby allies deal 8% more damage. Direct the attack with silent signals.',
        nameB: 'Menacing Glare',
        descriptionB: 'Enemies deal 5% less damage to you. Your reputation precedes you.',
        choiceA: icon('025.png'),
        choiceB: icon('026.png'),
    },
    'pre-3': {
        nameA: 'Gang Up',
        descriptionA: 'Activated abilities affect nearby allies. Coordinate devastating group strikes.',
        nameB: 'Iron Nerve',
        descriptionB: 'Resistance to fear and stuns increased by 50%. Nothing breaks your focus.',
        choiceA: icon('027.png'),
        choiceB: icon('028.png'),
    },
    'pre-4': {
        nameA: 'Kingpin',
        descriptionA: 'Unlock marking abilities. Coordinate allies against priority targets.',
        nameB: 'Shadow Network',
        descriptionB: 'Nearby allies take 15% reduced damage. Your network protects everyone.',
        choiceA: icon('029.png'),
        choiceB: icon('030.png'),
    },

    // ============================================
    // SURVIVAL BRANCH (tou)
    // ============================================
    'tou-2': {
        nameA: 'Thick Skin',
        descriptionA: 'Physical damage reduction increased by 10%. Scars are lessons learned.',
        nameB: 'Second Wind',
        descriptionB: 'Health regeneration increased by 15%. You always bounce back.',
        choiceA: icon('031.png'),
        choiceB: icon('032.png'),
    },
    'tou-3': {
        nameA: 'Survivor\'s Instinct',
        descriptionA: 'Maximum health increased by 12%. Hard to kill, harder to keep down.',
        nameB: 'Shake It Off',
        descriptionB: 'Reduce duration of debuffs on you by 25%. Poison? You\'ve built immunity.',
        choiceA: icon('033.png'),
        choiceB: icon('034.png'),
    },
    'tou-4': {
        nameA: 'Unkillable',
        descriptionA: 'Unlock desperation abilities. Fight harder the closer you are to death.',
        nameB: 'Cheat Death',
        descriptionB: 'Once per battle, automatically heal 30% health. You always have an exit plan.',
        choiceA: icon('035.png'),
        choiceB: icon('036.png'),
    },
};
