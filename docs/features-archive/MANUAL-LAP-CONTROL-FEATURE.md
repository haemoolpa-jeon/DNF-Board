# Manual Lap Control Feature

## 📋 Overview

Added manual lap adjustment controls to the admin panel, allowing the game administrator to manually adjust player lap counts if needed (e.g., in case of bugs or disputes).

---

## ✨ Features

### Admin Panel Controls

Each player now has lap adjustment controls in the admin panel:

- **Player 1 Lap Controls**: `−` button, lap display, `+` button
- **Player 2 Lap Controls**: `−` button, lap display, `+` button

### Functionality

1. **Increase Lap**: Click the `+` button to increment a player's lap
2. **Decrease Lap**: Click the `−` button to decrement a player's lap
3. **Visual Feedback**: The lap value updates immediately in both:
   - Admin panel lap controls
   - Player info panel (left/right side)

### Validation

- **Minimum Lap**: Cannot go below lap 1 (minus button disabled)
- **Maximum Lap**: Cannot exceed configured lapsToWin (3 by default, plus button disabled)
- **Real-time Updates**: All displays update immediately when lap is adjusted

---

## 🎨 UI Design

### Location
The lap controls are positioned in the admin panel (right side), between the "Current Turn" indicator and "Game Controls" section.

### Layout
```
┌─────────────────────────────┐
│   Lap Adjustment            │
├─────────────────────────────┤
│ Player 1:  [−] [1] [+]     │
│ Player 2:  [−] [1] [+]     │
└─────────────────────────────┘
```

### Styling
- **Background**: Dark semi-transparent rows
- **Buttons**: Teal/cyan color (secondary color)
- **Hover Effect**: Changes to red (primary color) and scales up
- **Disabled State**: Gray with reduced opacity
- **Lap Value**: Highlighted with teal background

---

## 🔧 Technical Implementation

### Files Modified

1. **index.html**
   - Added lap control HTML structure in admin panel
   - Added button elements and lap value displays

2. **css/main.css**
   - Added `.lap-controls` styles
   - Added `.lap-control-row` styles
   - Added `.btn-lap` button styles
   - Added `.lap-value` display styles

3. **js/UIManager.js**
   - Added lap control element references
   - Added event listeners for lap buttons
   - Added `adjustPlayerLap()` method
   - Added `updateLapControlDisplay()` method
   - Added `updateAllLapControls()` method
   - Updated `initialize()` to set up lap controls

4. **js/main.js**
   - Updated reset callback to reset lap controls
   - Updated dice roll callback to update lap controls after movement

---

## 📝 Usage Instructions

### For Administrators

1. **View Current Laps**: Check the lap value display in the admin panel
2. **Adjust Lap Up**: Click the `+` button next to the player's name
3. **Adjust Lap Down**: Click the `−` button next to the player's name
4. **Verify Change**: Check both the admin panel and player info panel

### When to Use

- **Bug Recovery**: If a lap increment/decrement bug occurs during gameplay
- **Manual Override**: If you need to manually adjust game state
- **Testing**: For testing win conditions or specific game states
- **Dispute Resolution**: If players disagree on lap count

### Limitations

- Cannot set lap below 1
- Cannot set lap above configured maximum (3 by default)
- Does not trigger win condition automatically (lap must be > lapsToWin)
- Changes are immediate and cannot be undone (except via undo button if available)

---

## 🎮 Integration with Game Logic

### Automatic Updates

The lap controls automatically update when:
- Game starts (initialized to lap 1)
- Player crosses finish line (lap increments)
- Player moves backward across start (lap decrements)
- Game is reset (returns to lap 1)
- Undo is used (restores previous lap)

### Manual Updates

When admin manually adjusts lap:
- Game state is updated immediately
- Player info panel updates
- Admin lap control display updates
- Button states update (enable/disable based on limits)
- Console logs the change for debugging

---

## 🔍 Code Examples

### Adjusting Lap Programmatically

```javascript
// Increase Player 1's lap by 1
uiManager.adjustPlayerLap(1, 1);

// Decrease Player 2's lap by 1
uiManager.adjustPlayerLap(2, -1);
```

### Updating Lap Display

```javascript
// Update single player
uiManager.updateLapControlDisplay(1);

// Update all players
uiManager.updateAllLapControls();
```

### Getting Current Lap

```javascript
const player1 = gameStateManager.getPlayer(1);
console.log(`Player 1 is on lap ${player1.lap}`);
```

---

## 🧪 Testing Checklist

- [ ] Click `+` button increases lap
- [ ] Click `−` button decreases lap
- [ ] Lap display updates in admin panel
- [ ] Lap display updates in player info panel
- [ ] Minus button disabled at lap 1
- [ ] Plus button disabled at max lap (3)
- [ ] Lap controls reset when game resets
- [ ] Lap controls update after player movement
- [ ] Console logs lap adjustments
- [ ] Buttons have hover effects
- [ ] Buttons have click feedback

---

## 🎯 Benefits

1. **Bug Recovery**: Quickly fix lap count issues without restarting
2. **Flexibility**: Allows manual game state management
3. **User-Friendly**: Simple, intuitive interface
4. **Safe**: Validation prevents invalid lap values
5. **Transparent**: Console logging for debugging
6. **Responsive**: Immediate visual feedback

---

## 🚀 Future Enhancements (Optional)

Potential improvements for future versions:

1. **Lap History**: Track lap adjustment history
2. **Confirmation Dialog**: Ask for confirmation before adjusting
3. **Keyboard Shortcuts**: Use keys to adjust laps quickly
4. **Lap Presets**: Quick buttons for common lap values
5. **Undo Lap Change**: Separate undo for lap adjustments
6. **Lap Change Animation**: Visual feedback when lap changes
7. **Audit Log**: Record all manual lap changes with timestamps

---

## 📊 Summary

The manual lap control feature provides administrators with a safety net for managing game state. It's designed to be:

- **Simple**: Easy to understand and use
- **Safe**: Validated to prevent errors
- **Visible**: Clear feedback on all changes
- **Integrated**: Works seamlessly with existing game logic

This feature ensures smooth gameplay even when unexpected issues occur! 🎮✨
