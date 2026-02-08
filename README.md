# Skill Tree - Web-Based Talent Calculator

A beautiful, interactive skill tree system inspired by games like World of Warcraft and Path of Exile. Built with React, TypeScript, and Vite.

![Skill Tree Preview](public/firefox_SC8gz77CSq.png)

## Features

### Core Functionality
- **Interactive Node System**: Click on available nodes to unlock skills with binary choice selection
- **Web-Like Layout**: Organic skill tree with cross-connections between branches creating a web pattern
- **6 Elemental Branches**: Fire, Ice, Nature, Arcane, Shadow, and Light skill paths
- **Progressive Unlocking**: Unlock nodes sequentially as you progress through each branch

### Visual Effects
- **Hexagonal Node Design**: Distinctive hexagon-shaped skill nodes with gradient effects
- **Dynamic Glows**: Active nodes emit colored glows matching their element
- **Animated Connections**: Curved paths with particle animations flowing through active connections
- **Pulsing Available Nodes**: Visual feedback showing which nodes can be unlocked next
- **Color-Coded Elements**: Each branch has its unique color scheme

### User Interface
- **Pan & Zoom**: Click and drag to pan, scroll to zoom in/out
- **Stats Panel**: Real-time tracking of spent skill points and points per branch
- **Choice Modal**: Beautiful card-based selection interface for skill choices
- **Tooltips**: Hover over unlocked nodes to see skill details
- **Dark Fantasy Theme**: Immersive dark background with grid overlay

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Animations, gradients, and effects
- **SVG** - Connection rendering and animations

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

The application will be available at `http://localhost:5173`

## Usage

1. **Starting Point**: The center node (🧙‍♂️) is unlocked by default
2. **Unlock Nodes**: Click on any pulsing node to see available skill choices
3. **Make Choices**: Select one of two options presented in the modal
4. **Progress**: Continue unlocking connected nodes as they become available
5. **Navigate**: Pan by dragging and zoom with mouse wheel

## Project Structure

```
src/
├── components/
│   ├── SkillTree.tsx       # Main tree container with pan/zoom
│   ├── SkillNode.tsx       # Individual skill node component
│   ├── Connection.tsx      # Animated connection lines
│   ├── ChoiceModal.tsx     # Skill selection modal
│   ├── StatsPanel.tsx      # Statistics display
│   └── *.css               # Component styles
├── data.ts                 # Skill tree data generation
├── types.ts                # TypeScript interfaces
├── App.tsx                 # Root component
└── main.tsx                # Application entry point
```

## Customization

### Adding New Branches

Edit [src/data.ts](src/data.ts) to add new skill branches:

```typescript
const branches = [
  { name: 'YourBranch', color: '#hexcolor', angle: 0, icon: '🔮' },
  // ...
];
```

### Modifying Skill Choices

Update the `generateChoices` function in [src/data.ts](src/data.ts) to customize skill options.

### Styling

CSS custom properties in [src/index.css](src/index.css) control the theme:

```css
:root {
  --skill-fire: #ff4d4d;
  --skill-ice: #4da6ff;
  --node-size: 70px;
  /* ... */
}
```

## Key Features Explained

### Pan and Zoom System
The skill tree uses CSS transforms for smooth panning and zooming. Mouse events handle dragging, and wheel events control zoom level (0.5x to 2x).

### Node Status System
- **Locked**: Cannot interact (grayed out)
- **Available**: Can be unlocked (pulsing animation)
- **Unlocked**: Activated with selected skill (glowing)

### Connection Logic
Connections activate when their source node is unlocked, displaying animated particles and colored glows that match the skill element.

### Web Layout Generation
The algorithm creates a radial pattern with:
- Main branches extending from center
- Cross-connections between adjacent branches
- Cluster nodes at branch intersections
- Slight randomization for organic appearance

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires support for:
- CSS Grid
- CSS Custom Properties
- SVG animations
- ES6+ JavaScript

## Performance

The application is optimized for smooth 60 FPS rendering with:
- React memoization for expensive calculations
- CSS transforms for hardware acceleration
- Efficient SVG rendering
- Minimal re-renders using proper state management

## Future Enhancements

Potential additions:
- Save/load skill tree builds
- Reset functionality
- Keyboard navigation
- Mobile touch support optimization
- More complex skill dependencies
- Skill descriptions and effects system
- Export builds as shareable URLs

## License

This project is open source and available under the MIT License.

## Acknowledgments

Inspired by talent tree systems from:
- World of Warcraft
- Path of Exile
- Diablo series
- Various RPG games

---

Built with ❤️ using React and TypeScript
