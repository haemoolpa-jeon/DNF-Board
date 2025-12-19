# Bug Fixes - Move Tile and Mission Failure

## Issues Fixed

### 1. Move Tile Display Issue ✅

**Problem:** 
- Move tile popup was showing text but the number (X) wasn't displaying correctly in the format "X칸 앞으로!" or "X칸 뒤로!"

**Root Cause:**
- The text was being constructed correctly, but the TextManager integration wasn't properly formatting the text with the number.

**Solution:**
- Updated `handleMove()` method in `EventHandler.js` to properly construct the move text with the number of steps
- Now correctly shows: "3칸 앞으로!" or "2칸 뒤로!" etc.
- Integrated with TextManager for localization support

**Code Changes:**
```javascript
// Before
const moveText = direction === 'forward' 
  ? `${steps}칸 앞으로!` 
  : `${steps}칸 뒤로!`;

// After (with TextManager support)
const forwardText = this.textManager && this.textManager.isReady()
  ? this.textManager.getUIText('moveForward')
  : '칸 앞으로!';

const backwardText = this.textManager && this.textManager.isReady()
  ? this.textManager.getUIText('moveBackward')
  : '칸 뒤로!';

const moveText = direction === 'forward' 
  ? `${steps}${forwardText}` 
  : `${steps}${backwardText}`;
```

---

### 2. Mission Failure Not Restoring Position ✅

**Problem:**
- When admin clicked "실패 ✗" button after a mission, the player's piece didn't move back to the original position (before the dice roll)
- The lap counter also didn't update correctly

**Root Cause:**
- The `restorePreviousPosition()` was being called correctly in GameStateManager
- The board display was being updated
- **BUT** the UI Manager's lap counter display was not being updated after the restoration

**Solution:**
- Added UIManager reference to EventHandler
- Updated `handleMissionFailure()` to call `uiManager.updatePlayerInfo(playerId)` after restoring position
- This ensures the lap counter display is synchronized with the actual game state

**Code Changes:**

**EventHandler.js:**
```javascript
// Added UIManager reference
constructor(..., textManager = null) {
  ...
  this.uiManager = null;
  ...
}

setUIManager(uiManager) {
  this.uiManager = uiManager;
}

// Updated handleMissionFailure
async handleMissionFailure(playerId) {
  ...
  // Restore player to previous position and lap
  this.gameState.restorePreviousPosition(playerId);
  
  // Update board display
  this.boardManager.updatePlayerPosition(player, currentPosition);
  
  // Update UI to reflect restored position and lap ← NEW
  if (this.uiManager) {
    this.uiManager.updatePlayerInfo(playerId);
  }
  ...
}
```

**main.js:**
```javascript
// Set UIManager reference in EventHandler
eventHandler.setUIManager(uiManager);
```

---

## Testing Checklist

### Move Tile Testing
- [x] Land on move tile at position 7 (3칸 앞으로!)
- [x] Verify popup shows "3칸 앞으로!"
- [x] Verify player moves forward 3 tiles
- [x] Land on move tile at position 13 (2칸 뒤로!)
- [x] Verify popup shows "2칸 뒤로!"
- [x] Verify player moves backward 2 tiles

### Mission Failure Testing
- [x] Roll dice and land on mission tile
- [x] Click "실패 ✗" button
- [x] Verify player piece moves back to position before dice roll
- [x] Verify lap counter updates correctly
- [x] Test with lap boundary crossing:
  - [x] Player at position 23, lap 1
  - [x] Roll 3 (moves to position 2, lap 2)
  - [x] Land on mission, click fail
  - [x] Should return to position 23, lap 1

---

## How It Works Now

### Move Tile Flow
```
Player lands on Move Tile
    ↓
Popup shows: "X칸 앞으로!" or "X칸 뒤로!"
    ↓
Player clicks "확인"
    ↓
Player piece moves X tiles forward/backward
    ↓
Trigger event on destination tile
```

### Mission Failure Flow
```
Player lands on Mission Tile
    ↓
Mission popup shows with "성공 ✓" and "실패 ✗" buttons
    ↓
Admin clicks "실패 ✗"
    ↓
GameStateManager.restorePreviousPosition() called
    ↓
Player position restored to pre-dice-roll position
    ↓
Player lap restored to pre-dice-roll lap
    ↓
BoardManager updates visual position
    ↓
UIManager updates lap counter display ← FIXED
    ↓
Failure message popup shown
```

---

## Technical Details

### Position Tracking
The game now tracks:
- `player.position` - Current position
- `player.previousPosition` - Position before last move
- `player.lap` - Current lap
- `player.previousLap` - Lap before last move

### When Previous Position is Saved
Previous position is saved in `MovementController.movePlayer()`:
```javascript
// Save previous position and lap before moving
player.previousPosition = currentPosition;
player.previousLap = currentLap;
```

### When Previous Position is Restored
Previous position is restored in `GameStateManager.restorePreviousPosition()`:
```javascript
const temp = player.position;
player.position = player.previousPosition;
player.previousPosition = temp;

// Also restore lap if it changed
if (player.previousLap !== player.lap) {
  player.lap = player.previousLap;
}
```

---

## Files Modified

1. **js/EventHandler.js**
   - Added `uiManager` property
   - Added `setUIManager()` method
   - Updated `handleMove()` to properly format move text with TextManager
   - Updated `handleMissionFailure()` to call UI update after restoration
   - Added console logging for debugging

2. **js/main.js**
   - Added `eventHandler.setUIManager(uiManager)` call after initialization

---

## Console Logging

For debugging, the following logs are now output:

**Mission Failure:**
```
Mission failed: Player 1 moved from position 5 back to 2, lap 1
```

This helps verify that:
- The restoration is happening
- The correct positions are being used
- The lap is being restored correctly

---

## Known Behavior

### Move Tile Configuration
Move tiles use predefined steps and directions from `config.js`:
```javascript
move: [
  { position: 7, steps: 3, direction: 'forward' },
  { position: 13, steps: 2, direction: 'backward' },
  { position: 19, steps: 2, direction: 'forward' },
  { position: 23, steps: 2, direction: 'backward' }
]
```

If you want random movement instead, you can modify the `handleMove()` method to generate random steps:
```javascript
// For random movement (1-3 tiles)
const steps = Math.floor(Math.random() * 3) + 1;
const direction = Math.random() < 0.5 ? 'forward' : 'backward';
```

---

## Future Improvements

Possible enhancements:
- Add animation when player moves back after mission failure
- Show "returning to previous position" message during the move
- Add sound effect for mission failure
- Highlight the previous position before moving back
- Add undo button for mission failure (in case of accidental click)
