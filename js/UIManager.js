/**
 * UIManager - Manages UI elements including admin controls, player info, and turn indicators
 */

class UIManager {
  constructor(gameState, audioManager = null) {
    this.gameState = gameState;
    this.audioManager = audioManager;
    this.elements = this.initializeElements();
    this.setupEventListeners();
    this.diceRollCallback = null;
  }

  /**
   * Initialize references to DOM elements
   * @returns {Object} Object containing DOM element references
   */
  initializeElements() {
    return {
      // Dice input elements
      diceInput: document.getElementById('dice-input'),
      diceSubmit: document.getElementById('dice-submit'),
      errorMessage: document.getElementById('error-message'),
      
      // Admin buttons
      undoButton: document.getElementById('undo-button'),
      resetButton: document.getElementById('reset-button'),
      
      // Admin turn display
      adminTurnDisplay: document.getElementById('admin-turn-display'),
      
      // Admin notifications
      adminNotifications: document.getElementById('admin-notifications'),
      
      // Admin confirmation dialog
      adminConfirmDialog: document.getElementById('admin-confirm-dialog'),
      adminConfirmMessage: document.getElementById('admin-confirm-message'),
      adminConfirmYes: document.getElementById('admin-confirm-yes'),
      adminConfirmNo: document.getElementById('admin-confirm-no'),
      
      // Player name inputs
      player1NameInput: document.getElementById('player1-name-input'),
      player2NameInput: document.getElementById('player2-name-input'),
      
      // Player info elements
      player1Lap: document.getElementById('player1-lap'),
      player2Lap: document.getElementById('player2-lap'),
      player1Turn: document.getElementById('player1-turn'),
      player2Turn: document.getElementById('player2-turn'),
      
      // Player buff icons
      player1Immunity: document.getElementById('player1-immunity'),
      player2Immunity: document.getElementById('player2-immunity'),
      
      // Panels
      player1Panel: document.getElementById('player1-panel'),
      player2Panel: document.getElementById('player2-panel'),
      
      // Audio controls
      muteToggle: document.getElementById('mute-toggle'),
      volumeSlider: document.getElementById('volume-slider'),
      
      // Lap controls
      p1LapMinus: document.getElementById('p1-lap-minus'),
      p1LapPlus: document.getElementById('p1-lap-plus'),
      p1LapInput: document.getElementById('p1-lap-input'),
      p2LapMinus: document.getElementById('p2-lap-minus'),
      p2LapPlus: document.getElementById('p2-lap-plus'),
      p2LapInput: document.getElementById('p2-lap-input'),
      lapApplyButton: document.getElementById('lap-apply-button')
    };
  }

  /**
   * Set up event listeners for admin controls
   */
  setupEventListeners() {
    // Dice submit button click
    if (this.elements.diceSubmit) {
      this.elements.diceSubmit.addEventListener('click', () => {
        this.handleDiceRoll();
      });
    }

    // Enter key in dice input
    if (this.elements.diceInput) {
      this.elements.diceInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.handleDiceRoll();
        }
      });

      // Clear error message when user starts typing
      this.elements.diceInput.addEventListener('input', () => {
        this.clearErrorMessage();
      });
    }

    // Undo button
    if (this.elements.undoButton) {
      this.elements.undoButton.addEventListener('click', () => {
        this.handleUndo();
      });
    }

    // Reset button
    if (this.elements.resetButton) {
      this.elements.resetButton.addEventListener('click', () => {
        this.handleReset();
      });
    }

    // Player name input listeners
    if (this.elements.player1NameInput) {
      this.elements.player1NameInput.addEventListener('input', (e) => {
        this.handlePlayerNameChange(1, e.target.value);
      });
    }

    if (this.elements.player2NameInput) {
      this.elements.player2NameInput.addEventListener('input', (e) => {
        this.handlePlayerNameChange(2, e.target.value);
      });
    }

    // Audio controls
    if (this.elements.muteToggle) {
      this.elements.muteToggle.addEventListener('click', () => {
        this.toggleMute();
      });
    }

    if (this.elements.volumeSlider) {
      this.elements.volumeSlider.addEventListener('input', (e) => {
        this.handleVolumeChange(e.target.value);
      });
    }

    // Immunity icon click handlers - Toggle actual game state (if elements exist)
    if (this.elements.player1Immunity) {
      this.elements.player1Immunity.addEventListener('click', () => {
        this.togglePenaltyImmunity(1);
      });
    }

    if (this.elements.player2Immunity) {
      this.elements.player2Immunity.addEventListener('click', () => {
        this.togglePenaltyImmunity(2);
      });
    }
    
    // Complete game button
    const completeGameBtn = document.getElementById('complete-game-button');
    if (completeGameBtn) {
      completeGameBtn.addEventListener('click', () => {
        this.completeGame();
      });
    }
    
    // Lap control handlers - Update input values
    if (this.elements.p1LapMinus) {
      this.elements.p1LapMinus.addEventListener('click', () => {
        this.updateLapInput(1, -1);
      });
    }
    
    if (this.elements.p1LapPlus) {
      this.elements.p1LapPlus.addEventListener('click', () => {
        this.updateLapInput(1, 1);
      });
    }
    
    if (this.elements.p2LapMinus) {
      this.elements.p2LapMinus.addEventListener('click', () => {
        this.updateLapInput(2, -1);
      });
    }
    
    if (this.elements.p2LapPlus) {
      this.elements.p2LapPlus.addEventListener('click', () => {
        this.updateLapInput(2, 1);
      });
    }
    
    // Lap apply button
    if (this.elements.lapApplyButton) {
      this.elements.lapApplyButton.addEventListener('click', () => {
        this.applyLapChanges();
      });
    }
    
    // Max lap controls
    const maxLapMinus = document.getElementById('max-lap-minus');
    const maxLapPlus = document.getElementById('max-lap-plus');
    const maxLapInput = document.getElementById('max-lap-input');
    
    if (maxLapMinus && maxLapPlus && maxLapInput) {
      maxLapMinus.addEventListener('click', () => {
        let currentMax = parseInt(maxLapInput.value) || 3;
        if (currentMax > 1) {
          currentMax--;
          maxLapInput.value = currentMax;
          this.updateMaxLaps(currentMax);
        }
      });
      
      maxLapPlus.addEventListener('click', () => {
        let currentMax = parseInt(maxLapInput.value) || 3;
        if (currentMax < 10) {
          currentMax++;
          maxLapInput.value = currentMax;
          this.updateMaxLaps(currentMax);
        }
      });
      
      maxLapInput.addEventListener('change', () => {
        let value = parseInt(maxLapInput.value) || 3;
        value = Math.max(1, Math.min(10, value));
        maxLapInput.value = value;
        this.updateMaxLaps(value);
      });
    }
    
    // Font size controls
    const fontSizeMinus = document.getElementById('font-size-minus');
    const fontSizePlus = document.getElementById('font-size-plus');
    const fontSizeReset = document.getElementById('font-size-reset');
    const fontSizeDisplay = document.getElementById('font-size-display');
    
    if (fontSizeMinus && fontSizePlus && fontSizeReset && fontSizeDisplay) {
      // Load saved font size or use default
      const savedFontSize = localStorage.getItem('cardFontSize') || '2.8';
      fontSizeDisplay.textContent = savedFontSize;
      
      fontSizeMinus.addEventListener('click', () => {
        let currentSize = parseFloat(fontSizeDisplay.textContent);
        if (currentSize > 1.0) {
          currentSize -= 0.2;
          currentSize = Math.round(currentSize * 10) / 10;
          fontSizeDisplay.textContent = currentSize.toFixed(1);
          localStorage.setItem('cardFontSize', currentSize.toFixed(1));
          this.updateCardFontSize(currentSize);
          console.log(`Font size decreased to ${currentSize.toFixed(1)}rem`);
        }
      });
      
      fontSizePlus.addEventListener('click', () => {
        let currentSize = parseFloat(fontSizeDisplay.textContent);
        if (currentSize < 5.0) {
          currentSize += 0.2;
          currentSize = Math.round(currentSize * 10) / 10;
          fontSizeDisplay.textContent = currentSize.toFixed(1);
          localStorage.setItem('cardFontSize', currentSize.toFixed(1));
          this.updateCardFontSize(currentSize);
          console.log(`Font size increased to ${currentSize.toFixed(1)}rem`);
        }
      });
      
      fontSizeReset.addEventListener('click', () => {
        fontSizeDisplay.textContent = '2.8';
        localStorage.setItem('cardFontSize', '2.8');
        this.updateCardFontSize(2.8);
        console.log('Font size reset to 2.8rem (default)');
      });
    }
  }
  
  /**
   * Update card font size if a card is currently displayed
   * @param {number} size - Font size in rem
   */
  updateCardFontSize(size) {
    const descElement = document.getElementById('card-description-text');
    if (descElement) {
      descElement.style.fontSize = size + 'rem';
      console.log(`✅ Applied font size ${size}rem to current card`);
    } else {
      console.log(`ℹ️ Font size ${size}rem saved. Will apply when next card is displayed.`);
    }
  }
  
  /**
   * Update maximum laps to win
   * @param {number} maxLaps - New maximum laps value
   */
  updateMaxLaps(maxLaps) {
    this.gameState.config.lapsToWin = maxLaps;
    
    // Update player lap input max values
    const p1LapInput = document.getElementById('p1-lap-input');
    const p2LapInput = document.getElementById('p2-lap-input');
    
    if (p1LapInput) p1LapInput.max = maxLaps;
    if (p2LapInput) p2LapInput.max = maxLaps;
    
    // Update all lap displays
    this.updatePlayerInfo(1);
    this.updatePlayerInfo(2);
    
    console.log(`🏁 Max laps updated to ${maxLaps}`);
  }

  /**
   * Set the callback function for dice rolls
   * @param {Function} callback - Function to call when dice is rolled
   */
  setDiceRollCallback(callback) {
    this.diceRollCallback = callback;
  }

  /**
   * Set the callback function for undo
   * @param {Function} callback - Function to call when undo is clicked
   */
  setUndoCallback(callback) {
    this.undoCallback = callback;
  }

  /**
   * Set the callback function for reset
   * @param {Function} callback - Function to call when reset is clicked
   */
  setResetCallback(callback) {
    this.resetCallback = callback;
  }

  /**
   * Handle dice roll submission
   */
  handleDiceRoll() {
    if (!this.elements.diceInput) {
      console.warn('Dice input element not found');
      return;
    }
    
    const value = this.elements.diceInput.value.trim();
    
    // Validate input
    const validation = this.validateDiceInput(value);
    
    if (!validation.valid) {
      this.showErrorMessage(validation.error);
      return;
    }

    const diceValue = parseInt(value, 10);

    // Check if move is valid (game state check)
    if (!this.gameState.isValidMove(diceValue)) {
      const gamePhase = this.gameState.getGamePhase();
      
      if (this.gameState.isGameOver()) {
        this.showErrorMessage('Game is over!');
      } else if (gamePhase === 'animating') {
        this.showErrorMessage('Please wait for animation to complete');
      } else if (gamePhase === 'event') {
        this.showErrorMessage('Please wait for event to complete');
      } else {
        this.showErrorMessage('Invalid move');
      }
      return;
    }

    // Clear input and error
    if (this.elements.diceInput) {
      this.elements.diceInput.value = '';
    }
    this.clearErrorMessage();

    // Call the callback if set
    if (this.diceRollCallback) {
      this.diceRollCallback(diceValue);
    }
  }

  /**
   * Check if dice input should be enabled for current turn
   * @returns {boolean} True if input should be enabled
   */
  shouldEnableDiceInput() {
    // Don't enable if game is over
    if (this.gameState.isGameOver()) {
      return false;
    }

    // Don't enable if game is not in playing phase
    const gamePhase = this.gameState.getGamePhase();
    if (gamePhase !== 'playing') {
      return false;
    }

    return true;
  }

  /**
   * Validate dice input value
   * @param {string} value - Input value to validate
   * @returns {Object} Validation result with valid flag and error message
   */
  validateDiceInput(value) {
    // Check if empty
    if (value === '') {
      return { valid: false, error: 'Please enter a dice roll' };
    }

    // Check if numeric
    const numValue = Number(value);
    if (isNaN(numValue)) {
      return { valid: false, error: 'Dice roll must be a number' };
    }

    // Check if integer
    if (!Number.isInteger(numValue)) {
      return { valid: false, error: 'Dice roll must be a whole number' };
    }

    // Check if in valid range (1-6)
    if (numValue < 1 || numValue > 6) {
      return { valid: false, error: 'Dice roll must be between 1 and 6' };
    }

    return { valid: true };
  }

  /**
   * Show error message
   * @param {string} message - Error message to display
   */
  showErrorMessage(message) {
    if (this.elements.errorMessage) {
      this.elements.errorMessage.textContent = message;
      this.elements.errorMessage.style.display = 'block';
    } else {
      console.warn('Error message element not found:', message);
    }
  }

  /**
   * Show error message (alias for showErrorMessage)
   * @param {string} message - Error message to display
   */
  showError(message) {
    this.showErrorMessage(message);
  }

  /**
   * Clear error message
   */
  clearErrorMessage() {
    if (this.elements.errorMessage) {
      this.elements.errorMessage.textContent = '';
      this.elements.errorMessage.style.display = 'none';
    }
  }

  /**
   * Enable dice input
   * @param {boolean} force - Force enable even if conditions not met
   */
  enableDiceInput(force = false) {
    // Only enable if conditions are met (unless forced)
    if (!force && !this.shouldEnableDiceInput()) {
      return;
    }

    if (this.elements.diceInput) {
      this.elements.diceInput.disabled = false;
      this.elements.diceInput.focus();
    }
    if (this.elements.diceSubmit) {
      this.elements.diceSubmit.disabled = false;
    }
  }

  /**
   * Disable dice input (during animations)
   */
  disableDiceInput() {
    if (this.elements.diceInput) {
      this.elements.diceInput.disabled = true;
    }
    if (this.elements.diceSubmit) {
      this.elements.diceSubmit.disabled = true;
    }
  }

  /**
   * Update player info display
   * @param {number} playerId - Player ID to update
   */
  updatePlayerInfo(playerId) {
    this.updateLapDisplay(playerId);
    this.updatePlayerBuffs(playerId);
    this.updateAdminPlayerInfo(playerId);
  }

  /**
   * Update admin panel player info
   * @param {number} playerId - Player ID
   */
  updateAdminPlayerInfo(playerId) {
    const player = this.gameState.getPlayer(playerId);
    if (!player) return;
    
    const lap = player.lap;
    const lapsToWin = this.gameState.config.lapsToWin;
    const displayLap = Math.min(lap, lapsToWin);
    const lapText = `Lap ${displayLap}/${lapsToWin}`;
    
    // Update lap display
    const lapElement = document.getElementById(`admin-p${playerId}-lap`);
    if (lapElement) {
      lapElement.textContent = lapText;
    }
    
    // Update immunity icon
    const immunityIcon = document.getElementById(`admin-p${playerId}-immunity`);
    if (immunityIcon) {
      if (player.penaltyImmunity) {
        immunityIcon.classList.add('active');
        immunityIcon.style.opacity = '1';
      } else {
        immunityIcon.classList.remove('active');
        immunityIcon.style.opacity = '0.3';
      }
    }
  }

  /**
   * Update player buff icons (immunity, etc.)
   * @param {number} playerId - Player ID
   */
  updatePlayerBuffs(playerId) {
    const player = this.gameState.getPlayer(playerId);
    if (!player) return;
    
    // Check if immunity icon elements exist (they may not in current HTML)
    const immunityIcon = playerId === 1 ? this.elements.player1Immunity : this.elements.player2Immunity;
    
    if (immunityIcon) {
      // Update immunity icon based on player state
      if (player.penaltyImmunity) {
        // Player has immunity - light it up
        immunityIcon.classList.remove('dimmed');
        immunityIcon.classList.add('active');
      } else {
        // Player doesn't have immunity - dim it
        immunityIcon.classList.remove('active');
        immunityIcon.classList.add('dimmed');
      }
    }
  }

  /**
   * Toggle penalty immunity (for admin control)
   * @param {number} playerId - Player ID
   */
  togglePenaltyImmunity(playerId) {
    const player = this.gameState.getPlayer(playerId);
    if (!player) return;
    
    // Toggle the actual game state
    if (player.penaltyImmunity) {
      // Remove immunity
      this.gameState.usePenaltyImmunity(playerId);
      console.log(`Player ${playerId} penalty immunity removed (admin toggle)`);
    } else {
      // Grant immunity
      this.gameState.grantPenaltyImmunity(playerId);
      console.log(`Player ${playerId} penalty immunity granted (admin toggle)`);
    }
    
    // Update the visual display
    this.updatePlayerBuffs(playerId);
    
    // Also update admin player info
    this.updateAdminPlayerInfo(playerId);
  }

  /**
   * Update lap counter display for a player
   * @param {number} playerId - Player ID
   */
  updateLapDisplay(playerId) {
    const lap = this.gameState.getPlayerLap(playerId);
    const lapsToWin = this.gameState.config.lapsToWin;
    
    // Cap display at lapsToWin (don't show "Lap 4/3")
    const displayLap = Math.min(lap, lapsToWin);
    const lapText = `Lap ${displayLap}/${lapsToWin}`;
    
    if (playerId === 1 && this.elements.player1Lap) {
      this.elements.player1Lap.textContent = lapText;
    } else if (playerId === 2 && this.elements.player2Lap) {
      this.elements.player2Lap.textContent = lapText;
    }
  }

  /**
   * Update turn indicator to show which player's turn it is
   */
  updateTurnIndicator() {
    const currentTurn = this.gameState.getCurrentTurn();
    const player = this.gameState.getPlayer(currentTurn);
    const playerName = player ? player.name : `플레이어 ${currentTurn}`;
    
    // Update Player 1 indicator (if elements exist)
    if (currentTurn === 1) {
      if (this.elements.player1Turn) {
        this.elements.player1Turn.textContent = '당신의 턴';
        this.elements.player1Turn.classList.add('active');
      }
      if (this.elements.player2Turn) {
        this.elements.player2Turn.textContent = '';
        this.elements.player2Turn.classList.remove('active');
      }
    } 
    // Update Player 2 indicator (if elements exist)
    else if (currentTurn === 2) {
      if (this.elements.player2Turn) {
        this.elements.player2Turn.textContent = '당신의 턴';
        this.elements.player2Turn.classList.add('active');
      }
      if (this.elements.player1Turn) {
        this.elements.player1Turn.textContent = '';
        this.elements.player1Turn.classList.remove('active');
      }
    }
    
    // Update admin panel turn display
    if (this.elements.adminTurnDisplay) {
      const playerColor = player ? player.color : (currentTurn === 1 ? '#FF6B6B' : '#4ECDC4');
      this.elements.adminTurnDisplay.innerHTML = `
        <span class="turn-player-name" style="color: ${playerColor}">${playerName}</span>
      `;
    }
    
    // Enable dice input (with safety delay to ensure game phase is ready)
    setTimeout(() => {
      this.enableDiceInput(true); // Force enable
    }, 100);
  }

  /**
   * Initialize all UI elements with current game state
   */
  initialize() {
    // Update lap displays
    this.updateLapDisplay(1);
    this.updateLapDisplay(2);
    
    // Update lap controls
    this.updateAllLapControls();
    
    // Update turn indicator
    this.updateTurnIndicator();
    
    // Enable dice input
    this.enableDiceInput();
  }

  /**
   * Show event pop-up with type-based styling
   * @param {string} type - Type of event (golden, mission, penalty, move, danjin)
   * @param {Object} content - Content to display in pop-up
   * @returns {HTMLElement} The popup content element
   */
  showEventPopup(type, content) {
    const overlay = document.getElementById('popup-overlay');
    const popupContent = document.getElementById('popup-content');
    
    // Clear previous content
    popupContent.innerHTML = '';
    popupContent.className = 'popup-content';
    
    // Add type-specific class
    popupContent.classList.add(`popup-${type}`);
    
    // Build popup based on type
    switch (type) {
      case 'golden':
        this.buildGoldenCardPopup(popupContent, content);
        break;
      case 'mission':
        this.buildMissionPopup(popupContent, content);
        break;
      case 'penalty':
        this.buildPenaltyPopup(popupContent, content);
        break;
      case 'move':
        this.buildMovePopup(popupContent, content);
        break;
      case 'danjin':
        this.buildDanjinPopup(popupContent, content);
        break;
      default:
        this.buildGenericPopup(popupContent, content);
    }
    
    // Show overlay with fade-in
    overlay.style.display = 'flex';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.style.transition = 'opacity 0.3s ease-in-out';
      overlay.style.opacity = '1';
    }, 10);
    
    return popupContent;
  }

  /**
   * Build Golden Card popup content
   * @param {HTMLElement} container - Container element
   * @param {Object} content - Content data
   */
  buildGoldenCardPopup(container, content) {
    container.innerHTML = `
      <div class="popup-header">
        <h2 class="popup-title">✨ Golden Card ✨</h2>
      </div>
      <div class="popup-body">
        <div class="golden-card-image">🎴</div>
        <div class="golden-card-reward">${content.reward || 'You found a Golden Card!'}</div>
      </div>
      <div class="popup-footer">
        <button class="btn-primary popup-close-btn">Continue</button>
      </div>
    `;
    
    // Add close button listener
    const closeBtn = container.querySelector('.popup-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closePopup();
      });
    }
  }

  /**
   * Build Mission popup content
   * @param {HTMLElement} container - Container element
   * @param {Object} content - Content data
   */
  buildMissionPopup(container, content) {
    const missionType = content.type || (Math.random() > 0.5 ? '관객과 함께 미션!' : '나 혼자 미션!');
    
    container.innerHTML = `
      <div class="popup-header">
        <h2 class="popup-title">${missionType}</h2>
      </div>
      <div class="popup-body">
        <div class="mission-icon">❓</div>
        <div class="mission-text">${content.description || 'Complete the mission!'}</div>
      </div>
      <div class="popup-footer">
        <button class="btn-primary popup-close-btn">Accept Mission</button>
      </div>
    `;
    
    // Add close button listener
    const closeBtn = container.querySelector('.popup-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closePopup();
      });
    }
  }

  /**
   * Build Penalty popup content
   * @param {HTMLElement} container - Container element
   * @param {Object} content - Content data
   */
  buildPenaltyPopup(container, content) {
    container.innerHTML = `
      <div class="popup-header">
        <h2 class="popup-title">벌칙 발동!</h2>
      </div>
      <div class="popup-body">
        <div class="penalty-icon">💀</div>
        <div class="penalty-text">${content.description || 'Penalty activated!'}</div>
      </div>
      <div class="popup-footer">
        <button class="btn-primary popup-close-btn">Accept Penalty</button>
      </div>
    `;
    
    // Add close button listener
    const closeBtn = container.querySelector('.popup-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closePopup();
      });
    }
  }

  /**
   * Build Move popup content
   * @param {HTMLElement} container - Container element
   * @param {Object} content - Content data
   */
  buildMovePopup(container, content) {
    const direction = content.direction === 'forward' ? '앞으로' : '뒤로';
    const icon = content.direction === 'forward' ? '⬆️' : '⬇️';
    
    container.innerHTML = `
      <div class="popup-header">
        <h2 class="popup-title">Move Tile</h2>
      </div>
      <div class="popup-body">
        <div class="move-icon">${icon}</div>
        <div class="move-text">${content.steps}칸 ${direction}!</div>
      </div>
      <div class="popup-footer">
        <button class="btn-primary popup-close-btn">Continue</button>
      </div>
    `;
    
    // Add close button listener
    const closeBtn = container.querySelector('.popup-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closePopup();
      });
    }
  }

  /**
   * Build Danjin popup content
   * @param {HTMLElement} container - Container element
   * @param {Object} content - Content data
   */
  buildDanjinPopup(container, content) {
    container.innerHTML = `
      <div class="popup-header">
        <h2 class="popup-title">단진의 랜덤 항아리</h2>
      </div>
      <div class="popup-body">
        <div class="danjin-instruction">Choose a pot!</div>
        <div class="pot-container">
          <div class="pot" data-pot="1">🏺</div>
          <div class="pot" data-pot="2">🏺</div>
          <div class="pot" data-pot="3">🏺</div>
        </div>
        <div class="pot-outcome" style="display: none;"></div>
      </div>
    `;
    
    // Add pot click listeners if callback provided
    if (content.onPotSelect) {
      const pots = container.querySelectorAll('.pot');
      pots.forEach(pot => {
        pot.addEventListener('click', () => {
          const potNumber = parseInt(pot.dataset.pot);
          content.onPotSelect(potNumber);
        });
      });
    }
  }

  /**
   * Build generic popup content
   * @param {HTMLElement} container - Container element
   * @param {Object} content - Content data
   */
  buildGenericPopup(container, content) {
    container.innerHTML = `
      <div class="popup-header">
        <h2 class="popup-title">${content.title || 'Event'}</h2>
      </div>
      <div class="popup-body">
        <p>${content.message || ''}</p>
      </div>
      <div class="popup-footer">
        <button class="btn-primary popup-close-btn">Close</button>
      </div>
    `;
    
    // Add close button listener
    const closeBtn = container.querySelector('.popup-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closePopup();
      });
    }
  }

  /**
   * Close popup with fade-out animation
   * @returns {Promise} Promise that resolves when popup is closed
   */
  closePopup() {
    return new Promise((resolve) => {
      const overlay = document.getElementById('popup-overlay');
      
      // Fade out
      overlay.style.transition = 'opacity 0.3s ease-in-out';
      overlay.style.opacity = '0';
      
      // Hide after animation
      setTimeout(() => {
        overlay.style.display = 'none';
        resolve();
      }, 300);
    });
  }

  /**
   * Show tile selector overlay for Abyss event
   * @param {Function} callback - Callback function when tile is selected
   */
  showTileSelector(callback) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'tile-selector-overlay';
    overlay.innerHTML = `
      <h2 class="tile-selector-title">🌀 Abyss Portal 🌀</h2>
      <p class="tile-selector-instruction">Click any tile to teleport</p>
    `;
    
    // Add overlay to board container instead of body
    const boardContainer = document.querySelector('.board-container');
    if (boardContainer) {
      boardContainer.appendChild(overlay);
    } else {
      document.body.appendChild(overlay);
    }
    
    // Make all tiles selectable
    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => {
      tile.classList.add('tile-selectable');
      
      const clickHandler = () => {
        const position = parseInt(tile.dataset.position);
        
        // Remove selectable class from all tiles
        tiles.forEach(t => {
          t.classList.remove('tile-selectable');
          t.replaceWith(t.cloneNode(true)); // Remove all event listeners
        });
        
        // Remove overlay
        overlay.remove();
        
        // Call callback with selected position
        if (callback) {
          callback(position);
        }
      };
      
      tile.addEventListener('click', clickHandler);
    });
  }

  /**
   * Add notification to admin panel
   * @param {string} message - Notification message
   * @param {string} type - Notification type (skip-turn, info, warning)
   */
  addAdminNotification(message, type = 'info') {
    if (!this.elements.adminNotifications) return;
    
    // Remove placeholder if it exists
    const placeholder = this.elements.adminNotifications.querySelector('.notification-placeholder');
    if (placeholder) {
      placeholder.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `admin-notification ${type}`;
    
    // Add timestamp
    const timestamp = new Date().toLocaleTimeString('ko-KR', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
    notification.innerHTML = `<strong>[${timestamp}]</strong> ${message}`;
    
    // Add to notifications (newest first)
    this.elements.adminNotifications.insertBefore(notification, this.elements.adminNotifications.firstChild);
    
    // Remove old notifications (keep max 5)
    const notifications = this.elements.adminNotifications.querySelectorAll('.admin-notification');
    if (notifications.length > 5) {
      notifications[notifications.length - 1].remove();
    }
    
    // Auto-remove after 10 seconds for non-skip-turn notifications
    if (type !== 'skip-turn') {
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 10000);
    }
  }

  /**
   * Show admin confirmation dialog (stays in admin panel, not on game board)
   * @param {string} message - Confirmation message
   * @param {string} icon - Icon to display (default: ❓)
   * @returns {Promise<boolean>} True if user confirms
   */
  showAdminConfirm(message, icon = '❓') {
    return new Promise((resolve) => {
      if (!this.elements.adminConfirmDialog) {
        // Fallback to regular confirm if admin dialog not available
        resolve(confirm(message));
        return;
      }

      // Set message and icon
      if (this.elements.adminConfirmMessage) {
        this.elements.adminConfirmMessage.textContent = message;
      }
      
      const iconElement = this.elements.adminConfirmDialog.querySelector('.admin-confirm-icon');
      if (iconElement) {
        iconElement.textContent = icon;
      }

      // Show dialog
      this.elements.adminConfirmDialog.style.display = 'block';

      // Handle Yes button
      const handleYes = () => {
        cleanup();
        resolve(true);
      };

      // Handle No button
      const handleNo = () => {
        cleanup();
        resolve(false);
      };

      // Cleanup function
      const cleanup = () => {
        this.elements.adminConfirmDialog.style.display = 'none';
        if (this.elements.adminConfirmYes) {
          this.elements.adminConfirmYes.removeEventListener('click', handleYes);
        }
        if (this.elements.adminConfirmNo) {
          this.elements.adminConfirmNo.removeEventListener('click', handleNo);
        }
      };

      // Attach event listeners
      if (this.elements.adminConfirmYes) {
        this.elements.adminConfirmYes.addEventListener('click', handleYes);
      }
      if (this.elements.adminConfirmNo) {
        this.elements.adminConfirmNo.addEventListener('click', handleNo);
      }
    });
  }

  /**
   * Complete game manually (admin button)
   */
  completeGame() {
    console.log('🎉 Game completed manually by admin');
    this.showWinScreen(0); // Pass 0 to show generic completion message
    this.playFireworks();
    
    // Play victory music
    if (this.audioManager) {
      this.audioManager.playVictoryMusic();
    }
  }

  /**
   * Show win screen with celebration
   * @param {number} winnerId - ID of winning player
   */
  showWinScreen(winnerId) {
    const winScreen = document.getElementById('win-screen');
    const winnerText = document.getElementById('winner-text');
    const prizeList = document.getElementById('prize-list');
    
    if (!winScreen || !winnerText) {
      console.warn('Win screen elements not found');
      return;
    }
    
    // Set message (already in HTML, but ensure it's set)
    winnerText.textContent = '곧 추첨이 진행되니 잠시만 기다려주세요';
    winnerText.style.color = '#fff';
    
    // Populate prize list from inventory
    if (prizeList) {
      this.displayPrizeList(prizeList);
    }
    
    // Show win screen with fade-in
    winScreen.style.display = 'flex';
    winScreen.style.opacity = '0';
    setTimeout(() => {
      winScreen.style.transition = 'opacity 0.5s ease-in-out';
      winScreen.style.opacity = '1';
    }, 10);
    
    // Play fireworks animation
    this.playFireworks();
    
    // Disable game controls
    this.disableDiceInput();
  }

  /**
   * Display prize list in win screen
   * @param {HTMLElement} prizeListElement - Prize list container element
   */
  displayPrizeList(prizeListElement) {
    const inventoryManager = window.game?.inventoryManager;
    
    if (!inventoryManager) {
      prizeListElement.innerHTML = '<p class="no-prizes">경품 정보를 불러올 수 없습니다</p>';
      return;
    }
    
    // Get shared inventory (it's an object with itemName: quantity)
    const inventory = inventoryManager.getInventory(0); // Pass any player ID (not used)
    
    if (!inventory || Object.keys(inventory).length === 0) {
      prizeListElement.innerHTML = '<p class="no-prizes">누적된 경품이 없습니다</p>';
      return;
    }
    
    // Create prize list HTML with designated areas for up to 6 items
    let html = '<ul class="prize-items">';
    
    const entries = Object.entries(inventory);
    
    // Designated positions scattered around the screen for up to 8 items
    // Balanced distribution using empty spaces, avoiding center (25-75% horizontal, 30-70% vertical)
    // and keeping good margins from edges (min 6%)
    const designatedAreas = [
      { left: 8, top: 8 },      // Index 0 → Top-left
      { left: 62, top: 86 },    // Index 1 → Bottom-right
      { left: 10, top: 26 },    // Index 2 → Upper-left (below top-left)
      { left: 72, top: 8 },     // Index 3 → Top-right
      { left: 14, top: 78 },    // Index 4 → Lower-left
      { left: 68, top: 22 },    // Index 5 → Upper-right (below top-right)
      { left: 6, top: 64 },     // Index 6 → Middle-left (between upper and lower)
      { left: 66, top: 68 }     // Index 7 → Lower-right (above bottom-right)
    ];
    
    entries.forEach(([itemName, quantity], index) => {
      // Use designated area for this index, or wrap around if more than 6 items
      const areaIndex = index % designatedAreas.length;
      const area = designatedAreas[areaIndex];
      
      // Use the designated position directly (no random variation to ensure spread)
      const left = area.left;
      const top = area.top;
      
      // Random animation delay and duration for variety
      const delay = index * 0.3;
      const duration = 3 + Math.random() * 2; // 3-5 seconds
      
      html += `
        <li class="prize-item" style="left: ${left}%; top: ${top}%; animation-delay: ${delay}s; animation-duration: ${duration}s;">
          ${itemName} x${quantity}
        </li>
      `;
    });
    
    html += '</ul>';
    
    prizeListElement.innerHTML = html;
  }

  /**
   * Play fireworks animation
   */
  playFireworks() {
    const container = document.getElementById('fireworks-container');
    
    if (!container) {
      console.warn('Fireworks container not found');
      return;
    }
    
    // Clear previous fireworks
    container.innerHTML = '';
    
    // Create multiple fireworks
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        this.createFirework(container);
      }, i * 300);
    }
  }

  /**
   * Create a single firework
   * @param {HTMLElement} container - Container for firework
   */
  createFirework(container) {
    if (!container) return;
    
    const firework = document.createElement('div');
    firework.className = 'firework';
    
    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    firework.style.left = `${x}%`;
    firework.style.top = `${y}%`;
    firework.style.position = 'absolute';
    firework.style.width = '10px';
    firework.style.height = '10px';
    firework.style.borderRadius = '50%';
    firework.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    firework.style.boxShadow = `0 0 20px hsl(${Math.random() * 360}, 100%, 50%)`;
    firework.style.animation = 'firework-explode 1s ease-out forwards';
    
    container.appendChild(firework);
    
    // Remove after animation
    setTimeout(() => {
      firework.remove();
    }, 1000);
  }

  /**
   * Play screen flash effect
   * @param {string} color - Color of flash (e.g., 'red', '#ff0000')
   */
  playFlashEffect(color) {
    const flash = document.createElement('div');
    flash.style.position = 'absolute';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.backgroundColor = color;
    flash.style.opacity = '0';
    flash.style.zIndex = '999';
    flash.style.pointerEvents = 'none';
    flash.style.transition = 'opacity 0.2s ease-in-out';
    flash.style.borderRadius = 'var(--border-radius)';
    
    // Add flash to board container instead of body
    const boardContainer = document.querySelector('.board-container');
    if (boardContainer) {
      boardContainer.appendChild(flash);
    } else {
      document.body.appendChild(flash);
    }
    
    // Flash in
    setTimeout(() => {
      flash.style.opacity = '0.7';
    }, 10);
    
    // Flash out
    setTimeout(() => {
      flash.style.opacity = '0';
    }, 250);
    
    // Remove element
    setTimeout(() => {
      flash.remove();
    }, 500);
  }

  /**
   * Set the audio manager instance
   * @param {AudioManager} audioManager - AudioManager instance
   */
  setAudioManager(audioManager) {
    this.audioManager = audioManager;
    
    // Initialize audio controls with current audio manager state
    if (this.audioManager) {
      this.updateAudioControls();
    }
  }

  /**
   * Toggle mute state
   */
  toggleMute() {
    if (!this.audioManager) return;
    
    const currentMuted = this.audioManager.isMuted();
    this.audioManager.setMuted(!currentMuted);
    
    // Update button icon
    this.updateMuteButton();
  }

  /**
   * Handle volume slider change
   * @param {number} value - Volume slider value (0-100)
   */
  handleVolumeChange(value) {
    if (!this.audioManager) return;
    
    // Convert from 0-100 to 0-1
    const volume = value / 100;
    this.audioManager.setVolume(volume);
  }

  /**
   * Update mute button icon based on current state
   */
  updateMuteButton() {
    if (!this.audioManager || !this.elements.muteToggle) return;
    
    const isMuted = this.audioManager.isMuted();
    if (this.elements.muteToggle) {
      this.elements.muteToggle.textContent = isMuted ? '🔇' : '🔊';
      this.elements.muteToggle.title = isMuted ? 'Unmute' : 'Mute';
    }
  }

  /**
   * Update audio controls to reflect current audio manager state
   */
  updateAudioControls() {
    if (!this.audioManager) return;
    
    // Update mute button
    this.updateMuteButton();
    
    // Update volume slider
    if (this.elements.volumeSlider) {
      const volume = this.audioManager.getVolume();
      this.elements.volumeSlider.value = Math.round(volume * 100);
    }
  }

  /**
   * Handle player name change
   * @param {number} playerId - Player ID (1 or 2)
   * @param {string} newName - New player name
   */
  handlePlayerNameChange(playerId, newName) {
    // Update player name in game state
    const player = this.gameState.getPlayer(playerId);
    if (player) {
      player.name = newName || `Player ${playerId}`;
      
      // Update turn indicator to reflect new name
      this.updateTurnIndicator();
      
      // Save to localStorage for persistence
      localStorage.setItem(`player${playerId}Name`, player.name);
      
      console.log(`Player ${playerId} name changed to: ${player.name}`);
    }
  }

  /**
   * Load saved player names from localStorage
   */
  loadSavedPlayerNames() {
    const player1Name = localStorage.getItem('player1Name');
    const player2Name = localStorage.getItem('player2Name');
    
    if (player1Name) {
      const player1 = this.gameState.getPlayer(1);
      if (player1) {
        player1.name = player1Name;
        if (this.elements.player1NameInput) {
          this.elements.player1NameInput.value = player1Name;
        }
      }
    }
    
    if (player2Name) {
      const player2 = this.gameState.getPlayer(2);
      if (player2) {
        player2.name = player2Name;
        if (this.elements.player2NameInput) {
          this.elements.player2NameInput.value = player2Name;
        }
      }
    }
    
    // Update turn indicator with loaded names
    this.updateTurnIndicator();
  }

  /**
   * Handle undo button click
   */
  handleUndo() {
    if (this.undoCallback) {
      this.undoCallback();
    }
  }

  /**
   * Handle reset button click
   */
  async handleReset() {
    // Show confirmation dialog in admin panel
    const confirmed = await this.showAdminConfirm(
      '게임을 초기화하시겠습니까?\n모든 진행 상황이 삭제됩니다.',
      '🔄'
    );
    
    if (confirmed) {
      // Close win screen if open
      this.hideWinScreen();
      
      // Call reset callback
      if (this.resetCallback) {
        this.resetCallback();
      }
    }
  }

  /**
   * Hide win screen
   */
  hideWinScreen() {
    const winScreen = document.getElementById('win-screen');
    if (winScreen) {
      winScreen.style.display = 'none';
    }
  }

  /**
   * Show restore game dialog in admin panel
   * @param {Object} savedState - Saved game state
   * @returns {Promise<boolean>} True if user wants to restore
   */
  async showRestoreDialog(savedState) {
    const lastSaved = new Date(savedState.lastSaved);
    const gameStarted = new Date(savedState.gameStarted);
    const timeAgo = this.getTimeAgo(lastSaved);
    const duration = this.getGameDuration(gameStarted, lastSaved);
    
    const player1 = savedState.players[0];
    const player2 = savedState.players[1];
    
    const message = 
      `이전 게임을 계속하시겠습니까?\n\n` +
      `⏰ ${timeAgo} | ⏱️ ${duration}\n` +
      `${player1.name}: Lap ${player1.lap}, 위치 ${player1.position + 1}\n` +
      `${player2.name}: Lap ${player2.lap}, 위치 ${player2.position + 1}\n` +
      `현재 턴: ${savedState.currentTurn === 1 ? player1.name : player2.name}`;
    
    return await this.showAdminConfirm(message, '💾');
  }

  /**
   * Get time ago string
   * @param {Date} date - Date to compare
   * @returns {string} Time ago string
   */
  getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return `${seconds}초 전`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}분 전`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}시간 전`;
    const days = Math.floor(hours / 24);
    return `${days}일 전`;
  }

  /**
   * Get game duration string
   * @param {Date} start - Start date
   * @param {Date} end - End date
   * @returns {string} Duration string
   */
  getGameDuration(start, end) {
    const seconds = Math.floor((end - start) / 1000);
    if (seconds < 60) return `${seconds}초`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}분`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}시간 ${mins}분`;
  }

  /**
   * Update undo button state
   */
  updateUndoButton() {
    if (!this.elements.undoButton) return;
    
    const canUndo = this.gameState.canUndo();
    this.elements.undoButton.disabled = !canUndo;
  }
  
  /**
   * Update lap input value (+ or - buttons)
   * @param {number} playerId - Player ID (1 or 2)
   * @param {number} change - Change amount (+1 or -1)
   */
  updateLapInput(playerId, change) {
    const lapInput = playerId === 1 ? this.elements.p1LapInput : this.elements.p2LapInput;
    if (!lapInput) return;
    
    const currentValue = parseInt(lapInput.value) || 1;
    const newValue = currentValue + change;
    const maxLap = this.gameState.config.lapsToWin;
    
    // Validate new lap value (1 to maxLap)
    if (newValue < 1 || newValue > maxLap) {
      return;
    }
    
    lapInput.value = newValue;
  }
  
  /**
   * Apply lap changes from input fields
   */
  applyLapChanges() {
    const maxLap = this.gameState.config.lapsToWin;
    
    // Apply Player 1 lap
    if (this.elements.p1LapInput) {
      const p1Lap = parseInt(this.elements.p1LapInput.value) || 1;
      if (p1Lap >= 1 && p1Lap <= maxLap) {
        this.gameState.setPlayerLap(1, p1Lap);
        this.updateLapDisplay(1);
        this.updateAdminPlayerInfo(1);
        console.log(`Admin set Player 1 lap to ${p1Lap}`);
      }
    }
    
    // Apply Player 2 lap
    if (this.elements.p2LapInput) {
      const p2Lap = parseInt(this.elements.p2LapInput.value) || 1;
      if (p2Lap >= 1 && p2Lap <= maxLap) {
        this.gameState.setPlayerLap(2, p2Lap);
        this.updateLapDisplay(2);
        this.updateAdminPlayerInfo(2);
        console.log(`Admin set Player 2 lap to ${p2Lap}`);
      }
    }
    
    // Show confirmation
    this.showError('Lap 변경이 적용되었습니다');
    setTimeout(() => this.clearErrorMessage(), 2000);
  }
  
  /**
   * Update lap control display in admin panel
   * @param {number} playerId - Player ID (1 or 2)
   */
  updateLapControlDisplay(playerId) {
    const player = this.gameState.getPlayer(playerId);
    if (!player) return;
    
    const lapInput = playerId === 1 ? this.elements.p1LapInput : this.elements.p2LapInput;
    const lapMinusButton = playerId === 1 ? this.elements.p1LapMinus : this.elements.p2LapMinus;
    const lapPlusButton = playerId === 1 ? this.elements.p1LapPlus : this.elements.p2LapPlus;
    
    if (lapInput) {
      lapInput.value = player.lap;
    }
    
    // Disable minus button if at lap 1
    if (lapMinusButton) {
      lapMinusButton.disabled = player.lap <= 1;
    }
    
    // Disable plus button if at max lap
    if (lapPlusButton) {
      lapPlusButton.disabled = player.lap >= this.gameState.config.lapsToWin;
    }
  }
  
  /**
   * Update all lap control displays
   */
  updateAllLapControls() {
    this.updateLapControlDisplay(1);
    this.updateLapControlDisplay(2);
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = UIManager;
}

console.log('UIManager.js loaded');
