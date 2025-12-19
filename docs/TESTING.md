# Test Mode Guide 🧪

## Overview

A comprehensive testing panel has been added to help you test all tile types, events, and game features without having to play through the game.

---

## 🎯 How to Access

1. **Open the game** (`index.html`)
2. **Look at Admin Controls** panel (right side)
3. **Scroll down** to find "🧪 Test Mode" section
4. **Click "Show Test Panel"** button
5. Test panel will expand with all available tests

---

## 📋 Available Tests

### 1. Regular Tiles

| Button | Test | Description |
|--------|------|-------------|
| ❓ Mission | Mission event | Triggers mission popup with success/failure |
| ✨ Golden Card | Golden card event | Random golden card reward |
| 💀 Penalty | Penalty event | Random penalty with red flash |
| ➡️ Move Forward | Move tile (forward) | Move 3 tiles forward |
| ⬅️ Move Backward | Move tile (backward) | Move 2 tiles backward |

### 2. Special Corner Tiles

| Button | Test | Description |
|--------|------|-------------|
| 🏺 Danjin Pot | Danjin's pot event | Choose from 3 pots |
| 🌀 Abyss | Abyss teleport | Select any tile to teleport |
| ⏪ Reset | Reset to start | Return to position 0 |
| 🍀 Luck | Luck event | Double golden card |

### 3. Golden Card Rewards

| Button | Test | Description |
|--------|------|-------------|
| 🎯 Move to Tile | Teleport reward | Select tile to move to (yellow text) |
| 🎲 Bonus Dice | Bonus dice reward | Get extra dice roll |
| 🛡️ Penalty Immunity | Immunity reward | Next penalty is blocked |
| ⬅️ Opponent Back | Opponent penalty | Move opponent back 1 tile |

### 4. Penalties

| Button | Test | Description |
|--------|------|-------------|
| ⏭️ Skip Turn | Skip turn penalty | Sets skip flag - try rolling dice! |
| 🎲 Random Penalty | Random penalty | Triggers random penalty event |

### 5. Player Controls

| Button | Test | Description |
|--------|------|-------------|
| 📍 Teleport to Position | Manual teleport | Enter position 0-23 |
| 🔄 Switch Player | Change turn | Switch to other player |
| ➕ Add Lap | Increase lap | Add 1 lap to current player |

### 6. Visual Effects

| Button | Test | Description |
|--------|------|-------------|
| 🌀 Abyss Vortex | Purple vortex | Test abyss animation |
| 🔵 Reset Vortex | Blue vortex | Test reset animation |
| 🔴 Red Flash | Red flash | Test penalty flash effect |
| 🟡 Gold Flash | Gold flash | Test golden flash effect |

---

## 🎮 Usage Examples

### Test Mission Event
1. Click "❓ Mission"
2. Mission popup appears
3. Click "Success" or "Failure"
4. See result

### Test Skip Turn Penalty
1. Click "⏭️ Skip Turn"
2. Alert confirms skip is set
3. Try rolling dice
4. Turn is skipped automatically

### Test Abyss Teleport
1. Click "🌀 Abyss"
2. Purple vortex animation plays
3. Overlay appears: "어비스! 이동할 타일을 선택하세요"
4. Click any tile
5. Player teleports

### Test Golden Card Move
1. Click "🎯 Move to Tile"
2. Overlay appears: "✨ 황금 카드! 이동할 타일을 선택하세요 ✨" (yellow)
3. Click any tile
4. Player moves to that tile

### Test Visual Effects
1. Click any visual effect button
2. Animation plays on the board
3. No game state changes

---

## 💡 Tips

### Testing Workflow
1. **Start with visual effects** - Make sure animations work
2. **Test regular tiles** - Check all tile types
3. **Test special tiles** - Verify corner events
4. **Test golden rewards** - Check all reward types
5. **Test penalties** - Verify penalty system
6. **Test player controls** - Check game state changes

### Debugging
- **Open browser console** (F12) to see detailed logs
- Each test logs what it's doing
- Check for errors or warnings
- Use "Teleport to Position" to quickly move around

### Quick Testing
- Use "Switch Player" to test both players
- Use "Add Lap" to test lap system
- Use "Teleport" to test specific positions
- Visual effects don't affect game state

---

## 🔍 What Each Test Does

### Mission Test
```javascript
// Triggers mission event
- Shows mission popup
- Player chooses success/failure
- Updates game state accordingly
```

### Golden Card Test
```javascript
// Triggers golden card event
- Randomly selects reward
- Shows golden card popup
- Applies reward effect
```

### Penalty Test
```javascript
// Triggers penalty event
- Red flash animation
- Shows penalty popup
- May set skip turn flag
```

### Abyss Test
```javascript
// Triggers abyss event
- Purple vortex animation
- Tile selector overlay (purple text)
- Teleports to selected tile
- Triggers destination tile event
```

### Golden Move Test
```javascript
// Directly applies "move to tile" reward
- Tile selector overlay (yellow text)
- Teleports to selected tile
- Triggers destination tile event
```

### Skip Turn Test
```javascript
// Sets skip turn flag
- Player will skip next dice roll
- Flag is cleared after skip
- Turn switches automatically
```

---

## 🎨 Visual Differences

### Abyss vs Golden Card Tile Selection

**Abyss:**
- Purple text: "🌀 어비스! 이동할 타일을 선택하세요 🌀"
- Purple glow effect
- Triggered by landing on Abyss tile

**Golden Card:**
- Yellow text: "✨ 황금 카드! 이동할 타일을 선택하세요 ✨"
- Golden glow effect
- Triggered by golden card reward

---

## 📊 Test Panel Features

### Collapsible
- Click "Show Test Panel" to expand
- Click "Hide Test Panel" to collapse
- State persists during session

### Scrollable
- Max height: 400px
- Scroll to see all tests
- Organized by category

### Color Coded
- Purple theme for test mode
- Hover effects on buttons
- Visual feedback on click

---

## 🚀 Advanced Usage

### Testing Specific Scenarios

**Test "Skip Turn" Penalty:**
1. Click "⏭️ Skip Turn"
2. Enter dice value
3. Click "Roll"
4. Turn is skipped
5. Message appears
6. Next player's turn

**Test Golden Card Immunity:**
1. Click "🛡️ Penalty Immunity"
2. Click "💀 Penalty"
3. Immunity message appears
4. Penalty is blocked

**Test Bonus Dice:**
1. Click "🎲 Bonus Dice"
2. Roll dice normally
3. After landing, turn doesn't switch
4. Can roll again

---

## 📁 Files Added

1. **js/TestManager.js** - Test manager class
2. **css/main.css** - Test panel styles (added)
3. **index.html** - TestManager script included
4. **js/main.js** - TestManager initialization

---

## ✨ Benefits

- ✅ Test all features without playing
- ✅ Quick debugging and verification
- ✅ Visual effect testing
- ✅ Game state manipulation
- ✅ No need to play through entire game
- ✅ Instant access to any event
- ✅ Perfect for development and QA

---

## 🎉 Result

You now have a comprehensive testing panel that lets you:
- Test every tile type instantly
- Verify all animations and effects
- Check game state changes
- Debug issues quickly
- Demonstrate features easily

Perfect for development, testing, and showcasing the game! 🧪
