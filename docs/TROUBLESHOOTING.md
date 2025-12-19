# Troubleshooting Guide

## 🎴 Card System Issues

### Cards Not Drawing

**Symptoms**: Nothing happens when landing on golden card tile

**Solutions**:
1. Open browser console (F12)
2. Look for error messages
3. Check if `window.game` is defined
4. Verify CardDeckManager initialized
5. Hard refresh (Ctrl+F5)

**Console Check**:
```javascript
window.game.cardDeckManager.getRemainingCards('golden')
```

### No Cards Available

**Symptoms**: "No golden cards available" error

**Solutions**:
1. Open admin panel
2. Check "Card Deck Status"
3. Click "Reshuffle Golden"
4. Verify count increases

### Card Popup Not Showing

**Symptoms**: Card drawn but popup doesn't appear

**Solutions**:
1. Check console for errors
2. Verify popup elements exist
3. Check z-index of popup
4. Refresh page

## 🎁 Inventory Issues

### Items Not Adding

**Symptoms**: Card drawn but item doesn't appear

**Solutions**:
1. Check player panel for inventory
2. Click "View P1/P2" in admin
3. Check console for errors
4. Verify InventoryManager initialized

**Console Check**:
```javascript
window.game.inventoryManager.getInventory(1)
```

### Inventory Not Displaying

**Symptoms**: Inventory section empty or missing

**Solutions**:
1. Check if items were actually added
2. Refresh page
3. Check CSS is loaded
4. Verify HTML elements exist

### Panel Expanding

**Symptoms**: Player panel gets wider with long text

**Solutions**:
- Already fixed in latest version
- Panel width is now fixed at 280px
- Text wraps automatically
- Refresh page to apply fix

## 🎮 Game Issues

### Game Won't Start

**Symptoms**: Loading screen stuck or error

**Solutions**:
1. Check browser console
2. Verify all files loaded
3. Check internet connection
4. Clear browser cache
5. Try different browser

### Dice Not Rolling

**Symptoms**: Click roll but nothing happens

**Solutions**:
1. Check if it's your turn
2. Verify dice input enabled
3. Check console for errors
4. Refresh page

### Player Not Moving

**Symptoms**: Dice rolls but player doesn't move

**Solutions**:
1. Check console for errors
2. Verify MovementController initialized
3. Check player position in console
4. Refresh page

## 🖼️ Visual Issues

### Background Not Showing

**Symptoms**: Board background image missing

**Solutions**:
1. Verify `Background.jpg` exists
2. Check file path in CSS
3. Hard refresh (Ctrl+F5)
4. Check browser console for 404

### Tiles Not Visible

**Symptoms**: Can't see tiles on board

**Solutions**:
1. Check overlay opacity
2. Adjust in BoardCustomization
3. Verify CSS loaded
4. Check z-index values

### Speech Bubbles Missing

**Symptoms**: No indicators on tiles

**Solutions**:
1. Check if feature is enabled
2. Click "Turn On" in admin panel
3. Verify NotificationManager loaded
4. Refresh page

## 🔊 Audio Issues

### No Sound

**Symptoms**: Game is silent

**Solutions**:
1. Check mute button (speaker icon)
2. Verify volume slider not at 0
3. Check browser audio permissions
4. Verify audio files exist

### Audio Files Not Loading

**Symptoms**: Console shows 404 errors

**Solutions**:
1. Check audio files in assets/audio/
2. Verify file paths in config
3. Check file formats supported
4. Re-download audio files

## 🎛️ Admin Panel Issues

### Admin Controls Not Working

**Symptoms**: Buttons don't respond

**Solutions**:
1. Refresh page
2. Check console for errors
3. Verify AdminInventoryManager loaded
4. Check JavaScript enabled

### Deck Status Not Updating

**Symptoms**: Card counts don't change

**Solutions**:
1. Wait 5 seconds (auto-update)
2. Manually reshuffle deck
3. Check console for errors
4. Refresh page

## 🌐 Browser Issues

### Page Not Loading

**Solutions**:
1. Clear browser cache
2. Disable browser extensions
3. Try incognito/private mode
4. Try different browser

### Performance Issues

**Solutions**:
1. Close other tabs
2. Disable browser extensions
3. Check system resources
4. Use modern browser

## 🔧 Quick Fixes

### Universal Solutions

1. **Hard Refresh**: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
2. **Clear Cache**: Browser settings → Clear cache
3. **Check Console**: F12 → Console tab
4. **Restart Browser**: Close and reopen

### Console Commands

**Check game state**:
```javascript
window.game
```

**Check card deck**:
```javascript
window.game.cardDeckManager.getRemainingCards('golden')
```

**Check inventory**:
```javascript
window.game.inventoryManager.getInventory(1)
```

**Reshuffle deck**:
```javascript
window.game.cardDeckManager.reshuffleDeck('golden')
```

## 📝 Reporting Issues

When reporting issues, include:
1. Browser and version
2. Console error messages
3. Steps to reproduce
4. Screenshots if applicable
5. What you expected vs what happened

## 🆘 Still Need Help?

1. Check all documentation in `/docs`
2. Review console errors carefully
3. Try on different browser
4. Check if issue is reproducible

---

**Related**: [User Guide](USER_GUIDE.md) | [Admin Guide](ADMIN_GUIDE.md) | [Quick Start](QUICK_START.md)
