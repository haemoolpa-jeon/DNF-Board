# Text Management System

## 📝 Overview

The game uses an external JSON file for all game text, making it easy to edit missions, penalties, and UI text without touching code.

---

## 📂 File Location

**Path**: `data/game-texts.json`

This file contains all customizable text for:
- Mission descriptions
- Penalty descriptions
- Golden card rewards
- Danjin's Pot outcomes
- UI labels and messages

---

## 🎯 File Structure

```json
{
  "missions": {
    "audience": [ /* missions with audience */ ],
    "solo": [ /* solo missions */ ]
  },
  "penalties": [ /* penalty descriptions */ ],
  "goldenCards": [ /* golden card rewards */ ],
  "danjinPot": {
    "bigWin": "대박! - 5칸 앞으로 이동!",
    "midWin": "중박! - 황금 카드 획득!",
    "penalty": "꽝! - 벌칙 발동!"
  },
  "ui": {
    /* UI text labels */
  }
}
```

---

## ✏️ Editing Text

### Missions

**Audience Missions** (with audience participation):
```json
"audience": [
  "관객과 함께 미션! - 관객 중 한 명과 가위바위보!",
  "관객과 함께 미션! - 관객에게 노래 한 곡 불러주기!"
]
```

**Solo Missions** (player alone):
```json
"solo": [
  "나 혼자 미션! - 10초 동안 플랭크 자세 유지하기!",
  "나 혼자 미션! - 혀 꼬이는 말 3번 빠르게 말하기!"
]
```

### Penalties

```json
"penalties": [
  "벌칙 발동! - 다음 턴 한 번 쉬기!",
  "벌칙 발동! - 팔굽혀펴기 10개!"
]
```

### Golden Cards

```json
"goldenCards": [
  "황금 카드! - 보너스 주사위 한 번 더!",
  "황금 카드! - 다음 벌칙 면제권!"
]
```

### UI Text

```json
"ui": {
  "missionTitle": "🎯 미션 발동! 🎯",
  "missionSuccess": "성공 ✓",
  "missionFailure": "실패 ✗",
  "confirmButton": "확인"
}
```

---

## 🔄 How It Works

### Loading Process

1. Game starts
2. `TextManager` loads `game-texts.json`
3. If loading fails, fallback to default texts
4. Text is ready for use

### Random Selection

When an event occurs:
```javascript
// Random mission
const mission = textManager.getRandomMission();

// Random penalty
const penalty = textManager.getRandomPenalty();

// Random golden card
const reward = textManager.getRandomGoldenCard();
```

### UI Text Retrieval

```javascript
// Get UI text
const title = textManager.getUIText('missionTitle');

// With placeholders
const message = textManager.getUIText('playerWins', { player: 'Player 1' });
```

---

## 📋 Adding New Content

### Add New Mission

1. Open `data/game-texts.json`
2. Add to `missions.audience` or `missions.solo`:
```json
"audience": [
  "관객과 함께 미션! - 새로운 미션 내용!"
]
```
3. Save file
4. Refresh game (Ctrl+F5 to clear cache)

### Add New Penalty

```json
"penalties": [
  "벌칙 발동! - 새로운 벌칙 내용!"
]
```

### Add New Golden Card

```json
"goldenCards": [
  "황금 카드! - 새로운 보상!"
]
```

**Note**: If adding new golden card with special effect, you'll need to update `js/EventHandler.js` to implement the effect.

---

## 🎨 Text Formatting

### Emojis

Emojis are supported and encouraged:
- ✨ 🎯 🎴 💀 ⚠️ 🛡️ 🌀 🎲

### Korean Text

Full Korean language support:
- 미션, 벌칙, 황금 카드, etc.

### HTML

Basic HTML is supported in popups:
- `<br>` for line breaks
- `<strong>` for bold text
- Keep it simple for best results

---

## 🔧 Technical Details

### TextManager Class

**Location**: `js/TextManager.js`

**Key Methods**:
- `loadTexts(filePath)` - Load JSON file
- `getRandomMission(type)` - Get random mission
- `getRandomPenalty()` - Get random penalty
- `getRandomGoldenCard()` - Get random golden card
- `getUIText(key, replacements)` - Get UI text
- `isReady()` - Check if texts are loaded

### Fallback System

If `game-texts.json` fails to load:
1. Console warning is shown
2. Default texts are used
3. Game continues normally

### Cache Busting

To ensure text changes are loaded:
1. Hard refresh: `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac)
2. Or clear browser cache

---

## 🧪 Testing Text Changes

1. Edit `data/game-texts.json`
2. Save file
3. Hard refresh browser (Ctrl+F5)
4. Play game to see changes
5. Check console for any errors

---

## 📝 Best Practices

### Writing Missions

✅ **Good**:
- Clear and specific
- Achievable in reasonable time
- Fun and engaging
- Appropriate for audience

❌ **Avoid**:
- Vague instructions
- Impossible tasks
- Offensive content
- Too long or complex

### Writing Penalties

✅ **Good**:
- Light-hearted and fun
- Quick to execute
- Not too harsh
- Entertaining for viewers

❌ **Avoid**:
- Dangerous activities
- Embarrassing content
- Time-consuming penalties
- Offensive material

---

## 🌐 Localization

To add another language:

1. Create new JSON file: `data/game-texts-en.json`
2. Translate all text
3. Update `TextManager` to support language selection
4. Add language selector to UI

---

## 🐛 Troubleshooting

### Text Not Updating

**Solution**: Hard refresh browser (Ctrl+F5)

### JSON Syntax Error

**Symptoms**: Game shows default texts  
**Solution**: 
1. Check console for errors
2. Validate JSON at jsonlint.com
3. Fix syntax errors
4. Refresh game

### Missing Text

**Symptoms**: Shows key name instead of text  
**Solution**: Add missing text to JSON file

---

## 📊 Current Text Counts

- **Audience Missions**: 3
- **Solo Missions**: 3
- **Penalties**: 4
- **Golden Cards**: 6
- **UI Labels**: 15+

Feel free to add more variety!

---

**Last Updated**: 2025-10-29
