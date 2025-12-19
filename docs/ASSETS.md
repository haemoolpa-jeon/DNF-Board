# Asset Management Guide

## 📁 Folder Structure

```
assets/images/
├── cards/
│   ├── golden/      ← 14 golden card images
│   ├── mission/     ← 14 mission card images
│   └── penalty/     ← 14 penalty card images
└── tiles/
    └── tile_backgrounds/
        ├── tile_0/  ← Background + character
        ├── tile_1/
        ...
        └── tile_23/
```

## 🎴 Card Images

### Golden Cards (14 files)
Place PNG files in `assets/images/cards/golden/`:
- `golden_1.png` through `golden_14.png`
- **Size**: 300x400px recommended
- **Format**: PNG with transparency

### Mission Cards (14 files)
Place PNG files in `assets/images/cards/mission/`:
- `mission_1.png` through `mission_14.png`
- Same specifications as golden cards

### Penalty Cards (14 files)
Place PNG files in `assets/images/cards/penalty/`:
- `penalty_1.png` through `penalty_14.png`
- Same specifications as golden cards

## 🎯 Tile Background Images

### Structure
Each tile (0-23) has its own folder:
```
tile_backgrounds/
├── tile_0/
│   ├── background.jpg    ← Required
│   └── character.png     ← Optional
├── tile_1/
│   ├── background.jpg
│   └── character.png
...
```

### Image Specifications

**Background Images** (`background.jpg`):
- Format: JPG or PNG
- Size: 200x200px minimum
- Aspect Ratio: 1:1 (square)
- File Size: Under 500KB

**Character Overlays** (`character.png`):
- Format: PNG with transparency
- Size: 150x150px
- Position: Centered on tile
- File Size: Under 200KB

## 🖼️ Board Background

**File**: `assets/images/Background.jpg`
- Applied to game board only
- Appears behind tiles
- Dark overlay (70%) for visibility

## 🚀 Quick Setup

### Create Tile Folders (PowerShell)
```powershell
0..23 | ForEach-Object {
    New-Item -ItemType Directory -Force -Path "assets/images/tiles/tile_backgrounds/tile_$_"
}
```

### Verify Structure
```powershell
Get-ChildItem -Path "assets/images/cards" -Directory
Get-ChildItem -Path "assets/images/tiles/tile_backgrounds" -Directory
```

## ✅ Checklist

### Card Images
- [ ] 14 golden card images
- [ ] 14 mission card images
- [ ] 14 penalty card images

### Tile Images
- [ ] 24 tile folders created
- [ ] Background images added
- [ ] Character overlays added (optional)

### Board Background
- [ ] Background.jpg in assets/images/

## 🔍 Testing

1. Refresh page (Ctrl+F5)
2. Check browser console for 404 errors
3. Verify cards display when drawn
4. Check tile backgrounds on board

## 🐛 Troubleshooting

### Images Not Loading
- Check file paths are correct
- Verify file names match exactly
- Check browser console (F12)
- Ensure correct format (PNG/JPG)

### Images Too Large
- Compress using online tools
- Reduce dimensions
- Convert to appropriate format

---

**Related**: [Customization Guide](CUSTOMIZATION.md)
