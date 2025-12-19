# Card Layout Update - DNF Style

## ✅ Changes Implemented

Updated card layout to match DNF card style reference image.

---

## 🎨 New Layout Structure

### **Previous Layout:**
```
┌─────────────────────────┐
│     황금 카드            │ ← Header
├─────────────────────────┤
│   [Tarot Card Image]    │
│   (dimmed)              │
│                         │
│   카드 설명 텍스트        │ ← Center overlay
│                         │
│ [카드 이름]    [No.###] │ ← Bottom (side by side)
└─────────────────────────┘
```

### **New Layout (DNF Style):**
```
┌─────────────────────────┐
│     황금 카드            │ ← Header (top center)
├─────────────────────────┤
│   [Tarot Card Image]    │
│                         │
│                         │
│                         │
│ ┌─────────────────────┐ │
│ │     레전더리        │ │ ← Card name (right aligned, orange)
│ │ 1회 교환 가능...    │ │ ← Description (left aligned, white)
│ │ 🏆 모험가 명성 221  │ │ ← Card number (left aligned, gold)
│ └─────────────────────┘ │
└─────────────────────────┘
```

---

## 📋 Layout Details

### **1. Top Header (Unchanged)**
- Position: Top center
- Content: Card type (황금 카드, 미션 카드, 벌칙 카드, etc.)
- Style: Colored border matching tile type
- Background: Dark gradient

### **2. Card Image**
- Position: Full card area
- Style: Dimmed with 50% black overlay
- Border: Colored border matching card type

### **3. Bottom Overlay Section (NEW)**
- Position: Bottom of card
- Background: Gradient from black (bottom) to transparent (top)
- Contains 3 elements stacked vertically:

#### **a) Card Name (레전더리 position)**
- Position: Top of overlay, right-aligned
- Font size: 1.5rem
- Color: Orange (#FFA500)
- Style: Bold with strong shadow
- Example: "[경품 누적!]", "[시간의 문]"

#### **b) Card Description**
- Position: Middle of overlay, left-aligned
- Font size: 1.1rem
- Color: White (#FFFFFF)
- Style: Normal weight with shadow
- Example: "세라핌 넨드로이드 1개가 최종 경품 풀에 추가됩니다!"

#### **c) Card Number**
- Position: Bottom of overlay, left-aligned
- Font size: 1.1rem
- Color: Gold (#FFD700)
- Style: Bold with trophy icon (🏆)
- Example: "🏆 No.4237"

---

## 🎨 Visual Styling

### **Bottom Overlay Background:**
```css
background: linear-gradient(
  to top, 
  rgba(0, 0, 0, 0.95) 0%,      /* Solid black at bottom */
  rgba(0, 0, 0, 0.85) 70%,     /* Semi-transparent */
  transparent 100%              /* Fade to transparent */
);
```

### **Card Name (Orange):**
```css
font-size: 1.5rem;
color: #FFA500;
text-align: right;
font-weight: bold;
```

### **Card Description (White):**
```css
font-size: 1.1rem;
color: #FFFFFF;
text-align: left;
font-weight: normal;
```

### **Card Number (Gold with Trophy):**
```css
font-size: 1.1rem;
color: #FFD700;
text-align: left;
font-weight: bold;
::before { content: '🏆'; }
```

---

## 📝 Code Changes

### **JavaScript (EventHandler.js)**

**Updated `generateCardImageHTML()` method:**

**Before:**
```javascript
return `
  <div class="card-full-display">
    <div class="card-image-dimmed">
      <img src="${imagePath}">
    </div>
    <div class="card-text-overlay">
      <div class="card-description-text">${cardDescription}</div>
    </div>
    <div class="card-bottom-info">
      <div class="card-name-label">${cardName}</div>
      <div class="card-number-label">${cardNumber}</div>
    </div>
  </div>
`;
```

**After:**
```javascript
return `
  <div class="card-full-display">
    <div class="card-image-dimmed">
      <img src="${imagePath}">
    </div>
    <div class="card-bottom-overlay">
      <div class="card-name-label">${cardName}</div>
      <div class="card-description-text">${cardDescription}</div>
      <div class="card-number-label">${cardNumber}</div>
    </div>
  </div>
`;
```

### **CSS (popups.css)**

**Removed:**
- `.card-text-overlay` (center overlay)
- `.card-bottom-info` (side-by-side layout)

**Added:**
- `.card-bottom-overlay` - Bottom gradient section
- Updated `.card-name-label` - Orange, right-aligned
- Updated `.card-description-text` - White, left-aligned, smaller
- Updated `.card-number-label` - Gold, left-aligned, with trophy icon

---

## 🎯 Result

The card now matches the DNF card style with:
- ✅ Card type header at top center
- ✅ Full card image with dimmed overlay
- ✅ Bottom gradient section with 3 stacked elements
- ✅ Card name in orange (레전더리 position)
- ✅ Description in white below name
- ✅ Card number with trophy icon at bottom left
- ✅ Professional DNF aesthetic

---

## 📂 Files Modified

- ✅ `js/EventHandler.js` - Updated card HTML structure
- ✅ `css/popups.css` - Updated card styling
- ✅ Files copied to `dist/` folder

---

## ✅ Status

**COMPLETE AND READY FOR TESTING**

All cards now display with the new DNF-style layout matching your reference image!
