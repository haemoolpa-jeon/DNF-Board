# Card Layout Final Update - Icons & Position Swap

## ✅ Changes Implemented

1. **Added decorative icons to card type headers**
2. **Swapped card name and number positions** (number left, name right)

---

## 🎨 New Card Layout

### **Visual Structure:**
```
┌─────────────────────────────────┐
│  💰 황금 카드 💰               │ ← Header with icons
├─────────────────────────────────┤
│   [Card Image]                  │
│                                 │
│   카드 설명 텍스트               │ ← Description (CENTER)
│                                 │
│ 🏆 3/7          [경품 누적!]   │ ← Number (left) & Name (right)
└─────────────────────────────────┘
      [확인 버튼]
```

---

## 🎯 Card Type Icons

### **Icon Assignments:**

| Card Type | Icon | Header Text |
|-----------|------|-------------|
| **Golden** | 💰 | 💰 황금 카드 💰 |
| **Mission** | 🎯 | 🎯 미션 카드 🎯 |
| **Penalty** | ⚠️ | ⚠️ 벌칙 카드 ⚠️ |
| **Move** | 🎲 | 🎲 이동 카드 🎲 |
| **Special** | ✨ | ✨ 특수 카드 ✨ |

### **Icon Meanings:**

- **💰 (Money Bag)** - Golden cards = prizes and rewards
- **🎯 (Target)** - Mission cards = goals to achieve
- **⚠️ (Warning)** - Penalty cards = danger/punishment
- **🎲 (Dice)** - Move cards = movement/chance
- **✨ (Sparkles)** - Special cards = unique/magical effects

---

## 📋 Position Changes

### **Before:**
```
Bottom Overlay:
┌─────────────────────────────────┐
│ [카드 이름]          🏆 3/7     │
│  (left)              (right)    │
└─────────────────────────────────┘
```

### **After:**
```
Bottom Overlay:
┌─────────────────────────────────┐
│ 🏆 3/7          [카드 이름]     │
│  (left)              (right)    │
└─────────────────────────────────┘
```

**Rationale:**
- Card number (with trophy) on left - quick reference
- Card name on right - more prominent position
- Matches DNF card style better

---

## 💻 Implementation Details

### **JavaScript Changes (EventHandler.js)**

**Updated card type headers with icons:**

```javascript
switch(cardType) {
  case 'golden':
    cardTypeHeader = '💰 황금 카드 💰';
    borderColor = '#FDF251';
    break;
  case 'mission':
    cardTypeHeader = '🎯 미션 카드 🎯';
    borderColor = '#60D043';
    break;
  case 'penalty':
    cardTypeHeader = '⚠️ 벌칙 카드 ⚠️';
    borderColor = '#EA3323';
    break;
  case 'move':
    cardTypeHeader = '🎲 이동 카드 🎲';
    borderColor = '#FFFFFF';
    break;
  case 'special':
    cardTypeHeader = '✨ 특수 카드 ✨';
    borderColor = '#2C03F5';
    break;
}
```

**Swapped element order in HTML:**

**Before:**
```html
<div class="card-bottom-overlay">
  <div class="card-name-label">${cardName}</div>
  <div class="card-number-label">${cardNumber}</div>
</div>
```

**After:**
```html
<div class="card-bottom-overlay">
  <div class="card-number-label">${cardNumber}</div>
  <div class="card-name-label">${cardName}</div>
</div>
```

---

### **CSS Changes (popups.css)**

**Added text overflow handling for card name:**

```css
.card-name-label {
  text-align: right;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

This ensures long card names don't break the layout and show "..." if too long.

---

## 🎨 Visual Examples

### **Golden Card:**
```
┌─────────────────────────────────┐
│  💰 황금 카드 💰               │
├─────────────────────────────────┤
│   [Tarot Card - 루크]           │
│                                 │
│ 세라핌 넨드로이드 1개가          │
│ 최종 경품 풀에 추가됩니다!       │
│                                 │
│ 🏆 3/7          [경품 누적!]   │
└─────────────────────────────────┘
```

### **Mission Card:**
```
┌─────────────────────────────────┐
│  🎯 미션 카드 🎯               │
├─────────────────────────────────┤
│   [Tarot Card - 바칼]           │
│                                 │
│ 스트리머를 이겨라!               │
│ 3인 1조 미션                    │
│                                 │
│ 🏆 2/3    [스트리머를 이겨라!]  │
└─────────────────────────────────┘
```

### **Penalty Card:**
```
┌─────────────────────────────────┐
│  ⚠️ 벌칙 카드 ⚠️               │
├─────────────────────────────────┤
│   [Status Effect - 빙결.gif]    │
│                                 │
│ 너무 춥습니다!                   │
│ 다음 턴에 주사위를 굴릴 수 없습니다│
│                                 │
│ 🏆 1/2          [빙결 상태이상!]│
└─────────────────────────────────┘
```

### **Special Card:**
```
┌─────────────────────────────────┐
│  ✨ 특수 카드 ✨               │
├─────────────────────────────────┤
│   [Tarot Card - 힐더]           │
│                                 │
│ 세리아의 신비한 행운!            │
│ 즉시 황금 카드를 2번 연속으로    │
│ 발동합니다!                     │
│                                 │
│ 🏆 1/1          [신비한 행운]   │
└─────────────────────────────────┘
```

---

## 🎯 Benefits

### **1. Visual Clarity**
- Icons instantly identify card type
- Symmetrical header design (icon on both sides)
- Professional, polished appearance

### **2. Better Organization**
- Number on left for quick reference
- Name on right for prominence
- Matches DNF card aesthetic

### **3. Improved UX**
- Icons add visual interest
- Easier to distinguish card types at a glance
- More engaging presentation

---

## 📱 Responsive Behavior

### **Long Card Names:**
- Text truncates with "..." if too long
- Prevents layout breaking
- Maintains clean appearance

### **Small Screens:**
- Icons scale with font size
- Layout remains intact
- All elements visible

---

## 🎨 Icon Design Choices

### **Why These Icons?**

1. **💰 Golden Card** - Universal symbol for money/treasure
2. **🎯 Mission Card** - Represents goals and targets
3. **⚠️ Penalty Card** - Warning symbol, danger ahead
4. **🎲 Move Card** - Dice = chance/movement in games
5. **✨ Special Card** - Sparkles = magic/special effects

All icons are:
- Universally recognizable
- Thematically appropriate
- Visually distinct from each other
- Work well with card colors

---

## 📝 Files Modified

- ✅ `js/EventHandler.js` - Added icons, swapped positions
- ✅ `css/popups.css` - Updated text overflow handling
- ✅ Files copied to `dist/` folder

---

## 🧪 Testing Checklist

### **Icons:**
- [ ] Golden card shows 💰 icons
- [ ] Mission card shows 🎯 icons
- [ ] Penalty card shows ⚠️ icons
- [ ] Move card shows 🎲 icons
- [ ] Special card shows ✨ icons

### **Layout:**
- [ ] Card number appears on left with 🏆
- [ ] Card name appears on right
- [ ] Long names truncate properly
- [ ] Layout doesn't break on small screens

### **Visual:**
- [ ] Icons are visible and clear
- [ ] Header looks balanced
- [ ] Bottom info bar is organized
- [ ] All card types look good

---

## ✅ Status

**COMPLETE AND READY FOR TESTING**

Cards now have:
- ✅ Decorative icons in headers (💰 🎯 ⚠️ 🎲 ✨)
- ✅ Card number on left (🏆 3/7)
- ✅ Card name on right ([경품 누적!])
- ✅ Professional, polished appearance
