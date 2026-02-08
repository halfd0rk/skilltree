# Node Descriptions Reference

This file maps skill tree node IDs to skill names and descriptions.

**Only nodes with cost >= 2 have custom descriptions.** 1-cost nodes use generic descriptions.

## How to Edit

1. Find the node you want to change in the tables below
2. Update the name and/or description
3. Copy your changes to `src/nodeDescriptions.ts`

---

## Strength Branch (STR)

| Node ID | Choice | Name | Description |
|---------|--------|------|-------------|
| str-2   | A (Power)   | Brutal Force | Increases physical damage by 15%. Your attacks hit harder and break through armor. |
| str-2   | B (Utility) | Enduring Might | Reduces stamina costs by 10%. Sustain your attacks longer in battle. |
| str-3   | A (Power)   | Crushing Blow | Critical hits deal 25% more damage. Devastate foes with powerful strikes. |
| str-3   | B (Utility) | Fortified Assault | Gain 5% damage reduction while attacking. Offense becomes defense. |
| str-4   | A (Power)   | Titan's Wrath | Unlock devastating area attacks. Cleave through multiple enemies at once. |
| str-4   | B (Utility) | Unyielding Champion | Cannot be stunned while above 50% health. Stand firm against all odds. |

**Class Mappings:** Warrior (Might), Mage (Fire), Rogue (Lethality)

---

## Intellect Branch (INT)

| Node ID | Choice | Name | Description |
|---------|--------|------|-------------|
| int-2   | A (Power)   | Arcane Insight | Spell damage increased by 12%. Your magic burns brighter and strikes true. |
| int-2   | B (Utility) | Mana Efficiency | Reduce mana costs by 8%. Cast more spells before exhaustion. |
| int-3   | A (Power)   | Spell Mastery | Spells have 15% chance to cost no mana. Channel magic with supernatural ease. |
| int-3   | B (Utility) | Focused Mind | Reduce spell cast times by 10%. Strike before your enemies can react. |
| int-4   | A (Power)   | Archmage's Power | Unlock dual-casting abilities. Weave two spells simultaneously. |
| int-4   | B (Utility) | Astral Barrier | Absorb 20% of magic damage as mana. Turn enemy spells into fuel. |

**Class Mappings:** Warrior (Arms), Mage (Ice), Rogue (Subtlety)

---

## Dexterity Branch (DEX)

| Node ID | Choice | Name | Description |
|---------|--------|------|-------------|
| dex-2   | A (Power)   | Swift Strikes | Attack speed increased by 12%. Land more blows in rapid succession. |
| dex-2   | B (Utility) | Evasive Maneuvers | Dodge chance increased by 8%. Dance around enemy attacks. |
| dex-3   | A (Power)   | Deadly Precision | Critical hit chance increased by 10%. Find the weak points in any armor. |
| dex-3   | B (Utility) | Fleet Footed | Movement speed increased by 15%. Outrun any threat. |
| dex-4   | A (Power)   | Shadow Dance | Unlock chain attack combos. Each hit empowers the next. |
| dex-4   | B (Utility) | Untouchable | After dodging, gain 100% dodge chance for 1 second. Become a blur. |

**Class Mappings:** Warrior (Agility), Mage (Lightning), Rogue (Acrobatics)

---

## Wisdom Branch (WIS)

| Node ID | Choice | Name | Description |
|---------|--------|------|-------------|
| wis-2   | A (Power)   | Ancient Knowledge | All skill effects increased by 10%. Master every technique. |
| wis-2   | B (Utility) | Tactical Awareness | Cooldown reduction increased by 8%. React faster to changing battles. |
| wis-3   | A (Power)   | Sage's Blessing | Health and mana regeneration increased by 15%. Recover swiftly between fights. |
| wis-3   | B (Utility) | Strategic Mind | Debuff durations on enemies increased by 20%. Prolong their suffering. |
| wis-4   | A (Power)   | Enlightened Master | Unlock meditation abilities. Restore resources rapidly out of combat. |
| wis-4   | B (Utility) | Prescient Defense | Gain brief immunity after taking a killing blow. Cheat death once per battle. |

**Class Mappings:** Warrior (Tactics), Mage (Arcane), Rogue (Deception)

---

## Presence Branch (PRE)

| Node ID | Choice | Name | Description |
|---------|--------|------|-------------|
| pre-2   | A (Power)   | Commanding Aura | Nearby allies deal 8% more damage. Your presence inspires greatness. |
| pre-2   | B (Utility) | Intimidating Presence | Enemies deal 5% less damage to you. Fear weakens their resolve. |
| pre-3   | A (Power)   | Rally Cry | Activated abilities affect nearby allies. Share your power with friends. |
| pre-3   | B (Utility) | Unshakeable Will | Resistance to fear and mind control increased by 50%. Your mind is fortress. |
| pre-4   | A (Power)   | Legendary Presence | Unlock war cry abilities. Buff allies and debuff enemies in a massive radius. |
| pre-4   | B (Utility) | Aura of Protection | Nearby allies take 15% reduced damage. Shield those who follow you. |

**Class Mappings:** Warrior (Command), Mage (Shadow), Rogue (Precision)

---

## Toughness Branch (TOU)

| Node ID | Choice | Name | Description |
|---------|--------|------|-------------|
| tou-2   | A (Power)   | Iron Skin | Physical damage reduction increased by 10%. Shrug off lesser blows. |
| tou-2   | B (Utility) | Quick Recovery | Health regeneration increased by 15%. Wounds close faster. |
| tou-3   | A (Power)   | Stalwart Defense | Maximum health increased by 12%. A larger pool to draw from. |
| tou-3   | B (Utility) | Resilient Body | Reduce duration of debuffs on you by 25%. Shake off afflictions. |
| tou-4   | A (Power)   | Indomitable | Unlock last stand abilities. Become stronger as health decreases. |
| tou-4   | B (Utility) | Phoenix Spirit | Once per battle, automatically heal 30% health when near death. |

**Class Mappings:** Warrior (Fortitude), Mage (Nature), Rogue (Survival)

---

## Node Cost Reference

| Tier | Cost | Has Custom Descriptions |
|------|------|------------------------|
| 1    | 1    | No (generic)           |
| 1.5  | 1    | No (gateway nodes)     |
| 2    | 2    | Yes                    |
| 3    | 2    | Yes                    |
| 3.1  | 1    | No (hybrid nodes)      |
| 4    | 3    | Yes                    |

---

## Writing Good Descriptions

- **Power choices (A)**: Focus on offensive capabilities, damage increases, or powerful new abilities
- **Utility choices (B)**: Focus on defensive benefits, resource management, or quality-of-life improvements
- **Keep descriptions concise**: One effect statement + one flavor sentence
- **Use evocative language**: "Devastate foes", "Dance around attacks", "Cheat death"
