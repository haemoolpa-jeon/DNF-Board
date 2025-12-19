# Tile Layering Fix

## Issue
Character images were appearing behind the board overlay instead of on top of tiles.

## Solution
Fixed z-index layering to ensure proper stacking order.

## Z-Index Hierarchy (Bottom to Top)

```
Layer 0:  Empty cells (middle of board)
Layer 1:  Board overlay + Tile backgrounds
Layer 2:  Board center logo
Layer 3:  Tiles (base)
Layer 4:  Tile characters (monsters/sprites)
Layer 10: Tile position labels + Hover effects
Layer 15: Player pieces
```

## Changes Made

### 1. Tile Container
- Changed `overflow: hidden` → `overflow: visible`
- Allows character images to extend beyond tile bounds if needed
- Maintains z-index: 3 for base tile

### 2. Tile Background Layer
- z-index: 1 (behind everything)
- Added `border-radius` and `overflow: hidden` to background layer
- Opacity: 0.8

### 3. Tile Character Layer
- z-index: 4 (above tile base, below labels)
- Character images have explicit z-index: 4
- Drop shadow applied for depth

### 4. Position Labels
- z-index: 10 (above characters)
- Always visible for debugging

### 5. Player Pieces
- z-index: 15 (topmost layer)
- Always visible above everything
- Removed duplicate z-index declaration

### 6. Hover State
- z-index: 10 when hovered
- Brings tile forward temporarily

## Visual Result

```
┌─────────────────────────────────┐
│  Board Background (z: 0)        │
│  ┌───────────────────────────┐  │
│  │ Board Overlay (z: 1)      │  │
│  │  ┌─────────────────────┐  │  │
│  │  │ Tile (z: 3)         │  │  │
│  │  │  Background (z: 1)  │  │  │
│  │  │  Character (z: 4) ✓ │  │  │ ← Now visible!
│  │  │  Label (z: 10)      │  │  │
│  │  │  Players (z: 15)    │  │  │
│  │  └─────────────────────┘  │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
```

## Testing

1. Refresh page (Ctrl+F5)
2. Check if character images appear on tiles
3. Verify characters are centered
4. Confirm player pieces are visible
5. Test hover effects

## Files Modified

- `css/board.css` - Updated z-index values and overflow settings

---

**Status**: ✅ Fixed
**Date**: November 12, 2025
