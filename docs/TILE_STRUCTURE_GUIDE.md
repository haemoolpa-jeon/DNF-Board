# Tile Structure Guide

## 🎯 Tile Display System

Each tile now displays with **3 layers**:

1. **Colored Border** - Based on tile type (green, yellow, red, white, blue)
2. **Background Image** - Dungeon/environment background
3. **Character Image** - Monster/character centered on top

## 📁 Folder Structure

```
assets/images/tiles/tile_backgrounds/
├── tile_0/
│   ├── background.jpg    ← Background image
│   └── character.png     ← Character/monster (transparent PNG)
├── tile_1/
│   ├── background.jpg
│   └── character.png
├── tile_2/
│   ├── background.jpg
│   └── character.png
...
└── tile_23/
    ├── background.jpg
    └── character.png
```

## 🎨 Visual Structure

```
┌─────────────────────────────┐
│  Colored Border (4px)       │  ← Tile type color
│  ┌─────────────────────┐    │
│  │ Background Image    │    │  ← Dungeon background
│  │                     │    │
│  │    ┌─────────┐      │    │
│  │    │Character│      │    │  ← Monster/character
│  │    │  Image  │      │    │     (centered, 70% size)
│  │    └─────────┘      │    │
│  │                     │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

## 🎨 Border Colors by Tile Type

| Tile Type | Border Color | Hex Code | Example |
|-----------|--------------|----------|---------|
| Mission | Green | #60D043 | ❓ tiles |
| Golden | Yellow | #FDF251 | ✨ tiles |
| Penalty | Red | #EA3323 | 💀 tiles |
| Move | White | #FFFFFF | ➡️ tiles |
| Special (Corners) | Blue | #2C03F5 | 🏺🌀⏪🍀 |

## 📐 Image Specifications

### Background Images (`background.jpg`)
- **File**: `background.jpg`
- **Format**: JPG or PNG
- **Size**: 200x200px minimum (square)
- **Aspect Ratio**: 1:1
- **Content**: Dungeon environment, dark atmosphere
- **Opacity**: Will be displayed at 80% opacity
- **File Size**: Under 500KB

### Character Images (`character.png`)
- **File**: `character.png`
- **Format**: PNG with transparency
- **Size**: 150x150px recommended
- **Background**: Transparent
- **Content**: Monster/character/icon
- **Position**: Will be centered automatically
- **Size on Tile**: 70% of tile size
- **File Size**: Under 200KB
- **Effect**: Drop shadow applied automatically

## 🎯 Tile Positions

### Corner Tiles (Special - Blue Border)
- **Tile 0**: Danjin Pot (Start/Finish)
- **Tile 6**: Abyss (Vortex)
- **Tile 12**: Reset (Return to Start)
- **Tile 18**: Luck (Golden Card)

### Regular Tiles
- **Tiles 1, 2, 5, 8, 11, 14, 17, 20**: Mission (Green)
- **Tiles 3, 9, 15, 21**: Golden (Yellow)
- **Tiles 4, 10, 16, 22**: Penalty (Red)
- **Tiles 7, 13, 19, 23**: Move (White)

## 📝 How to Add Images

### Step 1: Prepare Images

**Background Images**:
- Create or find dungeon/environment images
- Resize to 200x200px
- Save as JPG
- Keep file size under 500KB

**Character Images**:
- Extract monster/character sprites
- Remove background (make transparent)
- Resize to ~150x150px
- Save as PNG
- Keep file size under 200KB

### Step 2: Place in Folders

For each tile (0-23):
1. Navigate to `assets/images/tiles/tile_backgrounds/tile_X/`
2. Add `background.jpg`
3. Add `character.png` (optional but recommended)

### Step 3: Test

1. Refresh the game (Ctrl+F5)
2. Check if images load
3. Verify character is centered
4. Check border colors match tile type

## 🎨 Design Tips

### Background Images
- Use dark, atmospheric dungeon scenes
- Avoid too much detail (will be at 80% opacity)
- Match the game's fantasy theme
- Consider tile type when choosing background

### Character Images
- Use high-contrast sprites
- Ensure character is clearly visible
- Center the character in the image
- Use transparent background
- Add slight padding around character

### Color Coordination
- Mission tiles: Use green-themed monsters
- Golden tiles: Use treasure/reward imagery
- Penalty tiles: Use dangerous/scary monsters
- Move tiles: Use directional/movement imagery
- Special tiles: Use unique/powerful characters

## 🔍 Fallback Behavior

**If images are missing**:
- Background: Tile shows with colored border only
- Character: No character displayed (graceful degradation)
- Game: Continues to work normally

**Error Handling**:
- Images that fail to load are hidden automatically
- No broken image icons shown
- Console logs any loading errors

## 📊 Example Setup

### Tile 0 (Danjin Pot - Blue Border)
```
tile_0/
├── background.jpg    ← Dark dungeon with pots
└── character.png     ← Danjin pot sprite
```

### Tile 1 (Mission - Green Border)
```
tile_1/
├── background.jpg    ← Forest/dungeon scene
└── character.png     ← Monster sprite
```

### Tile 3 (Golden - Yellow Border)
```
tile_3/
├── background.jpg    ← Treasure room scene
└── character.png     ← Treasure chest/golden item
```

## 🚀 Quick Setup Script

Create all folders at once (PowerShell):

```powershell
0..23 | ForEach-Object {
    $path = "assets/images/tiles/tile_backgrounds/tile_$_"
    New-Item -ItemType Directory -Force -Path $path
    Write-Host "Created: $path"
}
```

## ✅ Checklist

For each tile (0-23):
- [ ] Folder created: `tile_X/`
- [ ] Background added: `background.jpg`
- [ ] Character added: `character.png`
- [ ] Images optimized (file size)
- [ ] Tested in game
- [ ] Border color correct

## 🎯 Priority Tiles

Start with these tiles for best visual impact:

1. **Tile 0** (Danjin Pot) - Start tile, most visible
2. **Tile 6** (Abyss) - Special effect tile
3. **Tile 12** (Reset) - Special effect tile
4. **Tile 18** (Luck) - Special effect tile
5. **Tiles 3, 9, 15, 21** (Golden) - Important reward tiles

## 🐛 Troubleshooting

### Images Not Showing
- Check file paths are correct
- Verify file names: `background.jpg` and `character.png`
- Check file formats (JPG for background, PNG for character)
- Hard refresh browser (Ctrl+F5)

### Character Not Centered
- Already handled by CSS
- Character will be centered automatically
- Ensure image has transparent background

### Border Color Wrong
- Border color is based on tile type in code
- Check tile configuration in `js/config.js`
- Verify tile type assignment

---

**Related**: [Assets Guide](ASSETS.md) | [Customization Guide](CUSTOMIZATION.md)
