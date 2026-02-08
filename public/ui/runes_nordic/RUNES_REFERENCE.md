# Viking Runes Reference

Sprite sheet: `Runes 32x32.png`
Dimensions: 6 columns × 8 rows (192px × 256px total)
Each rune: 32px × 32px

**NOTE:** For the skill tree UI, we use ONLY the yellow/gold runes from columns 3, 4, and 5 (rightmost 3 columns).

## Sprite Sheet Coordinates

Use `background-position: -Xpx -Ypx` where X = column × 32, Y = row × 32

---

## Yellow Runes (Columns 3-5) - Used in Skill Tree

These are the gold/yellow colored runes we use for the 1-cost nodes:

| Name | Meaning | Column | Row | Position (px) | Usage |
|------|---------|--------|-----|---------------|-------|
| ansuz | Signals | 3 | 0 | `-96px 0px` | Mage Arcane |
| teiwaz | Warrior | 4 | 0 | `-128px 0px` | Warrior Arms |
| berkana | Growth | 3 | 1 | `-96px -32px` | Mage Nature |
| jera | Harvest | 4 | 1 | `-128px -32px` | Rogue Survival |
| kano | Opening | 5 | 1 | `-160px -32px` | Warrior Tactics |
| odin | Unknowable | 3 | 2 | `-96px -64px` | Mage Shadow |
| isa | Standstill | 5 | 2 | `-160px -64px` | Mage Ice |
| inguz | Fertility | 3 | 3 | `-96px -96px` | Hybrid nodes |
| ehwaz | Movement | 4 | 3 | `-128px -96px` | Warrior Agility |
| thurisa | Gateway | 5 | 3 | `-160px -96px` | Rogue Lethality |
| gebo | Partnership | 3 | 4 | `-96px -128px` | Gateway nodes |
| uruz | Strength | 4 | 4 | `-128px -128px` | Warrior Might |
| algiz | Protection | 3 | 5 | `-96px -160px` | Warrior Command |
| dagaz | Breakthrough | 4 | 5 | `-128px -160px` | - |
| nauthiz | Constraint | 5 | 5 | `-160px -160px` | Rogue Precision |
| perth | Initiation | 3 | 6 | `-96px -192px` | Rogue Deception |
| fehu | Possessions | 4 | 6 | `-128px -192px` | Mage Fire |
| eibwaz | Defense | 5 | 6 | `-160px -192px` | Warrior Fortitude |
| sowelu | Wholeness | 3 | 7 | `-96px -224px` | Mage Lightning |
| laguz | Flow | 4 | 7 | `-128px -224px` | Rogue Subtlety |
| raido | Journey | 5 | 7 | `-160px -224px` | Rogue Acrobatics |

---

## All Runes by Number (from nordic_reference.jpg)

| # | Name | Meaning | Column | Row | Position (px) |
|---|------|---------|--------|-----|---------------|
| 1 | Mannaz | The Self | 2 | 2 | `-64px -64px` |
| 2 | Gebo | Partnership | 3 | 4 | `-96px -128px` |
| 3 | Ansuz | Signals | 1 | 0 | `-32px 0px` |
| 4 | Othila | Separation | 1 | 4 | `-32px -128px` |
| 5 | Uruz | Strength | 0 | 4 | `0px -128px` |
| 6 | Perth | Initiation | 2 | 6 | `-64px -192px` |
| 7 | Nauthiz | Constraint | 0 | 1 | `0px -32px` |
| 8 | Inguz | Fertility | 1 | 3 | `-32px -96px` |
| 9 | Eibwaz | Defense | 1 | 5 | `-32px -160px` |
| 10 | Algiz | Protection | 3 | 5 | `-96px -160px` |
| 11 | Fehu | Possessions | 0 | 0 | `0px 0px` |
| 12 | Wunjo | Joy | 0 | 2 | `0px -64px` |
| 13 | Jera | Harvest | 0 | 5 | `0px -160px` |
| 14 | Kano | Opening | 5 | 1 | `-160px -32px` |
| 15 | Teiwaz | Warrior | 2 | 0 | `-64px 0px` |
| 16 | Berkana | Growth | 2 | 4 | `-64px -128px` |
| 17 | Ehwaz | Movement | 4 | 3 | `-128px -96px` |
| 18 | Laguz | Flow | 0 | 3 | `0px -96px` |
| 19 | Hagalz | Disruption | 2 | 7 | `-64px -224px` |
| 20 | Raido | Journey | 2 | 3 | `-64px -96px` |
| 21 | Thurisa | Gateway | 5 | 3 | `-160px -96px` |
| 22 | Dagaz | Breakthrough | 4 | 5 | `-128px -160px` |
| 23 | Isa | Standstill | 5 | 2 | `-160px -64px` |
| 24 | Sowelu | Wholeness | 0 | 7 | `0px -224px` |
| 25 | Odin | Unknowable | 3 | 2 | `-96px -64px` |

---

## JavaScript Sprite Map (Yellow Runes Only)

This is the mapping used in `RuneIcon.tsx`:

```javascript
// YELLOW RUNES ONLY (columns 3, 4, 5)
const RUNES = {
    // Row 0
    ansuz:   { col: 3, row: 0, meaning: 'Signals' },
    teiwaz:  { col: 4, row: 0, meaning: 'Warrior' },
    // Row 1
    berkana: { col: 3, row: 1, meaning: 'Growth' },
    jera:    { col: 4, row: 1, meaning: 'Harvest' },
    kano:    { col: 5, row: 1, meaning: 'Opening' },
    // Row 2
    odin:    { col: 3, row: 2, meaning: 'Unknowable' },
    isa:     { col: 5, row: 2, meaning: 'Standstill' },
    // Row 3
    inguz:   { col: 3, row: 3, meaning: 'Fertility' },
    ehwaz:   { col: 4, row: 3, meaning: 'Movement' },
    thurisa: { col: 5, row: 3, meaning: 'Gateway' },
    // Row 4
    gebo:    { col: 3, row: 4, meaning: 'Partnership' },
    uruz:    { col: 4, row: 4, meaning: 'Strength' },
    // Row 5
    algiz:   { col: 3, row: 5, meaning: 'Protection' },
    dagaz:   { col: 4, row: 5, meaning: 'Breakthrough' },
    nauthiz: { col: 5, row: 5, meaning: 'Constraint' },
    // Row 6
    perth:   { col: 3, row: 6, meaning: 'Initiation' },
    fehu:    { col: 4, row: 6, meaning: 'Possessions' },
    eibwaz:  { col: 5, row: 6, meaning: 'Defense' },
    // Row 7
    sowelu:  { col: 3, row: 7, meaning: 'Wholeness' },
    laguz:   { col: 4, row: 7, meaning: 'Flow' },
    raido:   { col: 5, row: 7, meaning: 'Journey' },
};

function getRunePosition(name) {
    const rune = RUNES[name];
    const scale = size / 32; // For scaling to different sizes
    return {
        x: rune.col * 32 * scale,
        y: rune.row * 32 * scale
    };
}
```

---

## CSS Usage Example

```css
.rune-icon {
    display: inline-block;
    background-image: url('/ui/runes_nordic/Runes 32x32.png');
    background-repeat: no-repeat;
    image-rendering: auto;
}

/* For scaling, calculate proportionally:
   - backgroundSize: (6 * 32 * scale)px (8 * 32 * scale)px
   - backgroundPosition: -(col * 32 * scale)px -(row * 32 * scale)px
*/
```
