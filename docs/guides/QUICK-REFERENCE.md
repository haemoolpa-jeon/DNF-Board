# Quick Reference Guide

## 🚀 Quick Start for Admins

Get up and running in 60 seconds!

---

## 📋 Basic Setup

1. **Open Game**: Load `index.html` in browser
2. **Wait for Loading**: Game loads assets automatically
3. **Check Turn**: Verify "Player 1" is shown
4. **Ready to Play**: Dice input is enabled

---

## 🎮 Running a Game

### Simple Flow

```
1. Enter dice value (1-6)
2. Click "Roll" or press Enter
3. Watch player move
4. Handle any tile events
5. Turn switches automatically
6. Repeat for next player
```

---

## 🎯 Tile Types Quick Reference

| Tile | Icon | Effect |
|------|------|--------|
| **Standard** | 🐉 | No effect |
| **Golden Card** | 🎴 | Random reward |
| **Mission** | 📜 | Complete mission or go back |
| **Penalty** | 💀 | Perform penalty |
| **Move Forward** | ⬆️ | Move forward X tiles |
| **Move Backward** | ⬇️ | Move backward X tiles |
| **Danjin's Pot** | 🏺 | Choose pot for random outcome |
| **Abyss** | 🌀 | Teleport to any tile |
| **Reset** | ⏰ | Return to start |
| **Mysterious Luck** | ✨ | Two golden cards |

---

## 🎴 Golden Card Rewards

| Reward | Effect |
|--------|--------|
| 보너스 주사위 | Roll again |
| 벌칙 면제 | Skip next penalty |
| 원하는 칸으로 이동 | Teleport anywhere |
| 상대방 한 칸 뒤로 | Opponent moves back 1 |
| 미션 성공 자동 | Auto-succeed next mission |
| 2칸 앞으로 | Move forward 2 |

---

## ⚡ Quick Actions

### Enter Dice Roll
```
Type: 1-6
Press: Enter
```

### Undo Last Move
```
Click: ↶ Undo button
```

### Reset Game
```
Click: ⟲ Reset button
Confirm: Yes
```

### Adjust Lap
```
Click: + or − button
```

### Mute Audio
```
Click: 🔊 button
```

---

## 🎯 Common Scenarios

### Player Gets Bonus Dice
1. Golden card popup shows
2. Click "확인"
3. Turn doesn't switch
4. Same player rolls again

### Player Fails Mission
1. Mission popup shows
2. Click "실패"
3. Failure message shows
4. Player moves back to previous position

### Player Has Immunity
1. Shield icon is bright 🛡️
2. Land on penalty tile
3. Immunity popup shows
4. Penalty skipped
5. Shield dims

### Player Wins
1. Complete lap 3
2. Cross finish line
3. Win screen appears
4. Fireworks play
5. Victory music

---

## 🐛 Quick Fixes

| Problem | Solution |
|---------|----------|
| Wrong dice value | Click Undo |
| Lap count wrong | Use lap adjustment |
| Game stuck | Refresh browser (F5) |
| Audio not working | Click mute toggle |
| Can't roll dice | Wait for animation |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **Enter** | Submit dice roll |
| **Tab** | Navigate controls |
| **F5** | Refresh game |
| **Ctrl+F5** | Hard refresh |
| **F12** | Open console |

---

## 📊 Win Condition

```
Complete 3 laps + cross finish line = WIN!
```

**Lap Display**: Shows "Lap X/3"  
**Win Trigger**: When lap becomes 4 (after crossing finish on lap 3)

---

## 🎨 UI Layout

```
┌─────────────────────────────────────────────────┐
│  [Player 1]    [Game Board]    [Player 2]       │
│   Info                           Info           │
│                                                  │
│                                    [Admin Panel] │
│                                    - Turn        │
│                                    - Dice        │
│                                    - Laps        │
│                                    - Controls    │
│                                    - Audio       │
└─────────────────────────────────────────────────┘
```

---

## 💡 Pro Tips

### Speed Up Gameplay
- Keep dice input focused
- Use Enter key instead of clicking
- Prepare next dice value during animation

### Avoid Mistakes
- Double-check dice value
- Wait for animations
- Use undo for errors

### Manage Audio
- Adjust volume before starting
- Mute during breaks
- Unmute for events

---

## 🎯 Game Flow Diagram

```
Start Game
    ↓
Player 1 Turn
    ↓
Roll Dice → Move → Tile Event
    ↓
Bonus Dice? → Yes → Roll Again
    ↓ No
Switch Turn
    ↓
Player 2 Turn
    ↓
Roll Dice → Move → Tile Event
    ↓
Check Win Condition
    ↓
Winner? → Yes → End Game
    ↓ No
Back to Player 1
```

---

## 📞 Need Help?

### Check Console
Press **F12** to see detailed logs

### Common Console Messages
- `Player X moved to position Y` - Normal movement
- `Player X landed on [type] tile` - Tile event
- `✨ BONUS DICE: Player X` - Bonus dice granted
- `Mission failed: Player X moved back` - Mission failure

### Error Messages
- Red text in admin panel
- Check console for details
- Try undo or reset

---

## 🎓 Learning Path

### Beginner (5 minutes)
1. Learn dice rolling
2. Understand tile types
3. Practice turn switching

### Intermediate (10 minutes)
4. Handle golden cards
5. Manage missions
6. Use undo feature

### Advanced (15 minutes)
7. Adjust laps manually
8. Optimize gameplay speed
9. Troubleshoot issues

---

## 📋 Pre-Game Checklist

- [ ] Game loaded successfully
- [ ] Turn indicator shows "Player 1"
- [ ] Dice input is enabled
- [ ] Audio is at comfortable level
- [ ] Both players are ready
- [ ] Admin understands controls

---

## 🎮 Post-Game

### After Win
1. Win screen displays
2. Fireworks play
3. Victory music plays
4. Click Reset to play again

### Reset for New Game
1. Click Reset button
2. Confirm dialog
3. Game returns to start
4. Ready for new game

---

## 📊 Quick Stats

- **Board Size**: 24 tiles
- **Players**: 2
- **Laps to Win**: 3
- **Dice Range**: 1-6
- **Golden Card Tiles**: 4
- **Mission Tiles**: 6
- **Penalty Tiles**: 4
- **Special Corners**: 4

---

## 🔗 More Information

- **Full Admin Guide**: See `ADMIN-CONTROLS.md`
- **Golden Cards**: See `GOLDEN-CARDS.md`
- **Text Editing**: See `TEXT-MANAGEMENT.md`
- **Bug Fixes**: See `BUG-FIXES-SUMMARY.md`

---

**Last Updated**: 2025-10-29

**Quick Tip**: Bookmark this page for easy reference during gameplay! 🎯
