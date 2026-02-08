# Skill Tree Glossary

This document defines the standard terminology for the elements within the Skill Tree application.

## Core Elements

### 1. Class Node (Center)
*   **Code ID:** `class`
*   **Depth:** `0`
*   **Description:** The starting point of the tree. The player begins here with their base class. When 10 skill points are spent, the player can select a subclass.
*   **Visuals:** Largest node (200% Scale).
*   **Subclass Options:** At 10 skill points spent, three subclass choices become available:
    - `subclass-1` (Power) - Orange, lightning icon
    - `subclass-2` (Wisdom) - Purple, crystal ball icon
    - `subclass-3` (Balance) - Blue, scales icon

### 2. Talents (Inner Circle)
*   **Code ID:** `talent-1` to `talent-6`
*   **Depth:** `0.5`
*   **Description:** The 6 nodes orbiting the Class Node. These represent fundamental talents that cost Talent Points (not Skill Points) to unlock.
*   **Visibility:** Hidden until a subclass is chosen. Once a subclass is selected, talents become visible.
*   **Cost:** 1 Talent Point each
*   **Location:** Positioned in the gaps between the main branch starts at 100px from center.
*   **Visuals:** Medium-Large (95% Scale). Icons match the selected subclass theme.
*   **Talent Names:**
    - `talent-1`: Swift Strike
    - `talent-2`: Arcane Ward
    - `talent-3`: Shadow Step
    - `talent-4`: Battle Cry
    - `talent-5`: Mana Surge
    - `talent-6`: Iron Will
*   **Choices:** Each talent has 3 variants, but only ONE is shown based on the selected subclass:
    - Power subclass: Shows the "Power" variant (e.g., `talent-1-power`)
    - Wisdom subclass: Shows the "Wisdom" variant (e.g., `talent-1-wisdom`)
    - Balance subclass: Shows the "Balance" variant (e.g., `talent-1-balance`)

## Currency System

### Skill Points
*   **Maximum:** 20 (editable)
*   **Usage:** Spent on Branch Nodes, Gateway Nodes, and Hybrid Nodes.
*   **Display:** Shown as `spent/max` in the bottom-right stats panel.
*   **Random Assign:** A dice button allows randomly assigning all skill points.

### Talent Points
*   **Maximum:** 3
*   **Unlock Thresholds:**
    - 1st Talent Point: Earned when 10 Skill Points are spent
    - 2nd Talent Point: Earned when 15 Skill Points are spent
    - 3rd Talent Point: Earned when 20 Skill Points are spent
*   **Requirement:** A subclass must be chosen before talent points can be spent.
*   **Usage:** Spent exclusively on Talent nodes (inner circle).
*   **Display:** Shown as `spent/available` in the stats panel below Skill Points.

## Branch Elements

### 3. Prime Branches
The 6 main paths radiating from the center:
*   **Strength** (Orange/Red)
*   **Intellect** (Cyan)
*   **Dexterity** (Green)
*   **Wisdom** (Pink)
*   **Presence** (Purple)
*   **Toughness** (Yellow)

### 4. Branch Nodes (Tier 1 - Tier 4)
*   **Code ID:** `[stat]-1` to `[stat]-4` (e.g., `str-1`, `int-4`)
*   **Depth:** `1.0`, `2.0`, `3.0`, `4.0`
*   **Description:** The primary progression nodes along a branch.
*   **Visuals:** Standard size (100% Scale), except Tier 1 (50%) and Tier 4 (150%).

## Connector Elements

### 5. Gateway Nodes
*   **Code ID:** `[stat1]_[stat2]-1`
*   **Depth:** `1.5`
*   **Description:** Small connector nodes located between Tier 1 and Tier 2. They bridge two adjacent branches.
*   **Visuals:** Small (75% Scale).

### 6. Hybrid Nodes
*   **Code ID:** `[stat1]_[stat2]-2`
*   **Depth:** `3.1`
*   **Description:** Nodes located between Tier 3 nodes of adjacent branches. They allow cross-branch progression at higher levels.
*   **Location:** Outer ring, between branches.
*   **Visuals:** Small (75% Scale).
