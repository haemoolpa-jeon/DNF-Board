/**
 * Notification Manager
 * Manages notification indicators (speech bubbles) on tiles and special cards
 */

const NotificationManager = {
  /**
   * Add a notification indicator to a tile
   * @param {number} tileIndex - Index of the tile (0-based)
   * @param {string} type - Type: 'exclamation' (red !) or 'question' (green ?)
   */
  addTileNotification(tileIndex, type = 'exclamation') {
    const tile = document.querySelector(`[data-tile-index="${tileIndex}"]`);
    if (!tile) return;

    // Remove existing notification if any
    this.removeTileNotification(tileIndex);

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `tile-notification ${type}`;
    
    // Add green class for question marks
    if (type === 'question') {
      notification.classList.add('green');
    }

    tile.appendChild(notification);
  },

  /**
   * Remove notification from a tile
   * @param {number} tileIndex - Index of the tile (0-based)
   */
  removeTileNotification(tileIndex) {
    const tile = document.querySelector(`[data-tile-index="${tileIndex}"]`);
    if (!tile) return;

    const notification = tile.querySelector('.tile-notification');
    if (notification) {
      notification.remove();
    }
  },

  /**
   * Add a notification indicator to a special card
   * @param {string} cardType - Type: 'mission', 'golden', 'penalty', 'move', 'luck'
   * @param {string} type - Type: 'exclamation' (red !) or 'question' (green ?)
   */
  addSpecialCardNotification(cardType, type = 'exclamation') {
    const card = document.querySelector(`.special-card-${cardType}`);
    if (!card) return;

    // Remove existing notification if any
    this.removeSpecialCardNotification(cardType);

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `special-card-notification ${type}`;
    
    // Add green class for question marks
    if (type === 'question') {
      notification.classList.add('green');
    }

    card.appendChild(notification);
  },

  /**
   * Remove notification from a special card
   * @param {string} cardType - Type: 'mission', 'golden', 'penalty', 'move', 'luck'
   */
  removeSpecialCardNotification(cardType) {
    const card = document.querySelector(`.special-card-${cardType}`);
    if (!card) return;

    const notification = card.querySelector('.special-card-notification');
    if (notification) {
      notification.remove();
    }
  },

  /**
   * Clear all notifications from the board
   */
  clearAllNotifications() {
    document.querySelectorAll('.tile-notification, .special-card-notification').forEach(n => n.remove());
  }
};

// Example usage (for testing):
/*
// Add red exclamation mark to tile 5
NotificationManager.addTileNotification(5, 'exclamation');

// Add green question mark to tile 10
NotificationManager.addTileNotification(10, 'question');

// Add notification to golden card
NotificationManager.addSpecialCardNotification('golden', 'exclamation');

// Add notification to penalty card
NotificationManager.addSpecialCardNotification('penalty', 'question');

// Remove notification from tile 5
NotificationManager.removeTileNotification(5);

// Clear all notifications
NotificationManager.clearAllNotifications();
*/


/**
 * Show a toast notification message
 * @param {string} message - Message to display
 * @param {string} type - Type: 'success', 'error', 'info', 'warning'
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
NotificationManager.showNotification = function(message, type = 'info', duration = 3000) {
  // Create notification container if it doesn't exist
  let container = document.getElementById('toast-notifications');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-notifications';
    container.className = 'toast-notifications';
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Add icon based on type
  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ',
    warning: '⚠'
  };
  
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
  `;
  
  // Add to container
  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after duration
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
};
