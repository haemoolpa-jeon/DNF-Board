# Reset Tile Replaced with Dice Fate

## ✅ Changes Made

Replaced the "reset" tile at position 12 with "diceFate" tile, which directly triggers the Dice Fate special card.

---

## 🔄 What Changed

### **Before:**
- Position 12 was a "reset" tile
- Drew a random special card
- If special_2 (Dice Fate), executed dice fate
- Otherwise, reset player to start

### **After:**
- Position 12 is now a "diceFate" tile
- Always draws and executes special_2 (Dice Fate)
- No more reset functionality

---

## 📝 Files Modified

### **1. config.js**

**Before:**
```javascript
specialTiles: {
  danjin: 0,
  abyss: 6,
  reset: 12,      // ← Old
  luck: 18
}
```

**After:**
```javascript
specialTiles: {
  danjin: 0,
  abyss: 6,
  diceFate: 12,   // ← New (Dice Fate)
  luck: 18
}
```

---

### **2. BoardManager.js**

**determineTileType() - Before:**
```javascript
if (position === this.config.specialTiles.reset) return "reset";
```

**determineTileType() - After:**
```javascript
if (position === this.config.specialTiles.diceFate) return "diceFate";
```

**configureTile() - Before:**
```javascript
case "reset":
  tile.image = TILE_IMAGES.reset;
  tile.eventData = { type: "reset" };
  break;
```

**configureTile() - After:**
```javascript
case "diceFate":
  tile.image = TILE_IMAGES.reset; // Using reset image
  tile.eventData = { type: "diceFate" };
  break;
```

---

### **3. EventHandler.js**

**triggerEvent() - Before:**
```javascript
case 'reset':
  await this.handleReset(playerId);
  break;
```

**triggerEvent() - After:**
```javascript
case 'diceFate':
  // Draw special_2 (Dice Fate) card and handle it
  const cardDeckManager = window.game?.cardDeckManager;
  if (cardDeckManager) {
    const specialCard = cardDeckManager.drawCard('special');
    if (specialCard && specialCard.action === 'dice_fate') {
      await this.handleDiceFate(playerId, specialCard);
    }
  }
  break;
```

---

## 🎲 Dice Fate Tile Behavior

### **When Player Lands on Position 12:**

1. **Draws special_2 card** (운명의 주사위)
2. **Shows card** with description
3. **Shows input field** for dice result (1-6)
4. **Executes action** based on dice value:
   - **1-2:** Penalty Card
   - **3-4:** Mission Card
   - **5:** Golden Card (1x)
   - **6:** Golden Card (2x)

---

## 🎨 Visual

### **Tile at Position 12:**
```
┌─────────────────┐
│                 │
│  [Dice Image]   │ ← Still uses reset.png image
│                 │
│   Position 12   │
└─────────────────┘
```

### **Card Shown:**
```
┌─────────────────────────────┐
│  ✨ 특수 카드 ✨           │
├─────────────────────────────┤
│   [Tarot Card]              │
│                             │
│ 주사위를 던집니다           │
│ 1~2 벌칙카드                │
│ 3~4 미션카드                │
│ 5 황금카드                  │
│ 6 황금카드 2개 발동         │
│                             │
│ 🏆 0      [운명의 주사위]   │
└─────────────────────────────┘
     ↓
[주사위 결과 입력 (1-6)]
     ↓
[해당 카드 발동]
```

---

## 🗺️ Updated Board Layout

### **Corner Tiles:**

| Position | Tile Type | Name | Action |
|----------|-----------|------|--------|
| **0** | danjin | 단진의 랜덤 항아리 | Choose from 3 pots |
| **6** | abyss | 심연의틈 | Teleport to any tile |
| **12** | diceFate | 운명의 주사위 | Dice fate (1-6) |
| **18** | luck | 신비한 행운 | 2x Golden Cards |

---

## 🧪 Testing

### **Test Dice Fate Tile:**

1. Move player to position 12
2. Verify "운명의 주사위" card appears
3. Verify input field for dice result (1-6)
4. Test each dice value:
   - [ ] 1 → Penalty card
   - [ ] 2 → Penalty card
   - [ ] 3 → Mission card
   - [ ] 4 → Mission card
   - [ ] 5 → Golden card (1x)
   - [ ] 6 → Golden card (2x)
5. Verify card number shows "0"

---

## 📋 Special Cards Summary

All 4 special cards now have `quantity: 1`:

1. **special_1** - 심연의틈 (Abyss) - Teleport
2. **special_2** - 운명의 주사위 (Dice Fate) - Dice fate
3. **special_3** - 신비한 행운 (Lucky) - 2x Golden cards
4. **special_4** - 단진의 랜덤 항아리 (Danjin) - Random pot

---

## ✅ Summary

**What Changed:**
1. ✅ Position 12 changed from "reset" to "diceFate"
2. ✅ Tile always triggers Dice Fate card
3. ✅ No more reset-to-start functionality
4. ✅ Special cards all have quantity: 1

**Result:**
- Position 12 now consistently shows Dice Fate
- No more random special card draw at position 12
- Cleaner, more predictable behavior

**Status:** ✅ **COMPLETE AND READY FOR TESTING**
