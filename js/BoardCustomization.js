/**
 * Board Customization Helper
 * Easy functions to update board background, logo, and overlay opacity
 */

const BoardCustomization = {
  /**
   * Set the background image for the game board
   * @param {string} imagePath - Path to the background image
   */
  setBackgroundImage(imagePath) {
    document.documentElement.style.setProperty('--board-background-image', `url('${imagePath}')`);
  },

  /**
   * Set the center logo image
   * @param {string} imagePath - Path to the logo image
   */
  setLogoImage(imagePath) {
    const logoElement = document.getElementById('board-logo');
    if (logoElement) {
      logoElement.src = imagePath;
      logoElement.style.display = imagePath ? 'block' : 'none';
    }
  },

  /**
   * Set the dark overlay opacity
   * @param {number} opacity - Opacity value from 0 (transparent) to 1 (fully dark)
   */
  setOverlayOpacity(opacity) {
    const clampedOpacity = Math.max(0, Math.min(1, opacity));
    document.documentElement.style.setProperty('--board-overlay-opacity', clampedOpacity);
  },

  /**
   * Set a special card image
   * @param {string} cardType - Type of card: 'mission', 'golden', 'penalty', 'move', 'luck'
   * @param {string} imagePath - Path to the card image
   */
  setSpecialCardImage(cardType, imagePath) {
    const card = document.querySelector(`.special-card-${cardType}`);
    if (card) {
      card.style.backgroundImage = `url('${imagePath}')`;
    }
  },

  /**
   * Initialize with default settings
   * Call this function with your image paths after page load
   */
  initialize(config = {}) {
    if (config.backgroundImage) {
      this.setBackgroundImage(config.backgroundImage);
    }
    if (config.logoImage) {
      this.setLogoImage(config.logoImage);
    }
    if (config.overlayOpacity !== undefined) {
      this.setOverlayOpacity(config.overlayOpacity);
    }
    if (config.specialCards) {
      Object.keys(config.specialCards).forEach(cardType => {
        this.setSpecialCardImage(cardType, config.specialCards[cardType]);
      });
    }
  }
};

// Example usage (uncomment and modify after adding your images):
/*
document.addEventListener('DOMContentLoaded', () => {
  BoardCustomization.initialize({
    backgroundImage: 'assets/images/board-background.jpg',
    logoImage: 'assets/images/logo.png',
    overlayOpacity: 0.6,
    specialCards: {
      mission: 'assets/images/mission-card.jpg',
      golden: 'assets/images/golden-card.jpg',
      penalty: 'assets/images/penalty-card.jpg',
      move: 'assets/images/move-card.jpg',
      luck: 'assets/images/luck-card.jpg'
    }
  });
});
*/
