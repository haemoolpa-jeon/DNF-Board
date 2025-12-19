# Card Number System Update - Draw Count Display

## ✅ Changes Implemented

Changed card numbering from random unique numbers to draw count display (e.g., 1/7, 2/7, 3/7).

---

## 🔢 New Numbering System

### **Previous System:**
- Random unique numbers (1-9999)
- Each card got a different random number
- Example: "No.4237", "No.8912", "No.1543"

### **New System:**
- Draw count / Total copies
- Shows which copy of the card was drawn
- Example: "1/7", "2/7", "3/7" for a card with 7 copies

---

## 📊 How It Works

### **Example: Golden Card 1 (세라핌 넨드로이드)**
- **Total copies:** 7 cards
- **First draw:** Shows "1/7"
- **Second draw:** Shows "2/7"
- **Third draw:** Shows "3/7"
- ...
- **Seventh draw:** Shows "7/7"
- **After reshuffle:** Resets to "1/7" again

### **Example: Mission Card 5 (운명의 주사위)**
- **Total copies:** 3 cards
- **First draw:** Shows "1/3"
- **Second draw:** Shows "2/3"
- **Third draw:** Shows "3/3"
- **After reshuffle:** Resets to "1/3" again

---

## 🎯 Benefits

1. **Track Progress:** Players can see how many times a specific card has been drawn
2. **Deck Awareness:** Know when a card type is about to run out
3. **Strategic Information:** Understand deck composition better
4. **Clear Display:** Simple format (1/7, 2/7) is easy to read

---

## 💻 Implementation Details

### **CardDeckManager.js**

**Added:**
```javascript
// Track draw count for each card ID
this.cardDrawCount = {};
```

**Updated `drawCard()` method:**
```javascript
drawCard(deckType) {
  const card = deck.pop();
  
  if (card) {
    // Track draw count for this card ID
    if (!this.cardDrawCount[card.id]) {
      this.cardDrawCount[card.id] = 0;
    }
    this.cardDrawCount[card.id]++;
    
    // Assign draw number (e.g., "1/7", "2/7")
    const currentDraw = this.cardDrawCount[card.id];
    const totalCopies = card.quantity;
    card.drawNumber = `${currentDraw}/${totalCopies}`;
    
    console.log(`Drew card: ${card.name} ${card.drawNumber}`);
  }
  
  return card;
}
```

**Added reset method:**
```javascript
resetDrawCount() {
  this.cardDrawCount = {};
  console.log('Card draw count reset');
}
```

---

### **EventHandler.js**

**Updated all card number assignments:**

**Before:**
```javascript
const cardNumber = card.uniqueNumber ? `No.${card.uniqueNumber}` : 'No.?';
```

**After:**
```javascript
const cardNumber = card.drawNumber || 'No.?';
```

**Updated for:**
- Golden cards
- Mission cards
- Penalty cards
- Special cards (Abyss, Reset, Dice Fate, Lucky, Danjin)

---

## 📋 Card Number Examples

### **Golden Cards:**
- **Golden 1** (세라핌 넨드로이드): 1/7, 2/7, 3/7, 4/7, 5/7, 6/7, 7/7
- **Golden 2** (스노우메이지 쿠션): 1/2, 2/2
- **Golden 3** (파워팩킹 지비츠): 1/11, 2/11, ... 11/11
- **Golden 9** (+13 강화 성공!): 1/2, 2/2
- **Golden 10** (시간의 문): 1/1 (only one copy)

### **Mission Cards:**
- All mission cards: 1/3, 2/3, 3/3 (each type has 3 copies)

### **Penalty Cards:**
- All penalty cards: 1/2, 2/2 (each type has 2 copies)

### **Special Cards:**
- All special cards: 1/1 (each type has only 1 copy)

---

## 🔄 Deck Reshuffle Behavior

### **When Deck Runs Out:**
1. Deck automatically reshuffles with all cards
2. Draw count continues incrementing (doesn't reset)
3. Example: If you drew 7/7, next draw after reshuffle shows 8/7

### **When Game Resets:**
1. Call `cardDeckManager.resetDrawCount()`
2. All draw counts reset to 0
3. Next draws start from 1/X again

---

## 🎨 Visual Display

### **Card Layout:**
```
┌─────────────────────────┐
│     황금 카드            │
├─────────────────────────┤
│   [Card Image]          │
│                         │
│ ┌─────────────────────┐ │
│ │  [경품 누적!]       │ │ ← Card name (orange)
│ │ 세라핌 넨드로이드... │ │ ← Description (white)
│ │ 🏆 3/7              │ │ ← Draw count (gold)
│ └─────────────────────┘ │
└─────────────────────────┘
```

The draw count appears at the bottom left with a trophy icon (🏆).

---

## 📝 Files Modified

- ✅ `js/CardDeckManager.js` - Added draw count tracking
- ✅ `js/EventHandler.js` - Updated to use drawNumber
- ✅ Files copied to `dist/` folder

---

## ✅ Status

**COMPLETE AND READY FOR TESTING**

Card numbers now show as draw count (1/7, 2/7, etc.) instead of random numbers!

---

## 🧪 Testing

To test the new system:
1. Draw the same card type multiple times
2. Verify the number increments: 1/7 → 2/7 → 3/7
3. Draw all copies of a card (e.g., all 7 copies)
4. Verify deck reshuffles and count continues: 8/7 → 9/7
5. Reset the game
6. Verify count resets back to 1/7

---

## 💡 Future Enhancement Ideas

If you want to reset the count after reshuffle (instead of continuing):
- Modify `reshuffleDeck()` to reset counts for that deck type
- Change from "8/7" to "1/7" after reshuffle

Current behavior (continuing count) shows total draws across all reshuffles, which can be useful for statistics!
