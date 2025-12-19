# Golden Cards System

## 🎴 Overview

Golden Cards are special reward tiles that give players powerful bonuses when landed on. This document explains the complete golden card system.

---

## 🎯 Golden Card Rewards

### 1. 보너스 주사위 (Bonus Dice Roll)
**Effect**: Player gets to roll the dice one more time  
**Implementation**: Sets `bonusDiceRoll` flag on player  
**Behavior**: 
- Turn doesn't switch after current move
- Player can roll again immediately
- Flag is consumed after use

### 2. 벌칙 면제 (Penalty Immunity)
**Effect**: Player is immune to the next penalty tile  
**Implementation**: Sets `penaltyImmunity` flag on player  
**Behavior**:
- Shield icon lights up in player panel
- When landing on penalty tile, shows immunity popup
- Penalty is skipped
- Shield icon dims after use

### 3. 원하는 칸으로 이동 (Teleport to Any Tile)
**Effect**: Player can choose any tile to move to  
**Implementation**: Shows tile selector overlay  
**Behavior**:
- All tiles become clickable
- Player clicks desired destination
- Player teleports to selected tile
- Destination tile's event triggers

### 4. 상대방 한 칸 뒤로 (Move Opponent Back 1)
**Effect**: Opponent moves back one tile  
**Implementation**: Calls `movePlayer()` with -1 steps  
**Behavior**:
- Opponent's piece moves back one tile
- No event triggers on destination tile
- Opponent's turn is not affected

### 5. 미션 성공 자동 (Auto-Succeed Next Mission)
**Effect**: Next mission automatically succeeds  
**Implementation**: Sets `missionAutoSuccess` flag on player  
**Behavior**:
- When landing on mission tile, shows auto-success popup
- Mission is skipped
- Player stays at current position
- Flag is consumed after use

### 6. 2칸 앞으로 (Move Forward 2 Tiles)
**Effect**: Player moves forward 2 tiles  
**Implementation**: Calls `movePlayer()` with 2 steps  
**Behavior**:
- Player moves forward 2 tiles with animation
- Destination tile's event triggers
- Can cross finish line and increment lap

---

## 🎲 Random Selection

Golden cards are randomly selected from the available rewards:

```javascript
const reward = textManager.getRandomGoldenCard();
```

All rewards have equal probability of being selected.

---

## 💾 State Management

### Player State Flags

Each player has three golden card flags:

```javascript
player = {
  bonusDiceRoll: false,      // Bonus dice roll available
  penaltyImmunity: false,    // Immune to next penalty
  missionAutoSuccess: false  // Auto-succeed next mission
}
```

### Flag Lifecycle

1. **Grant**: Flag is set to `true` when golden card is drawn
2. **Check**: Flag is checked when relevant event occurs
3. **Use**: Flag is set to `false` after being used
4. **Display**: UI updates to show/hide buff icons

---

## 🎨 UI Elements

### Golden Card Popup

```
┌─────────────────────────────┐
│   ✨ 황금 카드! ✨          │
├─────────────────────────────┤
│         🎴                  │
│                             │
│   [Reward Text]             │
│                             │
│      [확인 Button]          │
└─────────────────────────────┘
```

### Buff Icons

**Penalty Immunity Shield**: 🛡️
- **Active**: Bright, glowing, colored
- **Inactive**: Dimmed, grayscale

Located in player info panels (left and right sides).

---

## 🔧 Technical Implementation

### Files Involved

1. **js/EventHandler.js**
   - `handleGoldenCard()` - Main golden card handler
   - `applyGoldenCardReward()` - Applies reward effects

2. **js/GameStateManager.js**
   - `grantBonusDiceRoll()` - Grants bonus dice
   - `grantPenaltyImmunity()` - Grants immunity
   - `grantMissionAutoSuccess()` - Grants auto-success
   - Corresponding `has*()` and `use*()` methods

3. **js/UIManager.js**
   - `updatePlayerBuffs()` - Updates buff icon display

4. **data/game-texts.json**
   - `goldenCards` array - Reward text strings

---

## 🎮 Gameplay Flow

### Standard Golden Card Flow

1. Player lands on golden card tile
2. Golden card sound plays
3. Card flip animation shows
4. Random reward is selected
5. Popup displays reward text
6. Player clicks "확인" (Confirm)
7. Reward effect is applied
8. Game continues

### Teleport Flow (원하는 칸으로 이동)

1. Player lands on golden card tile
2. Popup shows teleport reward
3. Player clicks confirm
4. Tile selector overlay appears
5. All tiles become clickable
6. Player clicks desired tile
7. Player teleports to selected tile
8. Destination tile's event triggers

### Bonus Dice Flow (보너스 주사위)

1. Player lands on golden card tile
2. Popup shows bonus dice reward
3. Player clicks confirm
4. `bonusDiceRoll` flag is set
5. Turn doesn't switch
6. Dice input remains enabled
7. Player rolls again
8. Flag is consumed

---

## 🧪 Testing

### Test Each Reward

1. **Bonus Dice**
   - Land on golden card
   - Get bonus dice reward
   - Verify turn doesn't switch
   - Roll again successfully

2. **Penalty Immunity**
   - Get immunity reward
   - Verify shield icon lights up
   - Land on penalty tile
   - Verify immunity popup shows
   - Verify penalty is skipped
   - Verify shield dims

3. **Teleport**
   - Get teleport reward
   - Verify tile selector appears
   - Click a tile
   - Verify teleportation works
   - Verify destination event triggers

4. **Move Opponent Back**
   - Get this reward
   - Verify opponent moves back 1 tile
   - Verify opponent's turn is not affected

5. **Auto-Succeed Mission**
   - Get auto-success reward
   - Land on mission tile
   - Verify auto-success popup shows
   - Verify mission is skipped

6. **Move Forward 2**
   - Get this reward
   - Verify player moves forward 2 tiles
   - Verify destination event triggers

---

## 🎯 Balance Considerations

All golden card rewards are designed to be:
- **Powerful**: Provide significant advantage
- **Fair**: No reward is overwhelmingly strong
- **Fun**: Create interesting gameplay moments
- **Strategic**: Can be used tactically

---

## 📝 Customization

### Adding New Rewards

1. Add reward text to `data/game-texts.json`:
```json
{
  "goldenCards": [
    "황금 카드! - 새로운 보상!"
  ]
}
```

2. Add implementation in `applyGoldenCardReward()`:
```javascript
if (reward.includes('새로운 보상')) {
  // Implement new reward logic
}
```

3. Test thoroughly!

---

**Last Updated**: 2025-10-29
