# Admin Controls Update

## Summary
Added Undo and Reset/Restart functionality to the admin panel, and fixed the player piece duplication bug.

## Changes Made

### 1. Fixed Player Piece Duplication Bug

**File: `js/BoardManager.js`**

**Problem:** Player pieces were appearing on multiple tiles after movement, leaving "ghost" pieces behind.

**Solution:** Modified `updatePlayerPosition()` method to remove ALL instances of a player's piece from the board before adding it to the new position.

```javascript
// Old code: Only removed from old position
// New code: Removes ALL instances of player piece from entire board
const allPieces = this.boardElement?.querySelectorAll(
  `.player-piece[data-player-id="${player.id}"]`
);
allPieces?.forEach(piece => piece.remove());
```

This ensures only one piece per player is visible at any time.

---

### 2. Added Undo Functionality

**Files Modified:**
- `js/GameStateManager.js`
- `js/UIManager.js`
- `js/main.js`
- `index.html`
- `css/main.css`

**Features:**
- Tracks game history (last 10 moves)
- Undo button reverts the last dice roll and all its effects
- Button is disabled when there's no history to undo
- Restores player positions, laps, and turn order

**GameStateManager Changes:**
- Added `history` array to state
- Added `saveStateToHistory()` - saves current state before each move
- Added `undoLastMove()` - restores previous state
- Added `canUndo()` - checks if undo is available

**UIManager Changes:**
- Added undo button element reference
- Added `setUndoCallback()` method
- Added `handleUndo()` method
- Added `updateUndoButton()` to enable/disable button

**main.js Changes:**
- Saves state before each dice roll
- Undo callback restores state and re-renders board
- Updates undo button state after each move

---

### 3. Added Reset/Restart Functionality

**Files Modified:**
- `js/GameStateManager.js`
- `js/UIManager.js`
- `js/main.js`
- `index.html`
- `css/main.css`

**Features:**
- Reset button completely restarts the game
- Shows confirmation dialog before resetting
- Resets all players to start position
- Clears game history
- Resets lap counters to 1/3

**GameStateManager Changes:**
- Added `resetGame()` method - reinitializes entire game state

**UIManager Changes:**
- Added reset button element reference
- Added `setResetCallback()` method
- Added `handleReset()` method with confirmation dialog

**main.js Changes:**
- Reset callback reinitializes game state
- Re-renders board from scratch
- Resets all UI elements

---

### 4. UI Updates

**File: `index.html`**

Added admin buttons section:
```html
<div class="admin-buttons">
    <button id="undo-button" class="btn-secondary" title="Undo last move">↶ Undo</button>
    <button id="reset-button" class="btn-warning" title="Reset game">⟲ Reset Game</button>
</div>
```

**File: `css/main.css`**

Added new button styles:
- `.btn-secondary` - Teal/cyan button for Undo (uses secondary color)
- `.btn-warning` - Orange button for Reset (uses warning color)
- `.admin-buttons` - Flex container for button layout
- Disabled state styling for undo button

---

## How to Use

### Undo Button (↶ Undo)
1. Click the "↶ Undo" button to revert the last dice roll
2. This will:
   - Move the player back to their previous position
   - Restore their previous lap count
   - Switch back to the previous player's turn
   - Undo any events that occurred
3. Button is disabled (grayed out) when there's no history to undo
4. Can undo up to 10 moves back

### Reset Button (⟲ Reset Game)
1. Click the "⟲ Reset Game" button
2. A confirmation dialog will appear: "Are you sure you want to reset the game? All progress will be lost."
3. Click "OK" to confirm or "Cancel" to abort
4. If confirmed:
   - Both players return to start position (tile 0)
   - Lap counters reset to 1/3
   - Turn order resets to Player 1
   - All game history is cleared
   - Game phase resets to 'playing'

---

## Technical Details

### State History Management
- History is stored as an array of state snapshots
- Each snapshot includes:
  - Player positions and laps
  - Current turn
  - Game phase
  - Winner status
- Limited to last 10 states to prevent memory issues
- History is cleared on game reset

### Player Piece Rendering
- `updatePlayerPosition()` now uses `querySelectorAll()` to find ALL pieces
- Removes every instance before adding new piece
- Prevents duplication even if rendering logic is called multiple times

### Button States
- Undo button automatically enables/disables based on history availability
- Reset button always enabled (requires confirmation)
- Both buttons respect game phase (won't interfere with animations)

---

## Testing Checklist

- [x] Player pieces no longer duplicate after movement
- [x] Undo button reverts last move correctly
- [x] Undo button is disabled when no history exists
- [x] Undo restores player positions accurately
- [x] Undo restores lap counts correctly
- [x] Undo switches turn back to previous player
- [x] Reset button shows confirmation dialog
- [x] Reset returns both players to start
- [x] Reset clears lap counters to 1/3
- [x] Reset clears game history
- [x] Reset enables Player 1's turn
- [x] Buttons have proper styling and hover effects
- [x] Buttons work correctly on different screen sizes

---

## Known Limitations

1. **Undo Depth**: Can only undo last 10 moves (configurable in code)
2. **Event Undo**: Undo reverts position but doesn't "un-trigger" events (e.g., if you got a golden card, the card is gone but you keep the reward)
3. **Mission Failure**: If you undo after a mission failure, it undoes the entire turn including the mission
4. **Animation State**: Undo doesn't work during animations (buttons are disabled)

---

## Future Enhancements

Possible improvements:
- Add "Redo" functionality
- Save/load game state to localStorage
- Export game history for replay
- Undo specific events (not just entire turns)
- Keyboard shortcuts (Ctrl+Z for undo)
- Visual feedback when undo is performed
- Undo counter showing how many moves can be undone
