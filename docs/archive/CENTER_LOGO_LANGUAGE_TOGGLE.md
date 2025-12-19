# Center Logo with Language Toggle

## ✅ What Was Added

A center board logo with Korean/English language toggle in the admin panel.

## 🎯 Features

### Center Logo Display
- Logo displayed in the center of the game board
- Positioned above tiles but below popups
- Supports multiple formats (PNG, JPG, GIF)
- Automatic format detection

### Language Toggle
- Switch between Korean (🇰🇷) and English (🇺🇸)
- Admin panel control buttons
- Active state indication
- Instant logo switching

## 📁 File Structure

Place your logo files in the assets/images folder:

```
assets/images/
├── background_logo_kr.png    ← Korean logo
├── background_logo_en.png    ← English logo
```

**Supported formats**:
- `background_logo_kr.png` (or .jpg or .gif)
- `background_logo_en.png` (or .jpg or .gif)

## 🎨 Logo Specifications

### Recommended Size
- **Width**: 300-400px
- **Height**: 300-400px
- **Format**: PNG (for transparency)
- **File Size**: Under 500KB

### Design Tips
- Use transparent background (PNG)
- Keep design simple and clear
- Ensure visibility on dark background
- Consider board overlay (70% dark)

## 🎛️ Admin Controls

### Location
Admin Panel → "🌐 Center Logo" section

### Buttons
- **🇰🇷 Korean**: Show Korean logo
- **🇺🇸 English**: Show English logo

### Active State
- Active button: Highlighted in primary color
- Inactive button: Dimmed (60% opacity)

## 🔄 How It Works

### Automatic Format Detection

The system tries formats in this order:
1. **PNG** (`.png`) - Best for transparency
2. **JPG** (`.jpg`) - Fallback
3. **GIF** (`.gif`) - Supports animation

### Language Switching

1. Click language button in admin panel
2. System loads corresponding logo file
3. Logo updates instantly
4. Button state updates

### Console Logging

```
Setting logo language to: kr
✅ Logo loaded: kr (png)
```

## 🎨 CSS Styling

### Logo Position
- Centered on board
- 40% of board size (max)
- Z-index: 2 (above overlay, below tiles)
- 90% opacity

### Responsive
- Scales with board size
- Maintains aspect ratio
- Always centered

## 💻 JavaScript API

### LogoManager Methods

```javascript
// Get logo manager instance
const logoManager = window.game.logoManager;

// Set language
logoManager.setLanguage('kr');  // or 'en'

// Get current language
const lang = logoManager.getCurrentLanguage();

// Hide logo
logoManager.hideLogo();

// Show logo
logoManager.showLogo();
```

## 🎯 Usage Examples

### Example 1: PNG Logos
```
assets/images/
├── background_logo_kr.png    ← Korean version
├── background_logo_en.png    ← English version
```

### Example 2: Animated GIF Logos
```
assets/images/
├── background_logo_kr.gif    ← Animated Korean logo
├── background_logo_en.gif    ← Animated English logo
```

### Example 3: Mixed Formats
```
assets/images/
├── background_logo_kr.png    ← Static Korean logo
├── background_logo_en.gif    ← Animated English logo
```

## 🔍 Testing

1. **Add logo files** to `assets/images/`
2. **Refresh page** (Ctrl+F5)
3. **Check center of board** - Korean logo should appear
4. **Open admin panel** - Find "🌐 Center Logo" section
5. **Click English button** - Logo should switch
6. **Click Korean button** - Logo should switch back

## 🐛 Troubleshooting

### Logo Not Showing?

**Check**:
1. File names: Must be exactly `background_logo_kr` and `background_logo_en`
2. File location: Must be in `assets/images/` folder
3. File format: Must be .png, .jpg, or .gif
4. Console: Check for error messages (F12)

**Console Check**:
```javascript
window.game.logoManager.getCurrentLanguage()
```

### Logo Too Large/Small?

The logo is automatically sized to 40% of board size. To adjust:

**CSS** (`css/board.css`):
```css
.board-center-logo {
  max-width: 50%;  /* Increase from 40% */
  max-height: 50%;
}
```

### Logo Not Centered?

The logo uses absolute positioning with transform. Check:
```css
.board-center-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

### Wrong Language Loading?

Default language is Korean. To change default:

**JavaScript** (`js/LogoManager.js`):
```javascript
this.currentLanguage = 'en'; // Change from 'kr'
```

## 🎨 Customization

### Change Logo Opacity

**CSS** (`css/board.css`):
```css
.board-center-logo {
  opacity: 1.0; /* Increase from 0.9 */
}
```

### Change Logo Size

**CSS** (`css/board.css`):
```css
.board-center-logo {
  max-width: 50%;  /* Increase from 40% */
  max-height: 50%;
}
```

### Add More Languages

1. **Add logo files**:
   - `background_logo_jp.png` (Japanese)
   - `background_logo_cn.png` (Chinese)

2. **Add buttons** in HTML
3. **Update LogoManager** to handle new languages

## 📊 File Checklist

- [ ] `background_logo_kr.png` added to `assets/images/`
- [ ] `background_logo_en.png` added to `assets/images/`
- [ ] Files are correct format (PNG/JPG/GIF)
- [ ] Files are under 500KB
- [ ] Tested Korean button
- [ ] Tested English button
- [ ] Logo appears centered
- [ ] Logo is visible on dark background

## ✅ Summary

- ✅ **Center logo** displayed on board
- ✅ **Language toggle** in admin panel (Korean/English)
- ✅ **Multi-format support** (PNG, JPG, GIF)
- ✅ **Automatic detection** of available formats
- ✅ **Instant switching** between languages
- ✅ **Active state indication** on buttons
- ✅ **Console logging** for debugging

---

**Status**: ✅ Complete
**Date**: November 12, 2025
**Files**: Place `background_logo_kr` and `background_logo_en` in `assets/images/`
