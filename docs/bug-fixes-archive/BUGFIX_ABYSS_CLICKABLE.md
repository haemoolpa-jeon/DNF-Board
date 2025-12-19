# Bug Fix: Abyss Tile Selector Not Clickable

## Issue

When landing on the Abyss tile, the screen dims and shows "이동할 타일을 선택하세요" (Select a tile to move to), but the tiles cannot be clicked.

## Root Cause

The `.tile-selector-overlay` was covering the entire screen with `z-index: 999`, blocking all clicks to the tiles below it.

## Solution

Applied two fixes:

### 1. Allow Clicks Through Overlay
Added `pointer-events: none` to the overlay so clicks pass through to the tiles.

```css
.tile-selector-overlay {
  ...
  pointer-events: none; /* Allow clicks to pass through */
}
```

### 2. Re-enable Pointer Events for Text
The title and instruction text need to be visible but shouldn't block clicks:

```css
.tile-selector-title,
.tile-selector-instruction {
  ...
  pointer-events: auto; /* Re-enable for text elements */
}
```

### 3. Raise Tiles Above Overlay
Made selectable tiles appear above the overlay:

```css
.tile-selectable {
  ...
  z-index: 1000; /* Above overlay (999) */
}

.tile-selectable:hover {
  ...
  z-index: 1001; /* Even higher on hover */
}
```

## How It Works Now

### Z-Index Layers
```
Layer 1000-1001: Selectable tiles (clickable)
Layer 999: Overlay background (click-through)
Layer 0: Normal game board
```

### Visual Effect
- Screen dims with dark overlay ✓
- Title and instruction text visible ✓
- Tiles glow with purple border ✓
- Tiles are clickable ✓
- Hover effect works ✓

## Testing

1. **Land on Abyss tile** (position 6)
2. **Screen should dim** with message
3. **Tiles should have purple glowing border**
4. **Click any tile** - should work!
5. **Vortex animation plays**
6. **Player teleports to selected tile**

## Files Modified

- `css/popups.css` - Fixed tile-selector-overlay and tile-selectable styles

## Technical Details

### Pointer Events
- `pointer-events: none` - Element doesn't receive click events, clicks pass through
- `pointer-events: auto` - Element receives click events normally

### Z-Index Strategy
- Overlay: 999 (background, click-through)
- Tiles: 1000 (foreground, clickable)
- Hovered tile: 1001 (top-most)

## Before vs After

### Before ❌
```
User clicks tile
  ↓
Click hits overlay (z-index: 999)
  ↓
Overlay blocks click
  ↓
Tile doesn't receive click
  ↓
Nothing happens
```

### After ✓
```
User clicks tile
  ↓
Click passes through overlay (pointer-events: none)
  ↓
Click hits tile (z-index: 1000)
  ↓
Tile receives click
  ↓
Teleport happens!
```

## Additional Benefits

- Tiles have visual feedback (glow, scale on hover)
- Clear indication which tiles are clickable
- Smooth animations
- Professional look and feel

Perfect! ✓
