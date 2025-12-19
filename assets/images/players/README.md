# Player Photos

Place player face photos in this folder to display them as player pieces on the board.

## 📸 Photo Requirements

### File Names
- **Player 1:** `player1.jpg` (or .png, .jpeg)
- **Player 2:** `player2.jpg` (or .png, .jpeg)

### Photo Specifications
- **Format:** JPG, PNG, or JPEG
- **Recommended Size:** 200x200 pixels or larger
- **Aspect Ratio:** Square (1:1) works best
- **File Size:** Keep under 500KB for best performance
- **Quality:** Clear face photo with good lighting

### Photo Tips
- Use a headshot or close-up face photo
- Ensure the face is centered
- Good lighting and contrast
- Avoid busy backgrounds
- Square crop works best (will be displayed as circle)

## 🎨 Fallback Behavior

If photos are not found or fail to load:
- **Player 1:** Red circle (#FF6B6B)
- **Player 2:** Cyan circle (#4ECDC4)

The game will automatically fall back to colored circles if photos are missing.

## 🔧 Configuration

To change photo paths, edit `js/config.js`:

```javascript
players: [
  {
    id: 1,
    name: 'Player 1',
    color: '#FF6B6B',
    photo: 'assets/images/players/player1.jpg',  // Change this path
    startPosition: -1,
    startLap: 1
  },
  {
    id: 2,
    name: 'Player 2',
    color: '#4ECDC4',
    photo: 'assets/images/players/player2.jpg',  // Change this path
    startPosition: -1,
    startLap: 1
  }
]
```

## 📝 Example File Structure

```
assets/images/players/
├── README.md
├── player1.jpg          ← Add your Player 1 photo here
└── player2.jpg          ← Add your Player 2 photo here
```

## 🎬 For Streaming

- Use recognizable photos of the streamers
- Ensure photos are appropriate for broadcast
- Test visibility at different zoom levels
- Photos will be displayed as 32px circles (can be adjusted in CSS)

---

**Note:** Photos are optional. The game works perfectly without them!
