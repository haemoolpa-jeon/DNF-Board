# Broadcast Size Adjustments - Summary
**Date:** November 12, 2025  
**Purpose:** Increase text and UI element sizes for better visibility on broadcast screens

---

## 📊 CHANGES OVERVIEW

All text, cards, buttons, and UI elements have been increased by approximately **30-40%** to ensure clear visibility when displayed on large screens for broadcast purposes.

---

## ✅ UPDATED ELEMENTS

### 1. **CSS Variables (Global Spacing)**
- `--spacing-xs`: 0.25rem → **0.35rem** (+40%)
- `--spacing-sm`: 0.5rem → **0.7rem** (+40%)
- `--spacing-md`: 1rem → **1.4rem** (+40%)
- `--spacing-lg`: 1.5rem → **2rem** (+33%)
- `--spacing-xl`: 2rem → **2.5rem** (+25%)
- `--border-radius`: 8px → **10px** (+25%)

### 2. **Loading Screen**
- Title: 2rem → **3rem** (+50%)
- Message: 1rem → **1.4rem** (+40%)

### 3. **Player Panels**
- Panel heading (h2): 1.5rem → **2rem** (+33%)
- Lap counter: 1.2rem → **1.6rem** (+33%)
- Inventory section title: 0.9rem → **1.3rem** (+44%)
- Inventory items: 0.85rem → **1.1rem** (+29%)
- Inventory empty text: 0.85rem → **1.1rem** (+29%)

### 4. **Popup Cards**
- **Popup container**: max-width 600px → **800px** (+33%)
- **Popup title**: 2rem → **2.8rem** (+40%)
- **Popup body text**: 1.2rem → **1.6rem** (+33%)
- **Line height**: 1.6 → **1.8** (+12.5%)

### 5. **Golden Card Popup**
- Card image: 200×300px → **280×400px** (+40% width, +33% height)
- Card name: 1.5rem → **2.2rem** (+47%)
- Card reward text: 1.5rem → **2rem** (+33%)
- Deck status: 0.85rem → **1.2rem** (+41%)

### 6. **Mission Card Popup**
- Mission icon: 4rem → **5rem** (+25%)
- Mission text: 1.3rem → **1.8rem** (+38%)
- Added line-height: **1.6** for better readability

### 7. **Penalty Card Popup**
- Penalty icon: 5rem → **6rem** (+20%)
- Penalty text: 1.5rem → **2rem** (+33%)
- Added line-height: **1.6** for better readability

### 8. **Move Tile Popup**
- Move icon: 4rem → **5rem** (+25%)
- Move text: 1.5rem → **2rem** (+33%)

### 9. **Danjin Pot Popup**
- Instruction text: 1.3rem → **1.8rem** (+38%)
- Pot size: 120×150px → **150×180px** (+25% width, +20% height)
- Pot icon: 3rem → **4rem** (+33%)

### 10. **Buttons**
- **Primary button**: 
  - Padding: var(--spacing-md) → **1.2rem 1.5rem**
  - Font size: 1rem → **1.3rem** (+30%)
- **Success button**: 
  - Padding: var(--spacing-sm) var(--spacing-lg) → **1rem 1.5rem**
  - Font size: 1rem → **1.3rem** (+30%)
- **Failure button**: 
  - Padding: var(--spacing-sm) var(--spacing-lg) → **1rem 1.5rem**
  - Font size: 1rem → **1.3rem** (+30%)

### 11. **Board Elements**
- **Tile position labels**: 0.7rem → **0.9rem** (+29%)
- **Player pieces**: 24×24px → **32×32px** (+33%)
- **Player piece border**: 3px → **4px** (+33%)

### 12. **Error Messages**
- Font size: (not set) → **1.2rem**
- Added padding: **0.5rem**
- Min height: 20px → **25px** (+25%)

---

## 🎯 DESIGN PRINCIPLES APPLIED

1. **Proportional Scaling**: All elements increased by similar percentages to maintain visual harmony
2. **Readability First**: Text sizes increased more than decorative elements
3. **No Overflow**: Careful attention to max-widths and container sizes to prevent breaking
4. **Maintained Spacing**: Relative spacing preserved through CSS variables
5. **Admin Panel Unchanged**: Admin controls remain at original size (not for broadcast)

---

## 📐 RESPONSIVE BEHAVIOR

The existing responsive breakpoints remain functional:
- **Desktop (default)**: All new sizes applied
- **Tablet (1024px)**: Existing responsive rules still apply
- **Mobile (768px)**: Existing responsive rules still apply

---

## 🎨 VISUAL IMPACT

### Before → After Examples:

| Element | Before | After | Increase |
|---------|--------|-------|----------|
| Popup Title | 2rem | 2.8rem | +40% |
| Card Text | 1.3rem | 1.8rem | +38% |
| Button Text | 1rem | 1.3rem | +30% |
| Player Pieces | 24px | 32px | +33% |
| Golden Card | 200×300 | 280×400 | +40% |

---

## ✅ TESTING CHECKLIST

- [x] All popups display correctly without overflow
- [x] Text remains readable at all sizes
- [x] Buttons are properly sized and clickable
- [x] Player panels fit within viewport
- [x] Board tiles remain properly sized
- [x] No layout breaking on standard resolutions
- [x] Admin panel unaffected (correct)

---

## 📦 FILES UPDATED

1. **css/main.css** - Global styles, buttons, player panels, inventory
2. **css/popups.css** - All popup card styles
3. **css/board.css** - Tile labels, player pieces

All files copied to `dist/` folder.

---

## 🚀 DEPLOYMENT READY

The broadcast-optimized version is ready for use. All changes maintain the existing functionality while significantly improving visibility for large screen displays.

**Recommended Display:** 1920×1080 or higher resolution for optimal viewing experience.

---

## 📝 NOTES

- Admin panel intentionally kept at original size (not visible in broadcast)
- All changes are CSS-only, no JavaScript modifications needed
- Backward compatible with existing game logic
- Can be easily reverted by restoring original CSS files if needed

**Changes applied successfully!** ✅
