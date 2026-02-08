# Node Icon Reference

This file maps skill tree node IDs to ability icons from the `ability_flaticons` folder.

**Only nodes with cost >= 2 use ability icons.** 1-cost nodes (tier-1, gateway, hybrid) use rune icons.

## How to Edit

1. Find the node you want to change in the tables below
2. Update the icon filename
3. Copy your changes to `src/nodeIconMappings.ts`

## Available Icons

Icons are numbered from `001.png` to `114.png` (with some variants like `013-1.png`, `098-1.png`, etc.)

Preview all icons in: `/public/ui/ability_flaticons/`

---

## Strength Branch (STR)

| Node ID | Tier | Cost | Choice A (Power) | Choice B (Utility) |
|---------|------|------|------------------|-------------------|
| str-2   | 2    | 2    | 001.PNG          | 002.PNG           |
| str-3   | 3    | 2    | 003.png          | 004.png           |
| str-4   | 4    | 3    | 005.png          | 006.png           |

**Class Mappings:**
- Warrior: Might
- Mage: Fire
- Rogue: Lethality

---

## Intellect Branch (INT)

| Node ID | Tier | Cost | Choice A (Power) | Choice B (Utility) |
|---------|------|------|------------------|-------------------|
| int-2   | 2    | 2    | 007.png          | 008.png           |
| int-3   | 3    | 2    | 009.png          | 010.png           |
| int-4   | 4    | 3    | 011.png          | 012.png           |

**Class Mappings:**
- Warrior: Arms
- Mage: Ice
- Rogue: Subtlety

---

## Dexterity Branch (DEX)

| Node ID | Tier | Cost | Choice A (Power) | Choice B (Utility) |
|---------|------|------|------------------|-------------------|
| dex-2   | 2    | 2    | 013.png          | 014.png           |
| dex-3   | 3    | 2    | 015.png          | 016.png           |
| dex-4   | 4    | 3    | 017.png          | 018.png           |

**Class Mappings:**
- Warrior: Agility
- Mage: Lightning
- Rogue: Acrobatics

---

## Wisdom Branch (WIS)

| Node ID | Tier | Cost | Choice A (Power) | Choice B (Utility) |
|---------|------|------|------------------|-------------------|
| wis-2   | 2    | 2    | 019.png          | 020.png           |
| wis-3   | 3    | 2    | 021.png          | 022.png           |
| wis-4   | 4    | 3    | 023.png          | 024.png           |

**Class Mappings:**
- Warrior: Tactics
- Mage: Arcane
- Rogue: Deception

---

## Presence Branch (PRE)

| Node ID | Tier | Cost | Choice A (Power) | Choice B (Utility) |
|---------|------|------|------------------|-------------------|
| pre-2   | 2    | 2    | 025.png          | 026.png           |
| pre-3   | 3    | 2    | 027.png          | 028.png           |
| pre-4   | 4    | 3    | 029.png          | 030.png           |

**Class Mappings:**
- Warrior: Command
- Mage: Shadow
- Rogue: Precision

---

## Toughness Branch (TOU)

| Node ID | Tier | Cost | Choice A (Power) | Choice B (Utility) |
|---------|------|------|------------------|-------------------|
| tou-2   | 2    | 2    | 031.png          | 032.png           |
| tou-3   | 3    | 2    | 033.png          | 034.png           |
| tou-4   | 4    | 3    | 035.png          | 036.png           |

**Class Mappings:**
- Warrior: Fortitude
- Mage: Nature
- Rogue: Survival

---

## Node Cost Reference

| Tier | Cost | Icon Type |
|------|------|-----------|
| 1    | 1    | Rune      |
| 1.5  | 1    | Rune (Gateway) |
| 2    | 2    | Ability   |
| 3    | 2    | Ability   |
| 3.1  | 1    | Rune (Hybrid) |
| 4    | 3    | Ability   |

---

## Rune Mappings (1-Cost Nodes)

Runes display as **gray** when locked/available, and **yellow** when unlocked.
Each 1-cost node has a unique rune assigned. Edit these in `src/nodeIconMappings.ts`.

### Tier-1 Main Branch Nodes

| Node ID | Rune   | Meaning    |
|---------|--------|------------|
| str-1   | uruz   | Strength   |
| int-1   | ansuz  | Signals    |
| dex-1   | ehwaz  | Movement   |
| wis-1   | kano   | Opening    |
| pre-1   | algiz  | Protection |
| tou-1   | eibwaz | Defense    |

### Gateway Nodes (Tier 1.5)

| Node ID    | Rune    | Meaning      |
|------------|---------|--------------|
| str_int-1  | gebo    | Partnership  |
| int_dex-1  | dagaz   | Breakthrough |
| dex_wis-1  | sowelu  | Wholeness    |
| wis_pre-1  | perth   | Initiation   |
| pre_tou-1  | nauthiz | Constraint   |
| tou_str-1  | fehu    | Possessions  |

### Hybrid Nodes (Tier 3.1)

| Node ID    | Rune    | Meaning   |
|------------|---------|-----------|
| str_int-2  | inguz   | Fertility |
| int_dex-2  | teiwaz  | Warrior   |
| dex_wis-2  | berkana | Growth    |
| wis_pre-2  | jera    | Harvest   |
| pre_tou-2  | laguz   | Flow      |
| tou_str-2  | raido   | Journey   |

### Available Runes (Not Yet Assigned)

- odin (Unknowable)
- isa (Standstill)
- thurisa (Gateway)

---

## Unused Icons (Available for Assignment)

The following icons are not yet assigned and can be used for new nodes or replacements:

- 037.png - 114.png (77 icons available)
- Variant icons: 013-1.png, 098-1.png, 098-2.png, 098-3.png
- P-series: p_001.PNG - p_005.png
