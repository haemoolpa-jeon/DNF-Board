/**
 * LogoManager - Manages center board logo and language switching
 */

class LogoManager {
  constructor() {
    this.logoElement = null;
    this.currentLanguage = 'kr'; // Default to Korean
    this.logoFormats = ['png', 'jpg', 'gif']; // Supported formats
  }

  /**
   * Initialize logo manager
   */
  initialize() {
    console.log('🎨 Initializing LogoManager...');
    this.logoElement = document.getElementById('board-logo');
    
    if (!this.logoElement) {
      console.error('❌ Logo element not found! Check if #board-logo exists in HTML');
      return;
    }

    console.log('✅ Logo element found:', this.logoElement);

    // Set initial logo
    this.setLanguage('kr');

    // Attach event listeners to language toggle buttons
    this.attachEventListeners();
  }

  /**
   * Attach event listeners to language toggle buttons
   */
  attachEventListeners() {
    const krButton = document.getElementById('logo-kr');
    const enButton = document.getElementById('logo-en');

    if (krButton) {
      krButton.addEventListener('click', () => this.setLanguage('kr'));
    }

    if (enButton) {
      enButton.addEventListener('click', () => this.setLanguage('en'));
    }
  }

  /**
   * Set logo language
   * @param {string} language - 'kr' or 'en'
   */
  setLanguage(language) {
    if (this.currentLanguage === language) {
      return; // Already set
    }

    this.currentLanguage = language;
    console.log(`Setting logo language to: ${language}`);

    // Update button states
    this.updateButtonStates(language);

    // Load logo with format fallback
    this.loadLogoWithFallback(language);
  }

  /**
   * Update button active states
   * @param {string} activeLanguage - Currently active language
   */
  updateButtonStates(activeLanguage) {
    const krButton = document.getElementById('logo-kr');
    const enButton = document.getElementById('logo-en');

    if (krButton && enButton) {
      if (activeLanguage === 'kr') {
        krButton.classList.add('active');
        enButton.classList.remove('active');
      } else {
        krButton.classList.remove('active');
        enButton.classList.add('active');
      }
    }
  }

  /**
   * Load logo with format fallback
   * @param {string} language - 'kr' or 'en'
   */
  loadLogoWithFallback(language) {
    const basePath = `assets/images/background_logo_${language}`;
    let formatIndex = 0;

    const tryNextFormat = () => {
      if (formatIndex >= this.logoFormats.length) {
        // All formats failed
        console.warn(`Logo not found for language: ${language} (tried: ${this.logoFormats.join(', ')})`);
        this.logoElement.style.display = 'none';
        return;
      }

      const format = this.logoFormats[formatIndex];
      const fullPath = `${basePath}.${format}`;

      // Create temporary image to test loading
      const testImg = new Image();
      
      testImg.onload = () => {
        // Image loaded successfully
        this.logoElement.src = fullPath;
        this.logoElement.style.display = 'block';
        this.logoElement.style.visibility = 'visible';
        console.log(`✅ Logo loaded: ${language} (${format})`);
      };

      testImg.onerror = () => {
        // Try next format
        formatIndex++;
        tryNextFormat();
      };

      testImg.src = fullPath;
    };

    tryNextFormat();
  }

  /**
   * Get current language
   * @returns {string} Current language ('kr' or 'en')
   */
  getCurrentLanguage() {
    return this.currentLanguage;
  }

  /**
   * Hide logo
   */
  hideLogo() {
    if (this.logoElement) {
      this.logoElement.style.display = 'none';
    }
  }

  /**
   * Show logo
   */
  showLogo() {
    if (this.logoElement) {
      this.logoElement.style.display = 'block';
    }
  }
}

// Make LogoManager available globally
window.LogoManager = LogoManager;
