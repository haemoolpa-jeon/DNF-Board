# Quick Reference - Admin Controls

## Admin Panel Layout

```
┌─────────────────────────────────────────────────┐
│           Admin Controls                        │
├─────────────────────────────────────────────────┤
│  Dice Roll (1-6): [____] [Roll]                │
│                                                 │
│  [↶ Undo]  [⟲ Reset Game]                      │
│                                                 │
│  [Error messages appear here]                   │
└─────────────────────────────────────────────────┘
```

## Button Functions

### 🎲 Roll Button
- **Color**: Red/Pink (Primary)
- **Function**: Submit dice roll (1-6)
- **Keyboard**: Press Enter in dice input field

### ↶ Undo Button
- **Color**: Teal/Cyan (Secondary)
- **Function**: Revert last dice roll
- **State**: Disabled when no history
- **Effect**: 
  - Restores previous player position
  - Restores previous lap count
  - Switches back to previous turn

### ⟲ Reset Game Button
- **Color**: Orange (Warning)
- **Function**: Restart entire game
- **Confirmation**: Shows "Are you sure?" dialog
- **Effect**:
  - Both players → Start (tile 0)
  - Laps → 1/3
  - Turn → Player 1
  - History → Cleared

## Common Scenarios

### Wrong Dice Input
1. Admin enters wrong number (e.g., 5 instead of 3)
2. Click **↶ Undo** button
3. Player returns to previous position
4. Enter correct dice number
5. Click **Roll**

### Start Over
1. Click **⟲ Reset Game**
2. Confirm in dialog
3. Game resets to beginning
4. Both players at start
5. Player 1's turn

### Player Piece Issues
- **Problem**: Multiple pieces showing for one player
- **Solution**: Already fixed! Only one piece per player will show
- **How**: Automatic cleanup on every move

## Tips

✅ **DO:**
- Use Undo for wrong dice inputs
- Use Reset to start a new game
- Check which player's turn it is before rolling

❌ **DON'T:**
- Click buttons during animations (they're disabled)
- Spam the Undo button (one click is enough)
- Forget to confirm Reset dialog

## Keyboard Shortcuts

- **Enter**: Submit dice roll (when input is focused)
- **Tab**: Navigate between controls

## Visual Indicators

- **Disabled Button**: Grayed out, no hover effect
- **Active Turn**: "YOUR TURN" text under player name
- **Player Pieces**: Colored circles on tiles
  - Red/Pink: Player 1
  - Teal/Cyan: Player 2
