# Player Photos Feature Guide

## 🎯 Overview

The game now supports displaying player face photos as game pieces on the board. If photos are not available, the game automatically falls back to colored circles.

## 📸 How to Add Player Photos

### Step 1: Prepare Photos
1. Get clear face photos of both players
2. Crop to square aspect ratio (1:1)
3. Recommended size: 200x200 pixels or larger
4. Save as JPG or PNG format
5. Keep file size under 500KB

### Step 2: Add Photos to Game
1. Navigate to `assets/images/players/` folder
2. Add your photos with these exact names:
   - `player1.jpg` (or .png)
   - `player2.jpg` (or .png)

### Step 3: Test
1. Open `index.html` in your browser
2. Player pieces should now show the photos
3. If photos don't load, check browser console (F12) for errors

## 🎨 Customization

### Change Photo Paths
Edit `js/config.js`:

```javascript
players: [
  {
    id: 1,
    name: 'Player 1',
    color: '#FF6B6B',
    photo: 'assets/images/players/player1.jpg',  // Change path here
    startPosition: -1,
    startLap: 1
  },
  {
    id: 2,
    name: 'Player 2',
    color: '#4ECDC4',
    photo: 'assets/images/players/custom-photo.png',  // Custom path
    startPosition: -1,
    startLap: 1
  }
]
```

### Adjust Photo Size
Edit `css/board.css`:

```css
.player-piece {
  width: 32px;   /* Change size here */
  height: 32px;  /* Keep width and height equal */
  /* ... */
}
```

### Change Border Color
Edit `css/board.css`:

```css
.player-piece {
  border: 4px solid white;  /* Change color/width here */
  /* ... */
}
```

## 🔧 Technical Details

### How It Works
1. Game tries to load photo from specified path
2. If successful, photo is displayed as background
3. If failed, falls back to colored circle
4. Console logs success/failure for debugging

### Fallback Colors
- **Player 1:** Red (#FF6B6B)
- **Player 2:** Cyan (#4ECDC4)

### CSS Classes
- `.player-piece` - Base player piece style
- `.player-piece-1` - Player 1 specific styles
- `.player-piece-2` - Player 2 specific styles
- `.has-photo` - Added when photo loads successfully

### Browser Console Messages
- `✅ Player photo loaded: [path]` - Photo loaded successfully
- `⚠️ Player photo not found, using fallback color: [path]` - Photo failed to load

## 🎬 For Streaming

### Best Practices
1. Use high-quality, well-lit photos
2. Ensure faces are clearly visible
3. Test at different zoom levels
4. Use appropriate photos for broadcast
5. Keep file sizes small for quick loading

### Photo Recommendations
- **Headshot:** Close-up of face
- **Background:** Solid color or simple
- **Lighting:** Even, no harsh shadows
- **Expression:** Friendly, recognizable
- **Format:** JPG for photos, PNG for transparency

## 🐛 Troubleshooting

### Photos Not Showing
1. Check file names match exactly (case-sensitive)
2. Verify files are in correct folder
3. Check browser console (F12) for errors
4. Try refreshing page (Ctrl+F5)
5. Verify file format is supported (JPG, PNG, JPEG)

### Photos Look Distorted
1. Use square aspect ratio (1:1)
2. Crop photos before adding
3. Increase resolution if blurry

### Photos Too Large
1. Resize to 200x200 pixels
2. Compress using image editor
3. Convert to JPG for smaller file size

### Wrong Photo Displayed
1. Clear browser cache
2. Check file names match config
3. Verify paths in `js/config.js`

## 📝 Example Setup

### File Structure
```
assets/images/players/
├── README.md
├── player1.jpg          ← Streamer 1 photo
└── player2.jpg          ← Streamer 2 photo
```

### Config Example
```javascript
players: [
  {
    id: 1,
    name: 'Streamer A',
    color: '#FF6B6B',
    photo: 'assets/images/players/player1.jpg',
    startPosition: -1,
    startLap: 1
  },
  {
    id: 2,
    name: 'Streamer B',
    color: '#4ECDC4',
    photo: 'assets/images/players/player2.jpg',
    startPosition: -1,
    startLap: 1
  }
]
```

## 🎉 Tips

- Photos are completely optional
- Game works perfectly without photos
- Easy to switch between photos and colors
- No code changes needed to add/remove photos
- Just add/remove image files

---

**Feature Added:** November 2025  
**Compatibility:** All modern browsers
