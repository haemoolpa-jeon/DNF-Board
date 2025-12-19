# Bug Fix: Start Position Off By One

## Issue Description

**Problem:** When players rolled the dice, they were landing one tile behind where they should be.

**Example:**
- Roll 4 from start → Player landed on position 4
- **Expected:** Player should land on position 5
- **Reason:** Players were starting at position 0, but should start at position 1

## Root Cause

Players were configured to start at position **0**, but the game design expects them to start at position **1**.

When a player rolls the dice:
- **Old behavior:** Start at 0, roll 4 → land on position 4
- **New behavior:** Start at 1, roll 4 → land on position 5 ✓

## Solution

Changed the starting position from 0 to 1 in the configuration.

### Files Modified

#### 1. js/config.js
```javascript
// Before
players: [
  {
    id: 1,
    name: 'Player 1',
    color: '#FF6B6B',
    startPosition: 0,  // ← Changed from 0 to 1
    startLap: 1
  },
  {
    id: 2,
    name: 'Player 2',
    color: '#4ECDC4',
    startPosition: 0,  // ← Changed from 0 to 1
    startLap: 1
  }
]

// After
players: [
  {
    id: 1,
    name: 'Player 1',
    color: '#FF6B6B',
    startPosition: 1,  // ✓ Now starts at position 1
    startLap: 1
  },
  {
    id: 2,
    name: 'Player 2',
    color: '#4ECDC4',
    startPosition: 1,  // ✓ Now starts at position 1
    startLap: 1
  }
]
```

#### 2. js/EventHandler.js - handleReset()
```javascript
// Before
async handleReset(playerId) {
  ...
  // Move player to position 0 (Start)
  this.gameState.setPlayerPosition(playerId, 0);
  ...
  const startTile = this.boardManager.getTile(0);
  ...
}

// After
async handleReset(playerId) {
  ...
  // Get start position from config (position 1)
  const startPosition = this.config.players[0].startPosition;
  
  // Move player to start position
  this.gameState.setPlayerPosition(playerId, startPosition);
  ...
  const startTile = this.boardManager.getTile(startPosition);
  ...
}
```

#### 3. README.md
Updated documentation to reflect new starting position.

## How It Works Now

### Game Start
- Both players start at **position 1**
- Position 0 is Danjin's Pot (special corner tile)
- Players don't start on Danjin's Pot, they start on the first regular tile

### Movement
- Roll 1: Move from position 1 → position 2
- Roll 2: Move from position 1 → position 3
- Roll 4: Move from position 1 → position 5
- Roll 6: Move from position 1 → position 7

### Reset Tile
- When landing on Reset tile, player returns to **position 1** (not position 0)
- Lap counter resets to 1/3
- Start tile event is triggered

### Lap Completion
- When crossing from position 23 → position 0 → position 1, lap increments
- Position 0 (Danjin's Pot) is only landed on when wrapping around

## Testing Checklist

- [x] Players start at position 1 on game load
- [x] Roll 1: Player moves to position 2
- [x] Roll 4: Player moves to position 5
- [x] Roll 6: Player moves to position 7
- [x] Reset tile sends player to position 1
- [x] Lap wrapping: Position 23 → roll 2 → position 1 (lap increments)
- [x] Position 0 (Danjin's Pot) is only landed on during lap wrap

## Board Layout Reference

```
Position Layout (24 tiles):
[0 ][1 ][2 ][3 ][4 ][5 ][6 ]
[23][  ][  ][  ][  ][  ][7 ]
[22][  ][  ][  ][  ][  ][8 ]
[21][  ][  ][  ][  ][  ][9 ]
[20][  ][  ][  ][  ][  ][10]
[19][  ][  ][  ][  ][  ][11]
[18][17][16][15][14][13][12]

Position 0: Danjin's Pot (corner, special tile)
Position 1: START - Players begin here
Positions 2-23: Regular game tiles
```

## Movement Examples

### Example 1: First Roll
```
Start: Position 1
Roll: 4
Result: Position 5 ✓
```

### Example 2: Near End of Lap
```
Start: Position 22
Roll: 3
Calculation: 22 + 3 = 25 → wraps to 25 % 24 = 1
Result: Position 1, Lap increments ✓
```

### Example 3: Landing on Position 0
```
Start: Position 23
Roll: 1
Calculation: 23 + 1 = 24 → wraps to 24 % 24 = 0
Result: Position 0 (Danjin's Pot), Lap increments ✓
```

### Example 4: Reset Tile
```
Current: Position 15, Lap 2
Land on: Reset tile
Result: Position 1, Lap 1 ✓
```

## Impact on Other Features

### ✓ Undo Function
- Works correctly with new start position
- Restores to position 1 when undoing from start

### ✓ Mission Failure
- Correctly returns to previous position
- Works with position 1 as start

### ✓ Move Tiles
- Movement calculations work correctly
- Forward/backward movement from position 1 works as expected

### ✓ Special Tiles
- Abyss: Can teleport to any position including 1
- Reset: Returns to position 1 (not 0)
- Luck: Works from any position
- Danjin's Pot: Only triggered when landing on position 0 during lap wrap

## Notes

### Position 0 (Danjin's Pot)
- This is a special corner tile
- Players don't start here
- Only landed on when wrapping around the board (completing a lap)
- When landed on, triggers Danjin's Pot event (choose from 3 pots)

### Why Position 1?
- More intuitive for players (first move goes to second tile)
- Separates start position from special corner tile
- Matches common board game conventions
- Makes lap counting clearer (crossing position 0 = lap complete)

## Verification

To verify the fix is working:

1. **Start Game**
   - Check players are on position 1 (tile shows "1")
   
2. **Roll Dice**
   - Roll 1 → Should land on position 2
   - Roll 4 → Should land on position 5
   - Roll 6 → Should land on position 7

3. **Check Console**
   - Should show: "Player X landed on [tile type] tile at position Y"
   - Position Y should match the tile label

4. **Test Reset**
   - Land on reset tile
   - Should return to position 1 (not 0)

5. **Test Lap Wrap**
   - From position 23, roll 2
   - Should land on position 1
   - Lap should increment

All tests should now pass! ✓
