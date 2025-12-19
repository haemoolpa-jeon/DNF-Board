# Tile Character Visibility Fix

## Issue
Character images were not visible because the background was too bright, washing out the character sprites.

## Solution
Added darker overlay and improved contrast to make characters stand out.

## Changes Made

### 1. Reduced Background Opacity
**Before**: `opacity: 0.8`
**After**: `opacity: 0.6`

Makes the background image less dominant.

### 2. Added Dark Overlay to Background
```css
.tile-background::after {
  background: rgba(0, 0, 0, 0.4);
}
```

Adds a 40% dark overlay on top of the background image, creating better contrast for the character.

### 3. Darker Tile Base Color
**Before**: `background-color: var(--background-color)`
**After**: `background-color: rgba(20, 20, 30, 0.9)`

Provides a dark base color that shows through the semi-transparent background.

### 4. Enhanced Character Shadow
**Before**: Single drop shadow
**After**: Double drop shadow with glow
```css
filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.8)) 
        drop-shadow(0 0 10px rgba(255, 255, 255, 0.1));
```

- Stronger black shadow for depth
- Subtle white glow for edge definition

## Visual Result

### Before
```
┌─────────────────────┐
│ Bright Background   │
│   (Character lost)  │ ← Character washed out
└─────────────────────┘
```

### After
```
┌─────────────────────┐
│ Dimmed Background   │
│  + Dark Overlay     │
│   [Character] ✓     │ ← Character clearly visible
└─────────────────────┘
```

## Layer Structure

```
Tile Base (dark gray)
  ↓
Background Image (60% opacity)
  ↓
Dark Overlay (40% black)
  ↓
Character Image (with enhanced shadow)
  ↓
Player Pieces
```

## Customization

If you want to adjust the darkness:

### Make Background Darker
```css
.tile-background::after {
  background: rgba(0, 0, 0, 0.6); /* Increase from 0.4 */
}
```

### Make Background Lighter
```css
.tile-background::after {
  background: rgba(0, 0, 0, 0.2); /* Decrease from 0.4 */
}
```

### Adjust Background Image Opacity
```css
.tile-background {
  opacity: 0.5; /* Lower = darker */
}
```

## Testing

1. Refresh page (Ctrl+F5)
2. Check if characters are clearly visible
3. Verify background is not too dark
4. Confirm borders are still visible
5. Test with different tile types

## Files Modified

- `css/board.css` - Updated background opacity and added dark overlay

---

**Status**: ✅ Fixed
**Date**: November 12, 2025
**Result**: Characters now clearly visible with better contrast
