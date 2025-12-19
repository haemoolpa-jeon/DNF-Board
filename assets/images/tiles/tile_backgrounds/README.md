# Tile Background Images

## 📁 Folder Structure

Each tile has its own folder (tile_0 through tile_23):

```
tile_backgrounds/
├── tile_0/
│   ├── background.jpg    ← Required
│   └── character.png     ← Optional
├── tile_1/
│   ├── background.jpg
│   └── character.png
...
└── tile_23/
    ├── background.jpg
    └── character.png
```

## 🖼️ Image Requirements

### Background Images (background.jpg)
- **Format**: JPG or PNG
- **Size**: 200x200px minimum
- **Aspect Ratio**: 1:1 (square)
- **File Size**: Under 500KB

### Character Overlays (character.png)
- **Format**: PNG with transparency
- **Size**: 150x150px
- **Position**: Centered on tile
- **File Size**: Under 200KB

## 🎯 Tile Types

- **Tile 0**: Start/Finish (Danjin Pot)
- **Tile 6**: Abyss (Vortex)
- **Tile 12**: Reset (Return to Start)
- **Tile 18**: Luck (Golden Card)
- **Other Tiles**: Mission, Golden, Penalty, Move tiles

## 📖 Full Details

See **TILE_IMAGE_STRUCTURE.md** in the project root for complete details.
