# Player Name Editor Feature

## 🎯 Overview

Admins can now easily edit player names directly in the admin panel. The current player's name is displayed prominently in the turn indicator, making it clear whose turn it is when rolling the dice.

## ✨ Features

### 1. Editable Player Names
- Text input fields in the Player Info section
- Real-time updates as you type
- Maximum 20 characters per name
- Placeholder text for guidance

### 2. Turn Indicator
- Shows current player's name in large, colored text
- Player 1: Red color (#FF6B6B)
- Player 2: Cyan color (#4ECDC4)
- Updates automatically when names change

### 3. Persistent Names
- Names are saved to browser localStorage
- Automatically restored when page reloads
- No need to re-enter names each session

## 📝 How to Use

### Changing Player Names

1. **Locate Player Info Section:**
   - Find "플레이어 정보" in the admin panel
   - You'll see two text input fields

2. **Edit Names:**
   - Click on the input field
   - Type the new player name
   - Press Enter or click outside to confirm

3. **See Updates:**
   - Turn indicator updates immediately
   - Name is saved automatically
   - Persists across page reloads

### Example Names
- Streamer names: "철수", "영희"
- Team names: "Red Team", "Blue Team"
- Character names: "Slayer", "Mage"
- Any custom names up to 20 characters

## 🎨 Visual Design

### Input Fields
- Semi-transparent background
- Subtle border
- Glowing effect on focus (cyan)
- SCDream4 font for consistency
- Responsive sizing

### Turn Indicator
- Large, bold player name
- Color-coded by player
- Centered in admin panel
- Easy to read at a glance

## 🔧 Technical Details

### Implementation
- **HTML:** Text input fields in admin panel
- **CSS:** Styled with focus effects and transitions
- **JavaScript:** Real-time event listeners and localStorage

### Data Storage
- **Key:** `player1Name`, `player2Name`
- **Storage:** Browser localStorage
- **Persistence:** Survives page reloads
- **Scope:** Per-browser (not shared across devices)

### Event Flow
1. User types in input field
2. `input` event fires
3. `handlePlayerNameChange()` called
4. Player name updated in game state
5. Turn indicator refreshed
6. Name saved to localStorage

## 💡 Use Cases

### For Streaming
- Display actual streamer names
- Show team names for team battles
- Use character names for roleplay
- Easy identification for viewers

### For Events
- Tournament player names
- Guest streamer names
- Community member names
- Quick name changes between matches

### For Testing
- Test different name lengths
- Verify UI with various names
- Debug with specific player names

## 🎬 Admin Workflow

### Before Game Starts
1. Enter player names in admin panel
2. Verify names appear in turn indicator
3. Start the game

### During Game
- Turn indicator shows whose turn it is
- Clear visual feedback with color coding
- No confusion about current player

### Between Games
- Names persist automatically
- Change names for new players
- No need to reconfigure

## 🔍 Troubleshooting

### Names Not Saving
- Check browser localStorage is enabled
- Try clearing cache and reloading
- Verify JavaScript is enabled

### Names Not Updating
- Refresh the page
- Check browser console for errors
- Verify input fields are not disabled

### Turn Indicator Not Showing Name
- Check that names are entered
- Verify turn indicator element exists
- Refresh page to reload state

## 📱 Responsive Design

### Desktop
- Full-width input fields
- Clear, readable text
- Comfortable spacing

### Tablet/Mobile
- Responsive input sizing
- Touch-friendly targets
- Maintains readability

## 🎨 Customization

### Change Input Styling
Edit `css/main.css`:

```css
.player-name-input {
  font-size: 0.85rem;        /* Text size */
  padding: 0.3rem 0.5rem;    /* Inner spacing */
  background: rgba(255, 255, 255, 0.1);  /* Background */
  border: 1px solid rgba(255, 255, 255, 0.2);  /* Border */
}
```

### Change Max Length
Edit `index.html`:

```html
<input type="text" id="player1-name-input" 
       class="player-name-input" 
       value="Player 1" 
       maxlength="30"  <!-- Change this -->
       placeholder="플레이어 1 이름">
```

### Change Turn Indicator Style
Edit `css/main.css` - find `.admin-turn-display` and `.turn-player-name`

## 📊 Benefits

### For Admins
- ✅ Quick name changes
- ✅ Clear turn indication
- ✅ No code editing needed
- ✅ Persistent across sessions

### For Viewers
- ✅ Easy player identification
- ✅ Professional appearance
- ✅ Clear visual feedback
- ✅ Better viewing experience

### For Streamers
- ✅ Personalized gameplay
- ✅ Professional presentation
- ✅ Easy setup
- ✅ Flexible naming

## 🚀 Future Enhancements

Possible future additions:
- Player avatars/icons
- Name color customization
- Name presets/favorites
- Import/export player profiles
- Team/clan tags

## 📝 Notes

- Names are optional (defaults to "Player 1" and "Player 2")
- Empty names revert to default
- Names are trimmed of extra whitespace
- Special characters are allowed
- Emoji support depends on font

---

**Feature Added:** November 2025  
**Status:** Production Ready ✅  
**Compatibility:** All modern browsers with localStorage support
