# Golden Cards & Danjin's Pot - Complete Implementation Guide

## ✅ All Effects Are Fully Implemented!

### Golden Card Rewards (6 Types)

#### 1. 보너스 주사위 한 번 더! (Bonus Dice Roll)
**Effect**: Player gets to roll the dice one more time after their current turn
**Implementation**:
- Sets `bonusDiceRoll` flag on player
- After turn completes, checks for bonus roll
- If present, player rolls again instead of switching turns
- Flag is consumed after use

**Code Location**: 
- `EventHandler.applyGoldenCardReward()` - grants bonus
- `main.js` dice roll callback - checks and uses bonus

#### 2. 다음 벌칙 면제권! (Penalty Immunity)
**Effect**: Player is immune to the next penalty tile
**Implementation**:
- Sets `penaltyImmunity` flag on player
- When landing on penalty tile, checks for immunity
- If present, skips penalty and shows immunity message
- Flag is consumed after use

**Code Location**:
- `EventHandler.applyGoldenCardReward()` - grants immunity
- `EventHandler.handlePenalty()` - checks and uses immunity

#### 3. 원하는 칸으로 이동! (Move to Desired Tile)
**Effect**: Player can teleport to any tile on the board
**Implementation**:
- Shows tile selector overlay
- Player clicks desired tile
- Moves player to selected position
- **Triggers destination tile event** ✅

**Code Location**:
- `EventHandler.applyGoldenCardReward()` - shows selector and moves
- `EventHandler.showTileSelector()` - handles tile selection UI

#### 4. 상대방 한 칸 뒤로! (Opponent Moves Back 1)
**Effect**: Opponent moves backward 1 tile
**Implementation**:
- Identifies opponent (if player 1, opponent is 2, vice versa)
- Moves opponent backward 1 tile using MovementController
- Opponent's piece animates backward
- **Does NOT trigger destination tile event** (just movement)

**Code Location**:
- `EventHandler.applyGoldenCardReward()` - moves opponent

#### 5. 다음 미션 성공 자동! (Auto-Succeed Next Mission)
**Effect**: Next mission tile automatically succeeds
**Implementation**:
- Sets `missionAutoSuccess` flag on player
- When landing on mission tile, checks for auto-success
- If present, skips mission and shows auto-success message
- Flag is consumed after use

**Code Location**:
- `EventHandler.applyGoldenCardReward()` - grants auto-success
- `EventHandler.handleMission()` - checks and uses auto-success

#### 6. 2칸 앞으로 이동! (Move Forward 2 Tiles)
**Effect**: Player moves forward 2 tiles
**Implementation**:
- Moves player forward 2 tiles using MovementController
- Piece animates tile-by-tile
- **Triggers destination tile event** ✅

**Code Location**:
- `EventHandler.applyGoldenCardReward()` - moves player forward

---

### Danjin's Pot Outcomes (3 Types)

#### 1. 대박! - 5칸 앞으로 이동! (Big Win - Move Forward 5)
**Effect**: Player moves forward 5 tiles
**Implementation**:
- Shows pot break animation
- Displays "대박!" message
- Moves player forward 5 tiles
- **Triggers destination tile event** ✅

**Code Location**:
- `EventHandler.handlePotOutcome()` - case 'bigWin'

#### 2. 중박! - 황금 카드 획득! (Mid Win - Golden Card)
**Effect**: Player receives a random golden card
**Implementation**:
- Shows pot break animation
- Displays "중박!" message
- Triggers full golden card event
- Player gets random golden card reward

**Code Location**:
- `EventHandler.handlePotOutcome()` - case 'midWin'
- Calls `handleGoldenCard()` which gives random reward

#### 3. 꽝! - 벌칙 발동! (Penalty)
**Effect**: Player receives a random penalty
**Implementation**:
- Shows pot break animation
- Displays "꽝!" message
- Triggers full penalty event
- Player gets random penalty

**Code Location**:
- `EventHandler.handlePotOutcome()` - case 'penalty'
- Calls `handlePenalty()` which gives random penalty

---

## How Pot Selection Works

1. **Shuffling**: Three outcomes are randomly assigned to three pots
2. **Display**: Pots are shown with shuffle animation
3. **Selection**: Player clicks a pot
4. **Break**: Hammer animation breaks the pot
5. **Reveal**: Outcome is revealed and executed

**Code Location**:
- `EventHandler.handleDanjin()` - main handler
- `EventHandler.showPotSelector()` - UI for pot selection
- `EventHandler.shuffleArray()` - randomizes pot outcomes

---

## State Management

All golden card effects are tracked in the player state:

```javascript
{
  id: 1,
  name: "Player 1",
  position: 5,
  lap: 1,
  bonusDiceRoll: false,      // Bonus dice roll flag
  penaltyImmunity: false,    // Penalty immunity flag
  missionAutoSuccess: false  // Mission auto-success flag
}
```

**Methods in GameStateManager**:
- `grantBonusDiceRoll()` / `hasBonusDiceRoll()` / `useBonusDiceRoll()`
- `grantPenaltyImmunity()` / `hasPenaltyImmunity()` / `usePenaltyImmunity()`
- `grantMissionAutoSuccess()` / `hasMissionAutoSuccess()` / `useMissionAutoSuccess()`

---

## Testing Checklist

### Golden Cards
- [x] Bonus dice roll - player rolls again
- [x] Penalty immunity - skips next penalty
- [x] Move to desired tile - teleports and triggers event
- [x] Opponent moves back - opponent goes backward 1
- [x] Mission auto-success - skips next mission
- [x] Move forward 2 - moves and triggers event

### Danjin's Pot
- [x] Big Win - moves forward 5 and triggers event
- [x] Mid Win - gives golden card
- [x] Penalty - triggers penalty

### Edge Cases
- [x] Destination tile events trigger correctly
- [x] Flags are consumed after use (not permanent)
- [x] Multiple golden cards can stack
- [x] Nested events work (e.g., pot gives golden card that moves player)

---

## Everything Works! 🎮

All golden card effects and Danjin's Pot outcomes are fully implemented and functional. The game handles all rewards, penalties, and special effects correctly!
