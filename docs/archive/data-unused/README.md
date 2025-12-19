# Game Data Files

This folder contains game content data files that can be edited without touching code.

## Files

### game-texts.json
Contains all game text content including:
- Mission texts (audience and solo)
- Penalty texts
- Golden card reward texts
- Danjin's pot outcome texts
- UI labels and messages

**How to edit:** Open in any text editor and modify the text. See [TEXT_MANAGEMENT_GUIDE.md](../TEXT_MANAGEMENT_GUIDE.md) for detailed instructions.

**Format:** JSON (JavaScript Object Notation)

**Encoding:** UTF-8

## Quick Edit Guide

1. Open `game-texts.json` in a text editor
2. Find the section you want to edit (missions, penalties, etc.)
3. Modify the text between the quotes
4. Save the file
5. Refresh the game in your browser

## Important Rules

- Use double quotes `"` not single quotes `'`
- Add commas between items (but not after the last item)
- Escape quotes inside text with backslash: `\"`
- Validate your JSON at https://jsonlint.com/ before saving

## Example

```json
{
  "missions": {
    "audience": [
      "First mission text",
      "Second mission text",
      "Third mission text"
    ]
  }
}
```

## Need Help?

See the full documentation:
- [TEXT_MANAGEMENT_GUIDE.md](../TEXT_MANAGEMENT_GUIDE.md) - Complete guide
- [QUICK_TEXT_EDIT.md](../QUICK_TEXT_EDIT.md) - Quick reference

## Backup

Before making major changes, save a copy of the original file!
