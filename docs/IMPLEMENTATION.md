# Implementation Details

## 🏗️ System Architecture

### Core Managers

1. **GameStateManager** - Game state and player data
2. **BoardManager** - Board rendering and tile management
3. **MovementController** - Player movement logic
4. **EventHandler** - Tile events and actions
5. **UIManager** - UI updates and displays
6. **AudioManager** - Sound effects and music
7. **CardDeckManager** - Card deck system
8. **InventoryManager** - Player inventory
9. **AdminInventoryManager** - Admin controls
10. **NotificationManager** - Notifications and indicators
11. **TestManager** - Testing utilities

### File Structure

```
/js
├── config.js                 # Game configuration
├── main.js                   # Entry point
├── GameStateManager.js       # Game state
├── BoardManager.js           # Board logic
├── MovementController.js     # Movement
├── EventHandler.js           # Events
├── UIManager.js              # UI updates
├── AudioManager.js           # Audio
├── CardDeckManager.js        # Card decks
├── InventoryManager.js       # Inventory
├── AdminInventoryManager.js  # Admin controls
├── NotificationManager.js    # Notifications
├── TestManager.js            # Testing
├── TextManager.js            # Text/localization
├── AnimationController.js    # Animations
└── BoardCustomization.js     # Customization

/css
├── main.css                  # Main styles
├── board.css                 # Board styles
├── animations.css            # Animations
└── popups.css                # Popup styles

/assets
├── images/                   # Images
│   ├── cards/               # Card images
│   ├── tiles/               # Tile images
│   └── Background.jpg       # Board background
└── audio/                    # Audio files
```

## 🎴 Card System

### CardDeckManager

**Responsibilities**:
- Initialize card decks
- Shuffle cards (Fisher-Yates algorithm)
- Draw cards from deck
- Auto-reshuffle when empty
- Track drawn cards

**Key Methods**:
- `initializeDecks()` - Setup all decks
- `drawCard(type)` - Draw from specific deck
- `reshuffleDeck(type)` - Manual reshuffle
- `getRemainingCards(type)` - Get count

### Card Types

**Golden Cards** (31 total):
- 14 types with varying quantities
- Prize items and special actions
- Stored in `cardDefinitions.golden`

**Mission Cards** (42 total):
- 14 types, 3 copies each
- Challenge-based gameplay
- Stored in `cardDefinitions.mission`

**Penalty Cards** (28 total):
- 14 types, 2 copies each
- Negative effects
- Stored in `cardDefinitions.penalty`

## 🎁 Inventory System

### InventoryManager

**Responsibilities**:
- Track player inventories
- Add/remove items
- Update UI in real-time
- Show inventory popups
- Transfer items between players

**Data Structure**:
```javascript
inventories = {
  1: {
    '벤더 밴드에이드': 2,
    '9,999메라': 5
  },
  2: {
    '스트레스볼': 1
  }
}
```

**Key Methods**:
- `addItem(playerId, itemName, quantity)`
- `removeItem(playerId, itemName, quantity)`
- `getInventory(playerId)`
- `showInventoryPopup(playerId)`

## 🎮 Event System

### EventHandler

**Event Flow**:
1. Player lands on tile
2. `triggerEvent()` called
3. Route to specific handler
4. Show popup
5. Wait for user interaction
6. Execute action
7. Update game state

**Event Types**:
- `golden` - Golden card
- `mission` - Mission challenge
- `penalty` - Penalty effect
- `move` - Move forward/backward
- `abyss` - Teleport
- `reset` - Return to start
- `luck` - Draw golden card
- `danjin` - Pot selection

### Card Actions

**Implementation**:
```javascript
async executeCardAction(playerId, card) {
  switch (card.action) {
    case 'add_item':
      inventoryManager.addItem(playerId, ...);
      break;
    case 'bonus_dice':
      gameState.grantBonusDiceRoll(playerId);
      break;
    // ... other actions
  }
}
```

## 🎨 UI System

### Real-Time Updates

**Inventory Display**:
- Updates immediately when items added
- Scrollable list
- Word wrapping for long names
- Fixed panel width (280px)

**Deck Status**:
- Updates every 5 seconds
- Color-coded warnings
- Manual refresh available

**Toast Notifications**:
- Top-right corner
- 3-second duration
- 4 types (success, error, info, warning)

## 🔧 Admin System

### AdminInventoryManager

**Features**:
- Manual inventory management
- Deck status monitoring
- Manual reshuffle
- Real-time updates

**Integration**:
- Connects to InventoryManager
- Connects to CardDeckManager
- Updates UI automatically
- Shows notifications

## 🧪 Testing System

### TestManager

**Categories**:
- Regular tiles
- Special corner tiles
- Golden card rewards
- Penalties
- Player controls
- Visual effects

**Usage**:
- Click "Show Test Panel"
- Click test button
- Feature executes immediately
- Check console for logs

## 📊 Data Flow

### Card Drawing Flow

```
Player lands on golden tile
    ↓
EventHandler.handleGoldenCard()
    ↓
CardDeckManager.drawCard('golden')
    ↓
Show card popup
    ↓
User clicks confirm
    ↓
EventHandler.executeCardAction()
    ↓
InventoryManager.addItem() (if applicable)
    ↓
UI updates automatically
    ↓
Toast notification shown
```

### Inventory Update Flow

```
Item added
    ↓
InventoryManager.addItem()
    ↓
Update internal data
    ↓
Call updateInventoryDisplay()
    ↓
Update player panel HTML
    ↓
Show toast notification
```

## 🎯 Key Design Decisions

### Why CSS Variables for Board Background?
- Existing system in place
- Easy to customize
- No JavaScript needed
- Better performance

### Why Fixed Panel Width?
- Prevents layout shifts
- Better UX
- Predictable behavior
- Easier to style

### Why Auto-Reshuffle?
- Better UX (no manual intervention)
- Prevents game blocking
- Maintains game flow
- Logged for transparency

### Why Toast Notifications?
- Non-intrusive
- Quick feedback
- Doesn't block gameplay
- Modern UX pattern

## 🔐 Global Access

**window.game Object**:
```javascript
window.game = {
  gameStateManager,
  cardDeckManager,
  inventoryManager,
  adminInventoryManager,
  notificationManager,
  boardManager,
  movementController,
  audioManager,
  textManager,
  eventHandler,
  uiManager,
  testManager
}
```

**Purpose**:
- Access from EventHandler
- Console debugging
- Admin controls
- Testing

## 📈 Performance Considerations

### Optimizations
- CSS animations (GPU accelerated)
- Minimal DOM manipulation
- Event delegation
- Debounced updates
- Lazy loading

### Memory Management
- No memory leaks
- Proper cleanup
- Event listener removal
- Garbage collection friendly

---

**Related**: [Customization Guide](CUSTOMIZATION.md) | [Testing Guide](TESTING.md)
