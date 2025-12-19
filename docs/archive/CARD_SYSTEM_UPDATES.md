# Card System Updates

## ✅ **Changes Implemented**

### **1. Golden Card 7 - No Longer Adds to Inventory**

**Card:** `golden_7` - [경품 지급!]

**Before:**
- Action: `add_item`
- Added "9,999세라 x2" to inventory

**After:**
- Action: `instant_prize`
- Shows notification to streamer: "💰 5,000세라를 시청자 1명에게 지급하세요!"
- Does NOT add to inventory
- Streamer manually gives prize to viewer

---

### **2. Special Card 2 - Dice Fate with Input Field**

**Card:** `special_2` - 운명의 주사위

**Before:**
- Action: `teleport_start` (reset to start)

**After:**
- Action: `dice_fate`
- Shows input field for dice result (1-6)
- Executes different actions based on dice value:
  - **1-2:** Penalty Card
  - **3-4:** Mission Card
  - **5:** Golden Card (1x)
  - **6:** Golden Card (2x)

**Implementation:**
- New method: `handleDiceFate(playerId, specialCard)`
- New method: `processDiceFate(playerId)`
- Input field with validation (1-6 only)
- Styled input in popups.css

---

### **3. Item Selection Tracking (Golden Card 8 & Special Card 4)**

**Cards Affected:**
- `golden_8` - [잭팟! 더블 누적!] - Choose any item
- `special_4` - 단진의 랜덤 항아리 - Choose any item (대박 outcome)

**Tracked Items (6 items):**
1. 세라핌 넨드로이드
2. 스노우메이지 쿠션
3. 파워팩킹 지비츠
4. 블루호크 레어 아크릴 당첨 by SSS
5. 스노우메이지 장마우스패드
6. 스트레스볼

**Implementation:**

**CardDeckManager.js:**
- Added `selectedItems` object to track which items have been selected
- New method: `getAvailableItems()` - Returns items not yet selected
- New method: `selectItem(itemName)` - Marks item as selected
- New method: `isItemAvailable(itemName)` - Checks if item can be selected
- New method: `resetSelectedItems()` - Resets for new game

**EventHandler.js:**
- Updated `showItemChoicePopup()` to only show available items
- Updated `selectItem()` to mark items as selected in CardDeckManager
- Shows message if all items already selected

**Behavior:**
- Each item can only be selected ONCE across all golden_8 and special_4 cards
- Once selected, item is hidden/disabled from future selections
- If all 6 items selected, shows "모든 아이템이 이미 선택되었습니다!"

---

## 📋 **New Methods Added**

### **CardDeckManager.js**
```javascript
getAvailableItems()           // Get list of unselected items
selectItem(itemName)          // Mark item as selected
isItemAvailable(itemName)     // Check if item available
resetSelectedItems()          // Reset all items (for game reset)
```

### **EventHandler.js**
```javascript
handleDiceFate(playerId, specialCard)  // Handle dice fate card
processDiceFate(playerId)              // Process dice input result
```

---

## 🎨 **CSS Updates**

**css/popups.css:**
- `.dice-fate-input` - Container for dice input
- `.dice-fate-input label` - Label styling
- `.dice-fate-input-field` - Input field styling
- `.item-choice-grid` - Grid layout for item buttons
- `.item-choice-btn` - Item selection button styling

---

## 🧪 **Testing Checklist**

### **Golden Card 7**
- [ ] Draw golden_7 card
- [ ] Verify notification shows "5,000세라를 시청자 1명에게 지급하세요!"
- [ ] Verify item is NOT added to inventory
- [ ] Verify game continues normally

### **Special Card 2 (Dice Fate)**
- [ ] Land on Reset tile (position 12)
- [ ] Draw special_2 card
- [ ] Verify input field appears
- [ ] Test dice value 1-2 → Penalty card triggers
- [ ] Test dice value 3-4 → Mission card triggers
- [ ] Test dice value 5 → Golden card triggers (1x)
- [ ] Test dice value 6 → Golden card triggers (2x)
- [ ] Test invalid input (0, 7, etc.) → Shows error

### **Item Selection Tracking**
- [ ] Draw golden_8 card
- [ ] Select item #1 (e.g., 세라핌 넨드로이드)
- [ ] Verify item added to inventory
- [ ] Draw golden_8 again
- [ ] Verify item #1 is NOT in selection list
- [ ] Select item #2
- [ ] Repeat until all 6 items selected
- [ ] Draw golden_8 again
- [ ] Verify message "모든 아이템이 이미 선택되었습니다!"
- [ ] Test same behavior with special_4 (Danjin pot - 대박)

---

## 🔄 **Game Reset Behavior**

When game is reset:
- Selected items tracking is NOT automatically reset
- Admin should manually reset if needed
- Consider adding reset button for selected items in admin panel (future enhancement)

---

## 📝 **Summary**

**Files Modified:**
- ✅ `js/CardDeckManager.js` - Item tracking system
- ✅ `js/EventHandler.js` - New handlers and updated logic
- ✅ `css/popups.css` - New styling for dice input and item grid

**All changes synced to dist folder** ✅

**Status:** Ready for testing
