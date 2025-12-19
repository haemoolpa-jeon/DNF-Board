# Danjin Pot & Special Card Number Fix

## 🐛 Bugs Fixed

1. **Danjin pot (special_4) 대박 outcome not working correctly**
2. **Special cards showing "No.?" instead of "0"**

---

## 🎲 1. Danjin Pot Fix

### **Problem:**
When drawing 대박 (bigWin) from Danjin's pot, it was showing wrong text and not executing the correct action.

### **Issues Found:**

#### **Wrong Outcome Text:**
- **Before:** "대박! - 관객 20명 추첨!"
- **Should be:** "스트리머가 원하는 경품을 최종 경품풀에 추가합니다!"

#### **Wrong Action:**
- **Before:** Just logged to console, no actual effect
- **Should be:** Show item selection popup (like Golden Card 8)

---

## ✅ Fix Applied

### **1. Updated Outcome Text (config.js):**

**Before:**
```javascript
const DANJIN_POT_OUTCOMES = {
  bigWin: '대박! - 관객 20명 추첨!',
  midWin: '중박! - 황금 카드 획득!',
  penalty: '꽝! - 스트리머 벌칙!'
};
```

**After:**
```javascript
const DANJIN_POT_OUTCOMES = {
  bigWin: '스트리머가 원하는 경품을 최종 경품풀에 추가합니다!',
  midWin: '황금 카드 효과를 1회 발동합니다!',
  penalty: '스트리머 벌칙이 발동합니다!'
};
```

---

### **2. Updated Action (EventHandler.js):**

**Before:**
```javascript
case 'bigWin':
  // Big win: Audience lottery (no game effect, just for show)
  console.log(`🎉 BIG WIN: Player ${playerId} - 관객 20명 추첨!`);
  // No game state change needed - this is for audience engagement
  break;
```

**After:**
```javascript
case 'bigWin':
  // Big win: Choose any item to add to prize pool
  console.log(`🎉 BIG WIN: Player ${playerId} - 원하는 경품 선택!`);
  await this.showItemChoicePopup(playerId);
  break;
```

---

## 🎯 Danjin Pot Outcomes

### **Complete Flow:**

```
단진의 랜덤 항아리
       ↓
   [3개 항아리 선택]
       ↓
    항아리 깨짐
       ↓
┌──────────────────────┐
│  🎉 대박 (bigWin)    │ → 아이템 선택 팝업 표시
│  ✨ 쪽박 (midWin)    │ → 황금 카드 1장 발동
│  💀 꽝 (penalty)     │ → 벌칙 카드 발동
└──────────────────────┘
```

### **Outcome Details:**

| Outcome | Label | Description | Action |
|---------|-------|-------------|--------|
| **bigWin** | 🎉 대박 | 스트리머가 원하는 경품을 최종 경품풀에 추가합니다! | Show item choice popup (6 items) |
| **midWin** | ✨ 쪽박 | 황금 카드 효과를 1회 발동합니다! | Draw and execute golden card |
| **penalty** | 💀 꽝 | 스트리머 벌칙이 발동합니다! | Draw and execute penalty card |

---

## 🔢 2. Special Card Number Fix

### **Problem:**
Special cards were showing "No.?" instead of a number.

### **Solution:**
Changed all special card number displays from "No.?" to "0".

**Rationale:**
- Special cards only have 1 copy each (quantity: 1)
- They don't need draw count tracking
- "0" is cleaner than "No.?"
- Indicates these are unique/special cards

---

### **Cards Affected:**

All special cards now show "0" instead of "No.?":

1. **Special 1 (Abyss)** - 심연의틈
   - Before: No.?
   - After: 0

2. **Special 2 (Reset/Dice Fate)** - 시간의 문 / 운명의 주사위
   - Before: No.?
   - After: 0

3. **Special 3 (Lucky)** - 신비한 행운
   - Before: No.?
   - After: 0

4. **Special 4 (Danjin)** - 단진의 랜덤 항아리
   - Before: No.?
   - After: 0

5. **Pot Outcomes** - 대박/쪽박/꽝
   - Before: No.?
   - After: 0

---

### **Code Changes:**

**Before:**
```javascript
const cardNumber = specialCard && specialCard.drawNumber ? specialCard.drawNumber : 'No.?';
```

**After:**
```javascript
const cardNumber = specialCard && specialCard.drawNumber ? specialCard.drawNumber : '0';
```

**Applied to:**
- Abyss card display
- Reset card display
- Dice fate card display
- Lucky tile display
- Danjin pot display
- Pot outcome display

---

## 🎨 Visual Examples

### **Before (Wrong):**
```
┌─────────────────────────────┐
│  ✨ 특수 카드 ✨           │
├─────────────────────────────┤
│   [Tarot Card]              │
│                             │
│ 대박! - 관객 20명 추첨!     │ ← Wrong text
│                             │
│ 🏆 No.?        [대박]       │ ← Shows "No.?"
└─────────────────────────────┘
```

### **After (Fixed):**
```
┌─────────────────────────────┐
│  ✨ 특수 카드 ✨           │
├─────────────────────────────┤
│   [Tarot Card]              │
│                             │
│ 스트리머가 원하는 경품을...  │ ← Correct text
│                             │
│ 🏆 0           [🎉 대박]    │ ← Shows "0"
└─────────────────────────────┘
     ↓
[아이템 선택 팝업]              ← Correct action
```

---

## 🧪 Testing

### **Test Danjin Pot:**

1. Land on Danjin tile (position 0)
2. See "단진의 랜덤 항아리" card
3. Click to select pot
4. Choose one of 3 pots
5. Pot breaks and shows outcome

**Test Each Outcome:**

#### **🎉 대박 (bigWin):**
- [ ] Shows text: "스트리머가 원하는 경품을 최종 경품풀에 추가합니다!"
- [ ] Shows card number: "0"
- [ ] After closing, item selection popup appears
- [ ] Can select from 6 available items
- [ ] Selected item added to inventory

#### **✨ 쪽박 (midWin):**
- [ ] Shows text: "황금 카드 효과를 1회 발동합니다!"
- [ ] Shows card number: "0"
- [ ] After closing, golden card is drawn
- [ ] Golden card effect executes

#### **💀 꽝 (penalty):**
- [ ] Shows text: "스트리머 벌칙이 발동합니다!"
- [ ] Shows card number: "0"
- [ ] After closing, penalty card is drawn
- [ ] Penalty effect executes

---

### **Test Special Card Numbers:**

- [ ] Abyss card shows "0"
- [ ] Reset card shows "0"
- [ ] Dice fate card shows "0"
- [ ] Lucky tile card shows "0"
- [ ] Danjin pot card shows "0"
- [ ] All pot outcomes show "0"

---

## 📝 Files Modified

- ✅ `js/config.js` - Updated DANJIN_POT_OUTCOMES text
- ✅ `js/EventHandler.js` - Fixed bigWin action, changed No.? to 0
- ✅ Files copied to `dist/` folder

---

## ✅ Summary

**What Changed:**
1. ✅ Danjin pot 대박 now shows correct text
2. ✅ Danjin pot 대박 now shows item selection popup
3. ✅ All outcome texts updated to match card descriptions
4. ✅ All special cards now show "0" instead of "No.?"

**Result:**
- Danjin pot works correctly for all 3 outcomes
- Special cards have clean number display
- Item selection works for both Golden 8 and Danjin 대박

**Status:** ✅ **COMPLETE AND READY FOR TESTING**
