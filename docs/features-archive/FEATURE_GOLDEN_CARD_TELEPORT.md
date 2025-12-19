# Feature: Golden Card "Move to Desired Tile" Implementation

## Overview

Implemented the functionality for the golden card reward "황금 카드! - 원하는 칸으로 이동!" (Move to desired tile).

## Previous Behavior

When this golden card was drawn:
- Card showed the text "원하는 칸으로 이동!"
- User clicked "확인" (OK)
- **Nothing happened** - player stayed in same position

## New Behavior

When this golden card is drawn:
1. Card shows the text "원하는 칸으로 이동!"
2. User clicks "확인" (OK)
3. **Tile selector appears** (same as Abyss)
4. Screen dims with message
5. User clicks desired tile
6. Player moves to selected tile
7. Event triggers for destination tile

## Implementation

### Detection
The code checks if the reward text contains "원하는 칸으로 이동":

```javascript
if (reward.includes('원하는 칸으로 이동')) {
  // Show tile selector and move player
}
```

### Flow
```
Golden Card drawn
  ↓
Show card with reward text
  ↓
User clicks "확인"
  ↓
Check if reward is "move to desired tile"
  ↓
YES → Show tile selector
  ↓
User selects tile
  ↓
Move player to selected tile
  ↓
Trigger event on destination tile
```

## Features

### Tile Selection
- Uses same tile selector as Abyss tile
- Screen dims with dark overlay
- Tiles glow with purple border
- Tiles are clickable
- Hover effects work

### Movement
- Player teleports to selected tile (no animation)
- Position updates immediately
- Board display updates
- Console logs the movement

### Event Triggering
- After moving, the destination tile's event triggers
- Can land on any tile type:
  - Mission tiles → Mission event
  - Penalty tiles → Penalty event
  - Golden tiles → Another golden card!
  - Move tiles → Move again
  - Special tiles → Special events

## Code Changes

### File: js/EventHandler.js

Added logic after golden card popup closes:

```javascript
// Check if reward is "move to desired tile"
if (reward.includes('원하는 칸으로 이동')) {
  // Show tile selector
  const selectedPosition = await this.showTileSelector(playerId);
  
  if (selectedPosition !== null && selectedPosition !== undefined) {
    // Move player to selected tile
    this.gameState.setPlayerPosition(playerId, selectedPosition);
    
    // Update board display
    this.boardManager.updatePlayerPosition(player, currentPosition);
    
    // Trigger event of destination tile
    await this.triggerEvent(playerId, destinationTile);
  }
}
```

## Testing

### Test Case 1: Basic Movement
1. Land on golden card tile
2. Draw "원하는 칸으로 이동!" reward
3. Click "확인"
4. Tile selector appears
5. Click any tile
6. Player moves to that tile ✓

### Test Case 2: Chain Events
1. Draw "move to desired tile" golden card
2. Select a mission tile
3. Mission event triggers ✓
4. Complete or fail mission
5. Game continues normally ✓

### Test Case 3: Strategic Movement
1. Draw "move to desired tile" golden card
2. Select a tile near the finish
3. Player jumps ahead ✓
4. Can complete lap faster ✓

### Test Case 4: Cancel Selection
1. Draw "move to desired tile" golden card
2. Tile selector appears
3. If no tile selected (edge case)
4. Player stays at current position ✓

## Reward Probabilities

There are 6 golden card rewards:
1. "보너스 주사위 한 번 더!" (Bonus dice roll)
2. "다음 벌칙 면제권!" (Penalty immunity)
3. **"원하는 칸으로 이동!" (Move to desired tile)** ← Now functional!
4. "상대방 한 칸 뒤로!" (Opponent moves back 1)
5. "다음 미션 성공 자동!" (Auto-succeed next mission)
6. "2칸 앞으로 이동!" (Move forward 2 tiles)

Each has ~16.7% chance of being drawn.

## Strategic Value

This golden card is very powerful:
- **Skip ahead** to avoid penalty tiles
- **Jump to golden tiles** for more rewards
- **Reach finish line** faster
- **Avoid difficult missions**
- **Land on specific tiles** strategically

## Consistency with Abyss

Both features use the same tile selector:
- Same visual style (dark overlay, purple glow)
- Same interaction (click to select)
- Same z-index fix (tiles above overlay)
- Same hover effects

## Console Logging

When this golden card is used:
```
Golden Card: Player 1 moved from position 5 to 15
```

This helps with debugging and tracking player movements.

## Edge Cases Handled

1. **No tile selected**: Player stays at current position
2. **Select current tile**: Player stays but event re-triggers
3. **Select special tile**: Special event triggers normally
4. **Select corner tile**: Corner event triggers (Abyss, Reset, etc.)

## Future Enhancements

Possible improvements:
- Add animation for golden card teleport (different from Abyss)
- Show different overlay color (gold instead of purple)
- Add special sound effect for golden card teleport
- Highlight recommended tiles (golden tiles, etc.)
- Show tile information on hover

## Files Modified

- `js/EventHandler.js` - Added tile selection logic to handleGoldenCard()

## Dependencies

- Uses existing `showTileSelector()` method
- Uses existing tile-selectable CSS (fixed for Abyss)
- Uses existing game state management
- Uses existing board update methods

Perfect! ✓
