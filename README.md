# 🎮 Dungeon Fighter Board Game

A web-based board game designed for streaming and live gameplay with 2 players racing through a dungeon-themed board.

---

## 🚀 Quick Start

1. **Open**: Double-click `dist/index.html` in your web browser
2. **Wait**: Game loads automatically
3. **Play**: Enter dice rolls and manage the game via admin panel

**For detailed instructions**: See [Quick Reference Guide](docs/guides/QUICK-REFERENCE.md)

---

## ✨ Features

### Game Mechanics
- 🎲 **24-tile rectangular board** with special corner tiles
- 👥 **2-player racing game** - first to complete 3 laps wins
- 🎴 **Golden Cards** - powerful random rewards
- 📜 **Missions** - complete challenges or move back
- 💀 **Penalties** - fun consequences for landing on penalty tiles
- 🏺 **Special Tiles** - Danjin's Pot, Abyss, Reset, Mysterious Luck

### Admin Features
- 🎮 **Dice roll management** with validation
- ↶ **Undo system** - revert up to 10 moves
- 🔄 **Manual lap adjustment** - fix issues on the fly
- 🛡️ **Buff tracking** - visual indicators for player bonuses
- 🔊 **Audio controls** - mute and volume adjustment
- ⟲ **Game reset** - start fresh anytime

### Technical Features
- 📝 **External text management** - edit missions/penalties without code
- 🎨 **Smooth animations** - professional movement and effects
- 🔊 **Sound effects** - immersive audio feedback
- 📱 **Responsive design** - works on various screen sizes
- 🎯 **No dependencies** - pure vanilla JavaScript

---

## 📚 Documentation

### 🎯 For Admins/Players
- **[Quick Reference](docs/guides/QUICK-REFERENCE.md)** - Get started in 60 seconds
- **[Admin Controls Guide](docs/guides/ADMIN-CONTROLS.md)** - Complete control reference
- **[Golden Cards System](docs/features/GOLDEN-CARDS.md)** - All rewards explained

### ✏️ For Content Editors
- **[Text Management](docs/features/TEXT-MANAGEMENT.md)** - Edit missions, penalties, and UI text
- **[Manual Lap Control](docs/features/MANUAL-LAP-CONTROL.md)** - Adjust lap counts manually

### 🔧 For Developers
- **[Bug Fixes Summary](docs/bug-fixes/BUG-FIXES-SUMMARY.md)** - All bugs fixed
- **[Comprehensive Bug Report](docs/bug-fixes/COMPREHENSIVE-BUG-REPORT.md)** - Detailed analysis
- **[Documentation Index](docs/README.md)** - Full documentation structure

---

## 🎯 Game Overview

### Board Layout
```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  0  │  1  │  2  │  3  │  4  │  5  │  6  │  Danjin → Abyss
│ 🏺  │     │ 📜  │ 🎴  │ 💀  │ 📜  │ 🌀  │
├─────┼─────┴─────┴─────┴─────┴─────┼─────┤
│ 23  │                             │  7  │
│     │      Game Board             │ ⬆️  │
├─────┤      (Center Area)          ├─────┤
│ 22  │                             │  8  │
│ 💀  │                             │     │
├─────┤                             ├─────┤
│ 21  │                             │  9  │
│ 🎴  │                             │ 🎴  │
├─────┤                             ├─────┤
│ 20  │                             │ 10  │
│ 📜  │                             │ 💀  │
├─────┤                             ├─────┤
│ 19  │                             │ 11  │
│ ⬆️  │                             │ 📜  │
├─────┼─────┬─────┬─────┬─────┬─────┼─────┤
│ 18  │ 17  │ 16  │ 15  │ 14  │ 13  │ 12  │  Luck ← Reset
│ ✨  │ 📜  │ 💀  │ 🎴  │ 📜  │ ⬇️  │ ⏰  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┘
```

### Tile Types
- 🏺 **Danjin's Pot** - Choose from 3 pots for random outcome
- 🌀 **Abyss** - Teleport to any tile
- ⏰ **Reset** - Return to start
- ✨ **Mysterious Luck** - Get 2 golden cards
- 🎴 **Golden Card** - Random powerful reward
- 📜 **Mission** - Complete challenge or move back
- 💀 **Penalty** - Perform penalty action
- ⬆️ **Move Forward** - Advance extra tiles
- ⬇️ **Move Backward** - Move back tiles

---

## 🎴 Golden Card Rewards

1. **보너스 주사위** - Roll dice again (keep turn)
2. **벌칙 면제** - Immunity to next penalty
3. **원하는 칸으로 이동** - Teleport to any tile
4. **상대방 한 칸 뒤로** - Move opponent back 1 tile
5. **미션 성공 자동** - Auto-succeed next mission
6. **2칸 앞으로** - Move forward 2 tiles

---

## 🎮 How to Play

### Setup
1. Two players start at position 0 (Danjin's Pot)
2. Player 1 goes first
3. Goal: Complete 3 laps and cross the finish line

### Turn Flow
1. Admin enters dice roll (1-6)
2. Player moves that many tiles
3. Tile event triggers (if any)
4. Turn switches to other player (unless bonus dice)

### Winning
- Complete lap 3
- Cross the finish line (position 0)
- Win screen appears with fireworks!

---

## 🔧 Technical Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - No frameworks

### Architecture
- **Modular Design** - Separate manager classes
- **Event-Driven** - Clean event handling
- **State Management** - Centralized game state
- **Asset Loading** - Preload images and audio

### Key Classes
- `GameStateManager` - Game state and logic
- `BoardManager` - Board rendering and layout
- `MovementController` - Player movement and animation
- `EventHandler` - Tile events and popups
- `UIManager` - UI controls and updates
- `AudioManager` - Sound effects and music
- `TextManager` - External text loading

---

## 📂 Project Structure

```
Simple Board/
├── index.html              # Main game file
├── README.md              # This file
├── css/                   # Stylesheets
│   ├── main.css          # Main styles
│   ├── board.css         # Board styles
│   ├── animations.css    # Animation styles
│   └── popups.css        # Popup styles
├── js/                    # JavaScript files
│   ├── main.js           # Entry point
│   ├── config.js         # Configuration
│   ├── GameStateManager.js
│   ├── BoardManager.js
│   ├── MovementController.js
│   ├── EventHandler.js
│   ├── UIManager.js
│   ├── AudioManager.js
│   ├── TextManager.js
│   └── AnimationController.js
├── data/                  # Game data
│   └── game-texts.json   # Editable game text
├── assets/               # Game assets
│   ├── images/          # Tile and player images
│   └── audio/           # Sound effects and music
└── docs/                # Documentation
    ├── README.md        # Documentation index
    ├── bug-fixes/       # Bug fix documentation
    ├── features/        # Feature documentation
    └── guides/          # User guides
```

---

## ✏️ Customization

### Edit Game Text
1. Open `data/game-texts.json`
2. Edit missions, penalties, or UI text
3. Save file
4. Refresh game (Ctrl+F5)

**See**: [Text Management Guide](docs/features/TEXT-MANAGEMENT.md)

### Adjust Game Settings
1. Open `js/config.js`
2. Modify `BOARD_CONFIG` or `AUDIO_CONFIG`
3. Save and refresh

---

## 🐛 Bug Fixes

This version includes fixes for:
- ✅ Bonus dice logic issues
- ✅ Double popup problems
- ✅ Memory leaks
- ✅ Race conditions
- ✅ Position validation
- ✅ Lap counter display
- ✅ Mission failure UX
- ✅ Penalty immunity system

**See**: [Bug Fixes Summary](docs/bug-fixes/BUG-FIXES-SUMMARY.md)

---

## 🎯 Recent Updates (v1.2.0)

### New Features
- ✨ Manual lap adjustment controls
- 🛡️ Working penalty immunity system
- 🎯 Improved mission failure UX
- ✅ Position validation
- 🔒 Memory leak prevention

### Bug Fixes
- Fixed bonus dice timing issues
- Removed duplicate popups
- Fixed lap counter display
- Improved error handling
- Enhanced state management

---

## 🧪 Testing

### Quick Test
1. Open game in browser
2. Enter dice value: 3
3. Click Roll
4. Verify player moves 3 tiles
5. Check tile event triggers

### Full Test
See testing checklists in:
- [Bug Fixes Summary](docs/bug-fixes/BUG-FIXES-SUMMARY.md)
- [Golden Cards Guide](docs/features/GOLDEN-CARDS.md)

---

## 📊 Game Statistics

- **Board Size**: 24 tiles (7×7 grid, border only)
- **Players**: 2
- **Laps to Win**: 3
- **Dice Range**: 1-6
- **Golden Card Tiles**: 4
- **Mission Tiles**: 6
- **Penalty Tiles**: 4
- **Move Tiles**: 4
- **Special Corner Tiles**: 4

---

## 🎓 Learning Resources

### For New Admins
1. [Quick Reference](docs/guides/QUICK-REFERENCE.md) - 5 min read
2. [Admin Controls](docs/guides/ADMIN-CONTROLS.md) - 10 min read
3. Practice with test game

### For Content Editors
1. [Text Management](docs/features/TEXT-MANAGEMENT.md)
2. Edit `data/game-texts.json`
3. Test changes in game

### For Developers
1. Review code structure
2. Read [Bug Fixes](docs/bug-fixes/BUG-FIXES-SUMMARY.md)
3. Check console logs during gameplay

---

## 💡 Tips & Tricks

### For Smooth Gameplay
- Keep dice input focused
- Use Enter key for faster rolls
- Wait for animations to complete
- Use undo for mistakes

### For Streaming
- Adjust audio volume before starting
- Position browser window for capture
- Test all features before going live
- Have backup plan (refresh/reset)

### For Troubleshooting
- Check browser console (F12)
- Hard refresh to clear cache (Ctrl+F5)
- Use undo for small issues
- Use reset for major problems

---

## 🔗 Quick Links

- [Quick Start Guide](docs/guides/QUICK-REFERENCE.md)
- [Admin Controls](docs/guides/ADMIN-CONTROLS.md)
- [Golden Cards](docs/features/GOLDEN-CARDS.md)
- [Text Management](docs/features/TEXT-MANAGEMENT.md)
- [Bug Fixes](docs/bug-fixes/BUG-FIXES-SUMMARY.md)
- [Full Documentation](docs/README.md)

---

## 📞 Support

### Common Issues
- **Game won't load**: Check console for errors
- **Text not updating**: Hard refresh (Ctrl+F5)
- **Audio not working**: Check mute toggle and volume
- **Dice won't submit**: Wait for animations

### Debug Mode
Press **F12** to open browser console for detailed logs.

---

## 📝 Version History

### v1.2.0 (2025-10-29)
- Added manual lap adjustment
- Fixed 10 critical and important bugs
- Improved penalty immunity system
- Enhanced mission failure UX
- Added comprehensive documentation

### v1.1.0 (Previous)
- Fixed double golden card bug
- Improved bonus dice system
- Added error handling
- Enhanced event management

### v1.0.0 (Initial)
- Initial release
- Core gameplay mechanics
- All tile types implemented
- Admin controls

---

## 🎮 Ready to Play!

Open `index.html` in your browser and start playing!

For help, see the [Quick Reference Guide](docs/guides/QUICK-REFERENCE.md).

---

**Last Updated**: 2025-10-29  
**Version**: 1.2.0  
**Status**: Production Ready 🚀
