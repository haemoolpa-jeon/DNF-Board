# Card & Inventory System Guide

## 🎴 Card Deck System

### How It Works

1. **Cards are shuffled** at game start
2. **Draw from top** when landing on card tiles
3. **Card is removed** after being drawn
4. **Auto-reshuffle** when deck is empty

### Card Decks

#### Golden Cards (31 total)
- 14 different types
- Various quantities (1-7 copies each)
- Prize items and special actions

#### Mission Cards (42 total)
- 14 types, 3 copies each
- Challenge-based gameplay

#### Penalty Cards (28 total)
- 14 types, 2 copies each
- Negative effects

## 🎁 Inventory System

### How Items Work

**Automatic Addition**:
- Land on golden card tile
- Draw a card with item reward
- Item automatically added to inventory
- Toast notification appears
- Item shows in player panel

**Manual Management** (Admin):
- Add items via admin panel
- Remove items
- Clear entire inventory
- View full inventory popup

### Prize Items

1. **벤더 밴드에이드** - Vendor Band-Aid
2. **스노우메이지 쿠키** - Snow Mage Cookie
3. **파워팩킹 귀머스** - Power Packing Earmuffs
4. **블루드크 레전드** - Bloodwork Legend
5. **스노우메이지 장비수스트드** - Snow Mage Equipment
6. **스트레스볼** - Stress Ball
7. **9,999메라** - 9,999 Mera (currency)

### Viewing Inventory

**In Player Panel**:
- Left/right side of screen
- Shows items with quantities
- Scrollable list
- Real-time updates

**Full Inventory Popup**:
- Click "View P1/P2" in admin panel
- Shows all items
- Total item count
- Larger, easier to read

## 🃏 Golden Card Actions

### Item Rewards
- **add_item**: Specific item added automatically
- **choose_item**: Select any item from list

### Special Actions
- **bonus_dice**: Roll dice again next turn
- **teleport_start**: Move to start position
- **move_opponent_back**: Move opponent backward
- **swap_position**: Swap positions with opponent
- **close_eyes_roll**: Visual effect on next roll
- **force_teleport**: Teleport opponent to you

## 📊 Deck Status

### Monitoring Decks

**Admin Panel Display**:
- Shows remaining cards for each deck
- Updates every 5 seconds
- Color-coded status

**Status Indicators**:
- **Green numbers**: Plenty of cards (≥5)
- **Red pulsing**: Low cards (<5)
- **0 cards**: Deck empty (auto-reshuffle on next draw)

### Manual Reshuffle

1. Open admin panel
2. Scroll to "Card Deck Status"
3. Click reshuffle button for desired deck
4. Confirm action
5. Deck resets with all cards

## 🎯 Tips & Tricks

### For Players
- Check inventory regularly
- Plan strategy around items
- Remember bonus dice from golden cards
- Watch opponent's inventory

### For Admins
- Monitor deck status
- Reshuffle before running out
- Use manual inventory for testing
- View inventories to verify items

## 🔔 Notifications

**Toast Notifications** appear when:
- Item added to inventory
- Card drawn from deck
- Deck reshuffled
- Errors occur

**Location**: Top-right corner
**Duration**: 3 seconds
**Types**: Success (green), Error (red), Info (blue)

## 📝 Item Management

### Adding Items (Admin)
1. Select player
2. Select item
3. Enter quantity
4. Click "Add"

### Removing Items (Admin)
1. Select player
2. Select item
3. Enter quantity
4. Click "Remove"

### Clearing Inventory (Admin)
1. Select player
2. Click "Clear All"
3. Confirm action

## 🐛 Troubleshooting

### Cards Not Drawing
- Check deck status (may be empty)
- Reshuffle deck manually
- Refresh page (Ctrl+F5)

### Items Not Adding
- Check console (F12) for errors
- Verify inventory display in panel
- Try admin "View" button

### Deck Status Not Updating
- Wait 5 seconds (auto-update)
- Refresh page
- Check browser console

---

**Related**: [User Guide](USER_GUIDE.md) | [Admin Guide](ADMIN_GUIDE.md) | [Troubleshooting](TROUBLESHOOTING.md)
