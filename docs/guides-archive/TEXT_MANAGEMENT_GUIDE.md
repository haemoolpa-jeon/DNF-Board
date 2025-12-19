# Text Management Guide

## Overview

The game now uses an external JSON file (`data/game-texts.json`) to manage all game text content. This makes it easy to:
- Edit missions, penalties, and rewards without touching code
- Add or remove text options
- Translate the game to other languages
- Share text files with non-technical team members

## File Structure

```
dungeon-fighter-board-game/
├── data/
│   └── game-texts.json    ← Edit this file to change game text
├── js/
│   └── TextManager.js     ← Handles loading and managing texts
└── ...
```

## How to Edit Game Texts

### 1. Open the JSON File

Navigate to `data/game-texts.json` and open it in any text editor.

### 2. Edit the Text

The file is organized into sections:

```json
{
  "missions": {
    "audience": [...],  // Missions with audience participation
    "solo": [...]       // Solo missions
  },
  "penalties": [...],   // Penalty texts
  "goldenCards": [...], // Golden card reward texts
  "danjinPot": {...},   // Danjin's pot outcome texts
  "ui": {...}           // UI labels and messages
}
```

### 3. Save and Reload

After editing, save the file and refresh the game in your browser. The new texts will be loaded automatically.

---

## JSON File Format

### Missions

Missions are divided into two types:

```json
"missions": {
  "audience": [
    "관객과 함께 미션! - 관객 중 한 명과 가위바위보!",
    "관객과 함께 미션! - 관객에게 노래 한 곡 불러주기!",
    "관객과 함께 미션! - 관객과 함께 춤추기!"
  ],
  "solo": [
    "나 혼자 미션! - 10초 동안 플랭크 자세 유지하기!",
    "나 혼자 미션! - 혀 꼬이는 말 3번 빠르게 말하기!",
    "나 혼자 미션! - 눈 감고 코 만지기 5번 성공!"
  ]
}
```

**How it works:**
- The game randomly selects between "audience" and "solo" type
- Then randomly picks one text from that array
- You can add as many missions as you want to each array

### Penalties

```json
"penalties": [
  "벌칙 발동! - 다음 턴 한 번 쉬기!",
  "벌칙 발동! - 팔굽혀펴기 10개!",
  "벌칙 발동! - 애교 한 번 부리기!"
]
```

**How it works:**
- The game randomly picks one penalty from this array
- Add or remove penalties as needed

### Golden Cards

```json
"goldenCards": [
  "황금 카드! - 보너스 주사위 한 번 더!",
  "황금 카드! - 다음 벌칙 면제권!",
  "황금 카드! - 원하는 칸으로 이동!"
]
```

**How it works:**
- The game randomly picks one reward from this array
- These are just text descriptions - actual game effects are handled in code

### Danjin's Pot Outcomes

```json
"danjinPot": {
  "bigWin": "대박! - 5칸 앞으로 이동!",
  "midWin": "중박! - 황금 카드 획득!",
  "penalty": "꽝! - 벌칙 발동!"
}
```

**How it works:**
- Three fixed outcomes: `bigWin`, `midWin`, `penalty`
- Each outcome has a specific text
- Don't change the keys (`bigWin`, etc.), only change the text values

### UI Texts

```json
"ui": {
  "missionTitle": "🎯 미션 발동! 🎯",
  "missionSuccess": "성공 ✓",
  "missionFailure": "실패 ✗",
  "penaltyTitle": "⚠️ 벌칙 발동! ⚠️",
  "goldenCardTitle": "✨ 황금 카드! ✨",
  "confirmButton": "확인",
  ...
}
```

**How it works:**
- These are labels and messages used throughout the UI
- Change these to customize button labels, titles, and messages
- Some texts support placeholders like `{player}` which will be replaced with actual values

---

## Examples

### Adding a New Mission

**Before:**
```json
"audience": [
  "관객과 함께 미션! - 관객 중 한 명과 가위바위보!",
  "관객과 함께 미션! - 관객에게 노래 한 곡 불러주기!"
]
```

**After:**
```json
"audience": [
  "관객과 함께 미션! - 관객 중 한 명과 가위바위보!",
  "관객과 함께 미션! - 관객에게 노래 한 곡 불러주기!",
  "관객과 함께 미션! - 관객과 하이파이브 5번!"
]
```

### Removing a Penalty

**Before:**
```json
"penalties": [
  "벌칙 발동! - 다음 턴 한 번 쉬기!",
  "벌칙 발동! - 팔굽혀펴기 10개!",
  "벌칙 발동! - 애교 한 번 부리기!"
]
```

**After:**
```json
"penalties": [
  "벌칙 발동! - 다음 턴 한 번 쉬기!",
  "벌칙 발동! - 애교 한 번 부리기!"
]
```

### Changing Button Text

**Before:**
```json
"ui": {
  "confirmButton": "확인",
  "missionSuccess": "성공 ✓"
}
```

**After:**
```json
"ui": {
  "confirmButton": "OK",
  "missionSuccess": "Success ✓"
}
```

---

## JSON Syntax Rules

⚠️ **Important:** JSON is strict about syntax. Follow these rules:

### 1. Use Double Quotes
✅ **Correct:**
```json
"text": "This is correct"
```

❌ **Wrong:**
```json
'text': 'This will cause an error'
```

### 2. Commas Between Items
✅ **Correct:**
```json
[
  "Item 1",
  "Item 2",
  "Item 3"
]
```

❌ **Wrong (missing comma):**
```json
[
  "Item 1"
  "Item 2"
  "Item 3"
]
```

❌ **Wrong (trailing comma):**
```json
[
  "Item 1",
  "Item 2",
  "Item 3",  ← Remove this comma
]
```

### 3. Escape Special Characters

If your text contains quotes, escape them with `\`:

✅ **Correct:**
```json
"text": "He said \"Hello!\""
```

### 4. No Comments Allowed

JSON doesn't support comments. Remove any `//` or `/* */` comments.

---

## Validation

### Online Validators

Before saving, validate your JSON:
- https://jsonlint.com/
- https://jsonformatter.curiousconcept.com/

### Browser Console

If the game doesn't load after editing:
1. Open browser console (F12)
2. Look for error messages like "Unexpected token" or "JSON parse error"
3. The error will tell you which line has the problem

---

## Fallback System

If the JSON file fails to load or has errors:
- The game will use default texts (hardcoded in `TextManager.js`)
- A warning will appear in the browser console
- The game will still be playable

---

## Translation Example

To translate the game to English:

```json
{
  "missions": {
    "audience": [
      "Audience Mission! - Rock, paper, scissors with someone!",
      "Audience Mission! - Sing a song for the audience!",
      "Audience Mission! - Dance with the audience!"
    ],
    "solo": [
      "Solo Mission! - Hold plank position for 10 seconds!",
      "Solo Mission! - Say a tongue twister 3 times fast!",
      "Solo Mission! - Touch your nose with eyes closed 5 times!"
    ]
  },
  "penalties": [
    "Penalty! - Skip next turn!",
    "Penalty! - Do 10 push-ups!",
    "Penalty! - Act cute once!"
  ],
  "goldenCards": [
    "Golden Card! - Bonus dice roll!",
    "Golden Card! - Penalty immunity!",
    "Golden Card! - Move to any tile!"
  ],
  "danjinPot": {
    "bigWin": "Jackpot! - Move forward 5 spaces!",
    "midWin": "Good! - Get a Golden Card!",
    "penalty": "Bust! - Penalty activated!"
  },
  "ui": {
    "missionTitle": "🎯 Mission Activated! 🎯",
    "missionSuccess": "Success ✓",
    "missionFailure": "Failed ✗",
    "missionFailedMessage": "Mission failed! Return to previous position!",
    "penaltyTitle": "⚠️ Penalty Activated! ⚠️",
    "goldenCardTitle": "✨ Golden Card! ✨",
    "danjinTitle": "🎲 Danjin's Pot! 🎲",
    "danjinInstruction": "Choose a pot!",
    "danjinResultTitle": "🎲 Result! 🎲",
    "moveTitle": "🎲 Move Tile! 🎲",
    "moveForward": "spaces forward!",
    "moveBackward": "spaces backward!",
    "confirmButton": "OK",
    "continueButton": "Continue",
    "resetConfirm": "Are you sure you want to reset the game? All progress will be lost.",
    "undoError": "No moves to undo",
    "gameOver": "Game Over!",
    "playerWins": "Player {player} wins!"
  }
}
```

---

## Tips

### 1. Keep Backups
Before making major changes, save a copy of the original `game-texts.json` file.

### 2. Test After Changes
After editing, test the game to make sure all texts appear correctly.

### 3. Use Consistent Formatting
Keep the same style for all texts (e.g., all missions start with "Mission!" or all penalties start with "Penalty!").

### 4. Balance Text Length
Very long texts might not fit well in the UI. Keep texts concise.

### 5. Use Emojis
Emojis work great in JSON! Feel free to use them: 🎯 ⚠️ ✨ 🎲 💀 🏺

---

## Troubleshooting

### Problem: Game shows "text not available"
**Solution:** The JSON file failed to load. Check:
- File path is correct (`data/game-texts.json`)
- JSON syntax is valid (use a validator)
- File is saved with UTF-8 encoding

### Problem: Some texts don't update
**Solution:** 
- Hard refresh the browser (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache
- Check browser console for errors

### Problem: JSON syntax error
**Solution:**
- Use a JSON validator to find the error
- Common issues: missing commas, trailing commas, unescaped quotes
- Compare with the original file structure

---

## Advanced: Creating Multiple Language Files

You can create multiple JSON files for different languages:

```
data/
├── game-texts-ko.json  (Korean)
├── game-texts-en.json  (English)
└── game-texts-ja.json  (Japanese)
```

Then modify the game to load the appropriate file based on user selection.

---

## Need Help?

If you encounter issues:
1. Check the browser console (F12) for error messages
2. Validate your JSON at https://jsonlint.com/
3. Compare your file with the original `game-texts.json`
4. Make sure you're editing the file in the `data/` folder
