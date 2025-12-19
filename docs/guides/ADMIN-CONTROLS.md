# Admin Controls Guide

## 🎮 Complete Admin Panel Reference

This guide covers all admin controls available in the game.

---

## 📍 Admin Panel Location

The admin panel is located on the **right side** of the screen and contains all game management controls.

---

## 🎯 Control Sections

### 1. Current Turn Indicator

**Purpose**: Shows which player's turn it is

**Display**:
```
┌─────────────────────────────┐
│   Current Turn              │
├─────────────────────────────┤
│   PLAYER 1                  │
└─────────────────────────────┘
```

**Features**:
- Player name displayed in their color
- Pulsing animation
- Updates automatically when turn switches

---

### 2. Dice Roll Control

**Purpose**: Input dice roll results

**Layout**:
```
┌─────────────────────────────┐
│   Dice Roll                 │
├─────────────────────────────┤
│   [1-6]  [Roll Button]      │
└─────────────────────────────┘
```

**How to Use**:
1. Enter dice value (1-6)
2. Click "Roll" button or press Enter
3. Player moves automatically

**Validation**:
- Must be number between 1-6
- Cannot roll during animations
- Cannot roll during events
- Cannot roll if game is over

**Error Messages**:
- "Please enter a valid dice roll (1-6)"
- "Please wait for animation to complete"
- "Please wait for event to complete"
- "Game is over!"

---

### 3. Lap Adjustment

**Purpose**: Manually adjust player lap counts

**Layout**:
```
┌─────────────────────────────┐
│   Lap Adjustment            │
├─────────────────────────────┤
│ Player 1:  [−] [1] [+]     │
│ Player 2:  [−] [1] [+]     │
└─────────────────────────────┘
```

**How to Use**:
1. Click `+` to increase lap
2. Click `−` to decrease lap
3. Changes apply immediately

**Limits**:
- Minimum: Lap 1
- Maximum: Lap 3 (lapsToWin)
- Buttons disable at limits

**When to Use**:
- Fix lap count bugs
- Manual game state adjustment
- Testing specific scenarios
- Dispute resolution

---

### 4. Game Controls

**Purpose**: Undo moves and reset game

**Layout**:
```
┌─────────────────────────────┐
│   Game Controls             │
├─────────────────────────────┤
│   [↶ Undo]                  │
│   [⟲ Reset]                 │
└─────────────────────────────┘
```

#### Undo Button

**Function**: Reverts last move

**Behavior**:
- Restores previous game state
- Includes position, lap, turn
- Can undo up to 10 moves
- Disabled when no history

**Use Cases**:
- Accidental dice roll
- Wrong number entered
- Player wants to retry

#### Reset Button

**Function**: Restarts entire game

**Behavior**:
- Shows confirmation dialog
- Resets all players to start
- Clears all game state
- Resets lap counts to 1
- Sets turn to Player 1

**Confirmation**:
"Are you sure you want to reset the game? All progress will be lost."

---

### 5. Audio Controls

**Purpose**: Manage game audio

**Layout**:
```
┌─────────────────────────────┐
│   Audio                     │
├─────────────────────────────┤
│   [🔊]  [━━━━━━━━━━] 70%   │
└─────────────────────────────┘
```

#### Mute Toggle

**Button**: 🔊 / 🔇

**Function**:
- Click to mute/unmute all audio
- Icon changes based on state
- Affects all sounds and music

#### Volume Slider

**Function**: Adjust volume level

**Range**: 0-100%
**Default**: 70%

**Affects**:
- Sound effects
- Background music
- All audio output

---

## 🛡️ Player Buff Icons

### Penalty Immunity Shield

**Location**: Player info panels (left/right sides)

**Icon**: 🛡️

**States**:
- **Active** (bright, colored): Player has immunity
- **Dimmed** (gray): No immunity

**Manual Toggle**:
- Click shield icon to toggle state
- Useful for manual tracking
- Visual indicator only

---

## ⌨️ Keyboard Shortcuts

### Dice Input
- **Enter**: Submit dice roll (when input focused)
- **Tab**: Navigate between controls

### Browser
- **F5**: Refresh game
- **Ctrl+F5**: Hard refresh (clear cache)
- **F12**: Open developer console

---

## 🎯 Common Admin Tasks

### Starting a Game

1. Ensure both players are ready
2. Verify turn indicator shows "Player 1"
3. Wait for first dice roll
4. Enter dice value and click Roll

### Managing Turns

1. Enter dice value for current player
2. Click Roll
3. Wait for movement animation
4. Wait for any tile events
5. Turn automatically switches (unless bonus dice)

### Handling Bonus Dice

1. Player lands on golden card
2. Gets "보너스 주사위" reward
3. Turn doesn't switch
4. Same player rolls again
5. Enter new dice value

### Fixing Lap Count Issues

1. Check current lap in admin panel
2. Click `+` or `−` to adjust
3. Verify change in player panel
4. Continue game

### Undoing Mistakes

1. Click "Undo" button
2. Game reverts to previous state
3. Current player can roll again
4. Can undo multiple times

### Resetting Game

1. Click "Reset" button
2. Confirm in dialog
3. Game returns to start
4. All progress cleared

---

## 🐛 Troubleshooting

### Dice Won't Submit

**Possible Causes**:
- Animation in progress → Wait
- Event popup open → Close popup
- Invalid number → Enter 1-6
- Game over → Reset game

### Undo Button Disabled

**Cause**: No move history
**Solution**: Can't undo first move

### Lap Controls Not Working

**Possible Causes**:
- At minimum (lap 1) → Can't decrease
- At maximum (lap 3) → Can't increase

### Audio Not Working

**Possible Causes**:
- Muted → Click mute toggle
- Volume at 0 → Adjust slider
- Browser autoplay policy → Click anywhere first

---

## 💡 Pro Tips

### Efficient Dice Entry

1. Keep focus on dice input
2. Type number
3. Press Enter
4. Repeat

### Quick Lap Adjustment

- Click multiple times for faster adjustment
- Watch lap display update in real-time

### Audio Management

- Adjust volume before starting
- Mute during breaks
- Unmute for important events

### Game State Management

- Use Undo for small mistakes
- Use Reset for major issues
- Save state mentally before risky moves

---

## 📊 Admin Panel Summary

| Control | Purpose | Key Feature |
|---------|---------|-------------|
| Turn Indicator | Show current player | Auto-updates |
| Dice Roll | Input dice results | Validates input |
| Lap Adjustment | Fix lap counts | Manual override |
| Undo | Revert moves | Up to 10 moves |
| Reset | Restart game | Confirmation required |
| Audio | Manage sound | Mute & volume |

---

## 🎓 Best Practices

### Do's ✅
- Double-check dice value before rolling
- Wait for animations to complete
- Use undo for mistakes
- Adjust audio for comfort
- Monitor turn indicator

### Don'ts ❌
- Don't spam dice roll button
- Don't adjust laps unnecessarily
- Don't reset without confirmation
- Don't ignore error messages
- Don't rush through animations

---

**Last Updated**: 2025-10-29
