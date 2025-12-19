/**
 * AdminInventoryManager - Admin controls for inventory and card deck management
 */

class AdminInventoryManager {
  constructor(inventoryManager, cardDeckManager) {
    this.inventoryManager = inventoryManager;
    this.cardDeckManager = cardDeckManager;
  }

  /**
   * Initialize admin controls
   */
  initialize() {
    this.attachInventoryControls();
    this.attachDeckControls();
    this.updateDeckStatus();
    
    // Update deck status every 5 seconds
    setInterval(() => this.updateDeckStatus(), 5000);
  }

  /**
   * Attach inventory management controls
   */
  attachInventoryControls() {
    // Attach +/- buttons for each item
    const itemRows = document.querySelectorAll('.inventory-item-row');
    itemRows.forEach(row => {
      const itemName = row.getAttribute('data-item');
      const plusBtn = row.querySelector('.btn-item-plus');
      const minusBtn = row.querySelector('.btn-item-minus');
      
      if (plusBtn) {
        plusBtn.addEventListener('click', () => this.incrementItem(itemName));
      }
      
      if (minusBtn) {
        minusBtn.addEventListener('click', () => this.decrementItem(itemName));
      }
    });

    // Clear inventory button
    const clearBtn = document.getElementById('inventory-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.clearInventory());
    }
    
    // Update counts on inventory change
    this.updateItemCounts();
  }

  /**
   * Attach deck management controls
   */
  attachDeckControls() {
    // Reshuffle buttons
    const reshuffleGolden = document.getElementById('reshuffle-golden');
    if (reshuffleGolden) {
      reshuffleGolden.addEventListener('click', () => this.reshuffleDeck('golden'));
    }

    const reshuffleMission = document.getElementById('reshuffle-mission');
    if (reshuffleMission) {
      reshuffleMission.addEventListener('click', () => this.reshuffleDeck('mission'));
    }

    const reshufflePenalty = document.getElementById('reshuffle-penalty');
    if (reshufflePenalty) {
      reshufflePenalty.addEventListener('click', () => this.reshuffleDeck('penalty'));
    }
  }

  /**
   * Increment item count by 1
   */
  incrementItem(itemName) {
    console.log('Incrementing:', itemName);
    
    // No quantity limit - always allow adding
    this.inventoryManager.addItem(0, itemName, 1);
    // Update happens automatically via InventoryManager's updateInventoryDisplay
    // But we also update our counts directly for immediate feedback
    setTimeout(() => this.updateItemCounts(), 50);
  }

  /**
   * Decrement item count by 1
   */
  decrementItem(itemName) {
    console.log('Decrementing:', itemName);
    const success = this.inventoryManager.removeItem(0, itemName, 1);
    if (!success) {
      this.showNotification(`No ${itemName} to remove`, 'error');
    }
    // Update happens automatically via InventoryManager's updateInventoryDisplay
    // But we also update our counts directly for immediate feedback
    setTimeout(() => this.updateItemCounts(), 50);
  }
  
  /**
   * Update displayed item counts
   */
  updateItemCounts() {
    const inventory = this.inventoryManager.getInventory(0);
    const itemRows = document.querySelectorAll('.inventory-manager-direct .inventory-item-row');
    
    console.log('Updating item counts, inventory:', inventory);
    
    itemRows.forEach(row => {
      const itemName = row.getAttribute('data-item');
      const countSpan = row.querySelector('.item-count');
      
      if (countSpan) {
        const count = inventory[itemName] || 0;
        countSpan.textContent = count;
        console.log(`Set ${itemName} count to ${count}`);
      }
    });
  }

  /**
   * Clear shared inventory
   */
  async clearInventory() {
    const eventHandler = window.game?.eventHandler;
    const confirmed = eventHandler 
      ? await eventHandler.showConfirm('모든 경품을 삭제하시겠습니까?')
      : window.confirm('Clear all items from shared inventory?');
    
    if (confirmed) {
      this.inventoryManager.clearInventory(0);
      this.updateItemCounts();
      this.showNotification(`Cleared shared inventory`, 'success');
    }
  }

  /**
   * Reshuffle a deck
   * @param {string} deckType - Type of deck to reshuffle
   */
  async reshuffleDeck(deckType) {
    const eventHandler = window.game?.eventHandler;
    const deckNames = {
      'golden': '황금',
      'mission': '미션',
      'penalty': '벌칙'
    };
    const deckName = deckNames[deckType] || deckType;
    
    const confirmed = eventHandler 
      ? await eventHandler.showConfirm(`${deckName} 덱을 다시 섞으시겠습니까? 모든 카드가 초기화됩니다.`)
      : window.confirm(`Reshuffle ${deckType} deck? This will reset all cards.`);
    
    if (confirmed) {
      this.cardDeckManager.reshuffleDeck(deckType);
      this.updateDeckStatus();
      this.showNotification(`${deckName} deck reshuffled`, 'success');
    }
  }

  /**
   * Update deck status display
   */
  updateDeckStatus() {
    const goldenCount = this.cardDeckManager.getRemainingCards('golden');
    const missionCount = this.cardDeckManager.getRemainingCards('mission');
    const penaltyCount = this.cardDeckManager.getRemainingCards('penalty');

    const goldenElement = document.getElementById('golden-deck-count');
    const missionElement = document.getElementById('mission-deck-count');
    const penaltyElement = document.getElementById('penalty-deck-count');

    if (goldenElement) {
      goldenElement.textContent = goldenCount;
      goldenElement.classList.toggle('deck-low', goldenCount < 5);
    }

    if (missionElement) {
      missionElement.textContent = missionCount;
      missionElement.classList.toggle('deck-low', missionCount < 5);
    }

    if (penaltyElement) {
      penaltyElement.textContent = penaltyCount;
      penaltyElement.classList.toggle('deck-low', penaltyCount < 5);
    }
  }

  /**
   * Show notification message
   * @param {string} message - Message to display
   * @param {string} type - Notification type (success, error, info)
   */
  showNotification(message, type = 'info') {
    const notificationManager = window.game?.notificationManager;
    if (notificationManager) {
      notificationManager.showNotification(message, type);
    } else {
      console.log(`[${type.toUpperCase()}] ${message}`);
    }
  }
}

// Make AdminInventoryManager available globally
window.AdminInventoryManager = AdminInventoryManager;
