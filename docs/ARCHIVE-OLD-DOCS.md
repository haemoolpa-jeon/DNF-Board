# Archived Documentation

## 📦 Old Documentation Files

The following files were part of the development process and have been consolidated into the new documentation structure. They are kept here for reference but are no longer actively maintained.

---

## 📋 Archived Files List

### Bug Fix Documentation (Consolidated)
- `BUG-FIXES-APPLIED.md` → Now in `docs/bug-fixes/BUG-FIXES-SUMMARY.md`
- `BUGFIX_ABYSS_CLICKABLE.md` → Consolidated
- `BUGFIX_ANIMATION_POSITION.md` → Consolidated
- `BUGFIX_MOVE_AND_MISSION.md` → Consolidated
- `BUGFIX_START_POSITION.md` → Consolidated
- `DEBUG_BOARD_LAYOUT.md` → Consolidated
- `DEBUG_POSITION_ISSUE.md` → Consolidated
- `DISPLAY_POSITION_FIX.md` → Consolidated

### Feature Documentation (Consolidated)
- `ADMIN_CONTROLS_UPDATE.md` → Now in `docs/guides/ADMIN-CONTROLS.md`
- `FEATURE_GOLDEN_CARD_TELEPORT.md` → Now in `docs/features/GOLDEN-CARDS.md`
- `GOLDEN_CARDS_IMPLEMENTATION.md` → Now in `docs/features/GOLDEN-CARDS.md`
- `GOLDEN-CARDS-AND-DANJIN-GUIDE.md` → Now in `docs/features/GOLDEN-CARDS.md`
- `PENALTY-IMMUNITY-AND-POPUP-CHANGES.md` → Consolidated

### Guide Documentation (Consolidated)
- `QUICK_REFERENCE.md` → Now in `docs/guides/QUICK-REFERENCE.md`
- `QUICK_TEXT_EDIT.md` → Now in `docs/features/TEXT-MANAGEMENT.md`
- `TEXT_MANAGEMENT_GUIDE.md` → Now in `docs/features/TEXT-MANAGEMENT.md`
- `TEXT_SYSTEM_SUMMARY.md` → Now in `docs/features/TEXT-MANAGEMENT.md`

### Other Files
- `CHANGES.md` → Consolidated into README.md version history
- `REFRESH_CACHE.md` → Information included in guides

---

## 🗂️ New Documentation Structure

All documentation has been reorganized into:

```
docs/
├── README.md                    # Documentation index
├── bug-fixes/
│   ├── BUG-FIXES-SUMMARY.md    # All bugs consolidated
│   └── COMPREHENSIVE-BUG-REPORT.md
├── features/
│   ├── GOLDEN-CARDS.md         # Golden card system
│   ├── MANUAL-LAP-CONTROL.md   # Lap adjustment feature
│   └── TEXT-MANAGEMENT.md      # Text editing guide
└── guides/
    ├── ADMIN-CONTROLS.md       # Complete admin guide
    └── QUICK-REFERENCE.md      # Quick start guide
```

---

## 📝 Why Consolidate?

### Before
- 20+ scattered documentation files
- Duplicate information
- Hard to find specific info
- Inconsistent formatting
- No clear structure

### After
- 8 organized documentation files
- Single source of truth
- Easy navigation
- Consistent formatting
- Clear hierarchy

---

## 🔍 Finding Information

### Old File → New Location

| Old File | New Location |
|----------|-------------|
| Bug fixes | `docs/bug-fixes/BUG-FIXES-SUMMARY.md` |
| Admin controls | `docs/guides/ADMIN-CONTROLS.md` |
| Golden cards | `docs/features/GOLDEN-CARDS.md` |
| Text editing | `docs/features/TEXT-MANAGEMENT.md` |
| Quick start | `docs/guides/QUICK-REFERENCE.md` |
| Lap control | `docs/features/MANUAL-LAP-CONTROL.md` |

---

## 🗑️ Cleanup Instructions

If you want to remove old documentation files from the root directory:

```bash
# Move to archive folder (optional)
mkdir docs/archive
mv *.md docs/archive/

# Or delete them (if you're sure)
# rm BUGFIX_*.md
# rm DEBUG_*.md
# rm FEATURE_*.md
# etc.
```

**Note**: Keep `README.md` in the root directory!

---

## ✅ Benefits of New Structure

1. **Easier to Navigate**: Clear folder structure
2. **Better Organization**: Related docs grouped together
3. **No Duplication**: Single source of truth
4. **Consistent Format**: All docs follow same style
5. **Easy to Maintain**: Clear where to add new docs
6. **Professional**: Clean, organized documentation

---

## 📚 Documentation Standards

All new documentation follows these standards:

### Structure
- Clear title and overview
- Table of contents for long docs
- Consistent heading hierarchy
- Code examples where relevant
- Last updated date

### Formatting
- Markdown format
- Emojis for visual appeal
- Tables for comparisons
- Code blocks for examples
- Links to related docs

### Content
- Clear and concise
- Practical examples
- Step-by-step instructions
- Troubleshooting sections
- Pro tips and best practices

---

**Last Updated**: 2025-10-29
