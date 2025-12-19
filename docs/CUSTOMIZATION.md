# Board Customization Guide

This guide explains how to customize the board background, logo, and card images for your game.

## Quick Start

### 1. Add Your Images

Place your images in the `assets/images/` folder:
- `board-background.jpg` - The background image for the game board
- `logo.png` - The center logo (appears behind cards)
- Card images for the special cards row

### 2. Update the Configuration

Open `js/BoardCustomization.js` and uncomment the example at the bottom, then update with your image paths:

```javascript
document.addEventListener('DOMContentLoaded', () => {
  BoardCustomization.initialize({
    backgroundImage: 'assets/images/board-background.jpg',
    logoImage: 'assets/images/logo.png',
    overlayOpacity: 0.6,  // Adjust darkness (0-1)
    specialCards: {
      mission: 'assets/images/mission-card.jpg',
      golden: 'assets/images/golden-card.jpg',
      penalty: 'assets/images/penalty-card.jpg',
      move: 'assets/images/move-card.jpg',
      luck: 'assets/images/luck-card.jpg'
    }
  });
});
```

## Adjusting the Dark Overlay

You can adjust how dark the overlay is over the background image:

### Method 1: In JavaScript (Recommended)
```javascript
BoardCustomization.setOverlayOpacity(0.7);  // 0 = transparent, 1 = fully dark
```

### Method 2: In CSS
Edit `css/main.css` and change the `--board-overlay-opacity` variable:
```css
:root {
  --board-overlay-opacity: 0.7;  /* Adjust this value */
}
```

## Individual Customization Functions

### Set Background Image
```javascript
BoardCustomization.setBackgroundImage('assets/images/your-background.jpg');
```

### Set Logo Image
```javascript
BoardCustomization.setLogoImage('assets/images/your-logo.png');
```

### Set Overlay Opacity
```javascript
BoardCustomization.setOverlayOpacity(0.5);  // 50% dark
```

### Set Individual Special Card Images
```javascript
BoardCustomization.setSpecialCardImage('mission', 'assets/images/mission.jpg');
BoardCustomization.setSpecialCardImage('golden', 'assets/images/golden.jpg');
BoardCustomization.setSpecialCardImage('penalty', 'assets/images/penalty.jpg');
BoardCustomization.setSpecialCardImage('move', 'assets/images/move.jpg');
BoardCustomization.setSpecialCardImage('luck', 'assets/images/luck.jpg');
```

## Z-Index Layers (Visual Stacking Order)

The board uses the following z-index layers:
1. **Background Image** (z-index: 0) - Bottom layer
2. **Dark Overlay** (z-index: 1) - Above background
3. **Center Logo** (z-index: 2) - Above overlay
4. **Board Tiles** (z-index: 3) - Above logo
5. **Card Popups** (z-index: 9999) - Top layer (always visible)

This ensures that:
- The background and logo stay behind the board tiles
- Card popups always appear on top of everything
- The overlay can be adjusted without affecting other layers

## Tips

1. **Image Formats**: Use JPG for photos, PNG for logos with transparency
2. **Image Size**: Recommended sizes:
   - Background: 1920x1080 or larger
   - Logo: 500x500 or similar (will be scaled to fit)
   - Special cards: 400x600 (portrait orientation)
3. **Overlay Opacity**: Start with 0.6-0.7 for good readability
4. **Testing**: Adjust the overlay opacity until the board tiles are clearly visible

## Example Setup

```javascript
// After adding your images to assets/images/
document.addEventListener('DOMContentLoaded', () => {
  BoardCustomization.initialize({
    backgroundImage: 'assets/images/dungeon-background.jpg',
    logoImage: 'assets/images/game-logo.png',
    overlayOpacity: 0.65,
    specialCards: {
      mission: 'assets/images/cards/mission.jpg',
      golden: 'assets/images/cards/golden.jpg',
      penalty: 'assets/images/cards/penalty.jpg',
      move: 'assets/images/cards/move.jpg',
      luck: 'assets/images/cards/luck.jpg'
    }
  });
});
```
