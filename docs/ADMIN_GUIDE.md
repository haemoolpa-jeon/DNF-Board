# Admin Controls Guide

## 🎛️ Admin Panel Overview

The admin panel (right side) provides complete control over the game.

## 🎲 Dice Controls

### Manual Dice Roll
1. Enter number (1-6) in input field
2. Click "Roll" button
3. Player moves that many spaces

### Auto Dice Roll
- Click "Roll" without entering number
- Random dice roll (1-6)

## 👥 Player Controls

### Lap Adjustment
- **Player 1/2 Lap Controls**
- Click **+** to increase lap
- Click **−** to decrease lap
- Current lap shown in center

### Turn Management
- Current turn shown at top
- Automatically switches after move
- Can be controlled via test panel

## 🎁 Inventory Manager

### Add Items
1. **Select Player**: Choose Player 1 or 2
2. **Select Item**: Choose from dropdown
3. **Set Quantity**: Enter amount (1-99)
4. **Click Add**: Item added to inventory

### Remove Items
1. Select player and item
2. Enter quantity to remove
3. Click "Remove"
4. Confirms if successful

### Clear Inventory
1. Select player
2. Click "Clear All"
3. Confirm in dialog
4. All items removed

### View Inventory
- **View P1**: Shows Player 1's full inventory
- **View P2**: Shows Player 2's full inventory
- Popup displays all items with quantities

## 🎴 Card Deck Management

### Deck Status Display
Shows remaining cards for each deck:
- **Golden**: 31 cards total
- **Mission**: 42 cards total
- **Penalty**: 28 cards total

### Status Colors
- **Normal**: Green/white numbers
- **Low Warning**: Red + pulsing (<5 cards)
- **Empty**: 0 (auto-reshuffle on next draw)

### Manual Reshuffle
1. Click reshuffle button for desired deck
2. Confirm action
3. Deck resets with all cards
4. Status updates immediately

## 🎮 Game Controls

### Undo Button
- Reverts last move
- Restores previous position
- One-level undo only

### Reset Button
- Resets entire game
- Confirms before resetting
- Returns to initial state

## 🔊 Audio Controls

### Mute Toggle
- Click speaker icon
- Toggles all game audio
- Icon changes when muted

### Volume Slider
- Drag slider (0-100)
- Adjusts all audio volume
- Changes apply immediately

## 💬 Speech Bubbles

### Toggle Notifications
- **Turn On**: Shows indicators on tiles
  - Green ? on mission tiles
  - Red ! on penalty tiles
- **Turn Off**: Hides all indicators

## 🧪 Test Mode

### Test Panel
- Click "Show Test Panel" to expand
- Test all game features
- Organized by category

### Test Categories

**Regular Tiles**:
- Mission, Golden, Penalty
- Move Forward/Backward

**Special Corner Tiles**:
- Danjin Pot, Abyss, Reset, Luck

**Golden Card Rewards**:
- Move to Tile, Bonus Dice
- Penalty Immunity, Opponent Back

**Penalties**:
- Skip Turn, Random Penalty

**Player Controls**:
- Teleport, Switch Player, Add Lap

**Visual Effects**:
- Vortex animations, Screen flashes
- Win screen

## 📊 Monitoring

### Real-Time Updates

**Deck Status**: Updates every 5 seconds
**Inventory**: Updates immediately
**Player Info**: Updates after each move

### Console Logging

Open browser console (F12) to see:
- Card draws
- Inventory changes
- Game events
- Error messages

## 🎯 Best Practices

### For Testing
1. Use test panel for quick testing
2. Monitor console for errors
3. Check deck status regularly
4. Verify inventory updates

### For Live Games
1. Keep deck status visible
2. Reshuffle before running out
3. Use undo sparingly
4. Monitor both inventories

### For Troubleshooting
1. Check console first
2. Try refresh (Ctrl+F5)
3. Verify deck counts
4. Test with admin controls

## 🔧 Advanced Features

### Manual Item Management
- Add items for testing
- Remove items if needed
- Clear for fresh start
- View to verify

### Deck Control
- Reshuffle anytime
- Monitor status
- Prevent empty decks
- Test card drawing

### Player Manipulation
- Adjust laps manually
- Teleport players
- Switch turns
- Test win conditions

## 🐛 Troubleshooting

### Admin Panel Not Responding
- Refresh page
- Check browser console
- Verify JavaScript loaded

### Inventory Not Updating
- Check console for errors
- Try manual add/remove
- Refresh page

### Deck Status Wrong
- Wait 5 seconds for update
- Click reshuffle to reset
- Check console for errors

---

**Related**: [User Guide](USER_GUIDE.md) | [Testing Guide](TESTING.md) | [Troubleshooting](TROUBLESHOOTING.md)
