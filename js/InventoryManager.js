/**
 * InventoryManager - Manages player inventories for golden card items
 * Tracks items collected from golden cards
 */

class InventoryManager {
  constructor(gameStateManager) {
    this.gameState = gameStateManager;
    // Single shared inventory for all players
    this.sharedInventory = {};
  }

  /**
   * Add item to shared inventory
   * @param {number} playerId - Player ID (kept for logging compatibility)
   * @param {string} itemName - Name of item
   * @param {number} quantity - Quantity to add
   */
  addItem(playerId, itemName, quantity = 1) {
    if (!this.sharedInventory[itemName]) {
      this.sharedInventory[itemName] = 0;
    }
    
    this.sharedInventory[itemName] += quantity;
    
    console.log(`Player ${playerId} added ${quantity}x ${itemName} to shared inventory`);
    console.log(`Total ${itemName}: ${this.sharedInventory[itemName]}`);
    
    // Update UI
    this.updateInventoryDisplay();
    
    return this.sharedInventory[itemName];
  }

  /**
   * Remove item from shared inventory
   * @param {number} playerId - Player ID (kept for logging compatibility)
   * @param {string} itemName - Name of item
   * @param {number} quantity - Quantity to remove
   * @returns {boolean} True if successful
   */
  removeItem(playerId, itemName, quantity = 1) {
    if (!this.sharedInventory[itemName]) {
      return false;
    }
    
    if (this.sharedInventory[itemName] < quantity) {
      return false;
    }
    
    this.sharedInventory[itemName] -= quantity;
    
    // Remove item if quantity is 0
    if (this.sharedInventory[itemName] === 0) {
      delete this.sharedInventory[itemName];
    }
    
    console.log(`Removed ${quantity}x ${itemName} from shared inventory`);
    
    // Update UI
    this.updateInventoryDisplay();
    
    return true;
  }

  /**
   * Get shared inventory
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   * @returns {Object} Shared inventory
   */
  getInventory(playerId) {
    return this.sharedInventory;
  }

  /**
   * Check if shared inventory has item
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   * @param {string} itemName - Name of item
   * @param {number} quantity - Minimum quantity required
   * @returns {boolean} True if inventory has item
   */
  hasItem(playerId, itemName, quantity = 1) {
    if (!this.sharedInventory[itemName]) {
      return false;
    }
    
    return this.sharedInventory[itemName] >= quantity;
  }

  /**
   * Get item quantity from shared inventory
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   * @param {string} itemName - Name of item
   * @returns {number} Quantity of item
   */
  getItemQuantity(playerId, itemName) {
    if (!this.sharedInventory[itemName]) {
      return 0;
    }
    
    return this.sharedInventory[itemName];
  }

  /**
   * Get total item count in shared inventory
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   * @returns {number} Total number of items
   */
  getTotalItemCount(playerId) {
    return Object.values(this.sharedInventory).reduce((sum, qty) => sum + qty, 0);
  }

  /**
   * Clear shared inventory
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   */
  clearInventory(playerId) {
    this.sharedInventory = {};
    this.updateInventoryDisplay();
    console.log(`Shared inventory cleared`);
  }

  /**
   * Get all items as array from shared inventory
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   * @returns {Array} Array of {name, quantity} objects
   */
  getItemsArray(playerId) {
    return Object.entries(this.sharedInventory).map(([name, quantity]) => ({
      name,
      quantity
    }));
  }

  /**
   * Update shared inventory display in UI
   */
  updateInventoryDisplay() {
    const inventoryElement = document.getElementById('shared-inventory');
    
    if (!inventoryElement) {
      return;
    }
    
    const items = Object.entries(this.sharedInventory);
    
    if (items.length === 0) {
      inventoryElement.innerHTML = '<div class="inventory-empty">누적된 경품이 없습니다</div>';
    } else {
      let html = '<div class="inventory-items">';
      
      items.forEach(([itemName, quantity]) => {
        html += `
          <div class="inventory-item">
            <span class="item-name">${itemName}</span>
            <span class="item-quantity">x${quantity}</span>
          </div>
        `;
      });
      
      html += '</div>';
      
      inventoryElement.innerHTML = html;
    }
    
    // Also update admin panel counts
    this.updateAdminCounts();
  }
  
  /**
   * Update admin panel item counts
   */
  updateAdminCounts() {
    const itemRows = document.querySelectorAll('.inventory-manager-direct .inventory-item-row');
    
    itemRows.forEach(row => {
      const itemName = row.getAttribute('data-item');
      const countSpan = row.querySelector('.item-count');
      
      if (countSpan) {
        const count = this.sharedInventory[itemName] || 0;
        countSpan.textContent = count;
      }
    });
  }

  /**
   * Show shared inventory popup
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   */
  showInventoryPopup(playerId) {
    const items = Object.entries(this.sharedInventory);
    
    let content = `
      <div class="inventory-popup">
        <h3>경품 누적 🎁</h3>
    `;
    
    if (items.length === 0) {
      content += '<p class="inventory-empty">누적된 경품이 없습니다</p>';
    } else {
      content += '<div class="inventory-list">';
      
      items.forEach(([itemName, quantity]) => {
        content += `
          <div class="inventory-item-row">
            <span class="item-icon">🎁</span>
            <span class="item-name">${itemName}</span>
            <span class="item-quantity">x${quantity}</span>
          </div>
        `;
      });
      
      content += '</div>';
      content += `<p class="inventory-total">총 ${this.getTotalItemCount()}개 경품</p>`;
    }
    
    content += '</div>';
    
    // Use UIManager to show popup if available
    const uiManager = window.game?.uiManager;
    if (uiManager) {
      uiManager.showEventPopup('inventory', content);
    }
  }

  /**
   * Get inventory summary for display
   * @param {number} playerId - Player ID (kept for compatibility, not used)
   * @returns {string} Formatted inventory summary
   */
  getInventorySummary(playerId) {
    const items = Object.entries(this.sharedInventory);
    
    if (items.length === 0) {
      return '누적된 경품 없음';
    }
    
    return items.map(([name, quantity]) => `${name} x${quantity}`).join(', ');
  }

  // ============================================================================
  // STATE PERSISTENCE METHODS
  // ============================================================================

  /**
   * Save inventory to localStorage
   */
  saveInventory() {
    try {
      localStorage.setItem('dnf-inventory', JSON.stringify(this.sharedInventory));
      console.log('💾 Inventory auto-saved');
    } catch (error) {
      console.warn('Failed to save inventory:', error);
    }
  }

  /**
   * Load inventory from localStorage
   * @returns {boolean} True if loaded successfully
   */
  loadInventory() {
    try {
      const saved = localStorage.getItem('dnf-inventory');
      if (!saved) return false;
      
      this.sharedInventory = JSON.parse(saved);
      this.updateInventoryDisplay();
      console.log('📂 Inventory loaded:', this.sharedInventory);
      return true;
    } catch (error) {
      console.warn('Failed to load inventory:', error);
      return false;
    }
  }

  /**
   * Clear saved inventory from localStorage
   */
  clearSavedInventory() {
    try {
      localStorage.removeItem('dnf-inventory');
      console.log('🗑️ Saved inventory cleared');
    } catch (error) {
      console.warn('Failed to clear saved inventory:', error);
    }
  }
}

// Make InventoryManager available globally
window.InventoryManager = InventoryManager;
