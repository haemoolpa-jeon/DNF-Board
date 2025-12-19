# Quick Text Edit Reference

## 📝 Where to Edit

**File:** `data/game-texts.json`

## 🎯 What You Can Edit

### Missions (Audience)
```json
"audience": [
  "관객과 함께 미션! - YOUR TEXT HERE",
  "관객과 함께 미션! - YOUR TEXT HERE"
]
```

### Missions (Solo)
```json
"solo": [
  "나 혼자 미션! - YOUR TEXT HERE",
  "나 혼자 미션! - YOUR TEXT HERE"
]
```

### Penalties
```json
"penalties": [
  "벌칙 발동! - YOUR TEXT HERE",
  "벌칙 발동! - YOUR TEXT HERE"
]
```

### Golden Cards
```json
"goldenCards": [
  "황금 카드! - YOUR TEXT HERE",
  "황금 카드! - YOUR TEXT HERE"
]
```

## ⚠️ Important Rules

1. **Use double quotes** `"` not single quotes `'`
2. **Add commas** between items (but NOT after the last item)
3. **Escape quotes** inside text: `\"` 
4. **Save as UTF-8** encoding

## ✅ Valid Example

```json
{
  "missions": {
    "audience": [
      "First mission",
      "Second mission",
      "Third mission"
    ]
  }
}
```

## ❌ Common Mistakes

### Missing Comma
```json
[
  "Item 1"  ← Missing comma here
  "Item 2"
]
```

### Trailing Comma
```json
[
  "Item 1",
  "Item 2",  ← Remove this comma
]
```

### Single Quotes
```json
'text': 'Wrong'  ← Use double quotes
```

## 🔧 Quick Test

1. Edit `data/game-texts.json`
2. Save the file
3. Refresh browser (Ctrl+F5)
4. Check if texts appear in game

## 🆘 If Something Breaks

1. Open browser console (F12)
2. Look for red error messages
3. Validate JSON at: https://jsonlint.com/
4. Restore from backup if needed

## 💡 Pro Tips

- Keep a backup copy before editing
- Test after each change
- Use emojis! They work great: 🎯 ⚠️ ✨
- Keep texts short for better UI fit
