/**
 * Main entry point for Dungeon Fighter Board Game
 * Initializes all managers and starts the game
 */

// Global game instance
let game = null;

/**
 * Update loading progress bar
 * @param {number} progress - Progress percentage (0-100)
 * @param {string} message - Loading message to display
 */
function updateLoadingProgress(progress, message) {
  const progressBar = document.getElementById('loading-progress');
  const loadingScreen = document.getElementById('loading-screen');
  
  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
  
  if (loadingScreen && message) {
    let messageElement = loadingScreen.querySelector('.loading-message');
    if (!messageElement) {
      messageElement = document.createElement('p');
      messageElement.className = 'loading-message';
      loadingScreen.appendChild(messageElement);
    }
    messageElement.textContent = message;
  }
}

/**
 * Show error screen with retry option
 * @param {string} errorMessage - Error message to display
 * @param {Function} retryCallback - Function to call on retry
 */
function showErrorScreen(errorMessage, retryCallback) {
  const loadingScreen = document.getElementById('loading-screen');
  if (!loadingScreen) return;
  
  loadingScreen.innerHTML = `
    <div class="error-container">
      <h1>게임 로딩 오류</h1>
      <p class="error-message">${errorMessage}</p>
      <button id="retry-button" class="btn-primary">다시 시도</button>
    </div>
  `;
  
  const retryButton = document.getElementById('retry-button');
  if (retryButton && retryCallback) {
    retryButton.addEventListener('click', retryCallback);
  }
}

/**
 * Preload all game assets (images and audio)
 * @returns {Promise<void>} Resolves when all assets are loaded
 */
async function preloadAssets() {
  const imagesToLoad = [];
  const audioToLoad = [];
  
  // Collect all image paths from TILE_IMAGES
  Object.values(TILE_IMAGES).forEach(imagePath => {
    if (imagePath && typeof imagePath === 'string') {
      imagesToLoad.push(imagePath);
    }
  });
  
  updateLoadingProgress(10, 'Loading images...');
  
  // Preload images
  const imagePromises = imagesToLoad.map(src => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(src);
      img.onerror = () => {
        console.warn(`Failed to load image: ${src}`);
        resolve(src); // Resolve anyway to not block loading
      };
      img.src = src;
    });
  });
  
  try {
    await Promise.all(imagePromises);
    updateLoadingProgress(50, 'Images loaded successfully');
  } catch (error) {
    console.warn('Some images failed to load:', error);
  }
  
  updateLoadingProgress(60, 'Loading audio...');
  
  // Preload audio files
  let audioManager;
  try {
    audioManager = new AudioManager(AUDIO_CONFIG);
    await audioManager.preloadAudio(AUDIO_CONFIG);
    updateLoadingProgress(75, 'Audio loaded successfully');
  } catch (error) {
    console.warn('Audio preload failed, will load on demand:', error);
    updateLoadingProgress(75, 'Audio will load on demand');
    audioManager = new AudioManager(AUDIO_CONFIG);
  }
  
  updateLoadingProgress(90, 'Assets loaded successfully');
  
  return { audioManager };
}

/**
 * Validate configuration
 * @returns {boolean} True if configuration is valid
 */
function validateConfiguration() {
  try {
    // Check if BOARD_CONFIG exists
    if (!BOARD_CONFIG) {
      throw new Error('BOARD_CONFIG is not defined');
    }
    
    // Check required properties
    if (!BOARD_CONFIG.size || !BOARD_CONFIG.totalTiles || !BOARD_CONFIG.players) {
      throw new Error('BOARD_CONFIG is missing required properties');
    }
    
    // Check if AUDIO_CONFIG exists
    if (!AUDIO_CONFIG) {
      throw new Error('AUDIO_CONFIG is not defined');
    }
    
    // Check if TILE_IMAGES exists
    if (!TILE_IMAGES) {
      throw new Error('TILE_IMAGES is not defined');
    }
    
    console.log('Configuration validated successfully');
    return true;
  } catch (error) {
    console.error('Configuration validation failed:', error);
    return false;
  }
}

/**
 * Initialize all manager classes
 * @param {AudioManager} audioManager - Pre-initialized AudioManager
 * @returns {Object} Object containing all manager instances
 */
function initializeManagers(audioManager) {
  updateLoadingProgress(92, 'Initializing game managers...');
  
  // Initialize GameStateManager
  const gameStateManager = new GameStateManager(BOARD_CONFIG);
  console.log('GameStateManager initialized');
  
  // Initialize CardDeckManager
  const cardDeckManager = new CardDeckManager();
  cardDeckManager.initializeDecks();
  console.log('CardDeckManager initialized');
  
  // Initialize InventoryManager
  const inventoryManager = new InventoryManager(gameStateManager);
  console.log('InventoryManager initialized');
  
  // Initialize BoardManager
  const boardManager = new BoardManager(BOARD_CONFIG);
  console.log('BoardManager initialized');
  
  // Initialize MovementController
  const movementController = new MovementController(gameStateManager, boardManager, audioManager);
  console.log('MovementController initialized');
  
  // Initialize EventHandler
  const eventHandler = new EventHandler(gameStateManager, boardManager, audioManager, movementController);
  eventHandler.initialize();
  console.log('EventHandler initialized');
  
  // Make eventHandler globally accessible for popup close buttons
  window.eventHandler = eventHandler;
  
  // Initialize UIManager
  const uiManager = new UIManager(gameStateManager, audioManager);
  uiManager.initialize();
  
  // Load saved player names from localStorage
  uiManager.loadSavedPlayerNames();
  
  // Update admin player info on initialization
  uiManager.updateAdminPlayerInfo(1);
  uiManager.updateAdminPlayerInfo(2);
  
  console.log('UIManager initialized');
  
  // Set UIManager reference in EventHandler (for mission failure UI updates)
  eventHandler.setUIManager(uiManager);
  
  // Initialize TestManager for development/testing
  const testManager = new TestManager(gameStateManager, boardManager, eventHandler);
  testManager.initialize();
  console.log('TestManager initialized');
  
  // Initialize AdminInventoryManager for admin controls
  const adminInventoryManager = new AdminInventoryManager(inventoryManager, cardDeckManager);
  adminInventoryManager.initialize();
  console.log('AdminInventoryManager initialized');
  
  // Initialize LogoManager for center logo
  const logoManager = new LogoManager();
  logoManager.initialize();
  console.log('LogoManager initialized');
  
  updateLoadingProgress(95, 'Managers initialized');
  
  return {
    gameStateManager,
    cardDeckManager,
    inventoryManager,
    adminInventoryManager,
    logoManager,
    notificationManager: NotificationManager,
    boardManager,
    movementController,
    audioManager,
    eventHandler,
    uiManager,
    testManager
  };
}

/**
 * Start the game flow
 * @param {Object} managers - Object containing all manager instances
 */
function startGame(managers) {
  const { gameStateManager, boardManager, audioManager, movementController, eventHandler, uiManager, inventoryManager, cardDeckManager } = managers;
  
  updateLoadingProgress(97, 'Starting game...');
  
  // Render the board
  boardManager.renderBoard();
  console.log('Board rendered successfully');
  
  // Get players from game state
  const players = gameStateManager.getAllPlayers();
  
  // Render player pieces on start tile
  boardManager.renderPlayerPieces(players);
  console.log('Player pieces rendered');
  
  // Highlight first player as active
  boardManager.highlightActivePlayer(gameStateManager.getCurrentTurn());
  
  // Set up dice roll callback
  uiManager.setDiceRollCallback(async (diceValue) => {
    const currentPlayerId = gameStateManager.getCurrentTurn();
    console.log(`Dice rolled: ${diceValue} for Player ${currentPlayerId}`);
    
    // Check if player should skip this turn
    if (gameStateManager.shouldSkipTurn(currentPlayerId)) {
      console.log(`⏭️ Player ${currentPlayerId} is skipping this turn (penalty)`);
      
      // Clear the skip flag
      gameStateManager.clearSkipTurn(currentPlayerId);
      
      // Get player name
      const player = gameStateManager.getPlayer(currentPlayerId);
      const playerName = player?.name || `Player ${currentPlayerId}`;
      
      // Show notification in admin panel
      uiManager.addAdminNotification(`${playerName}의 턴이 건너뛰어졌습니다`, 'info');
      
      // Switch to next player
      gameStateManager.switchTurn();
      uiManager.updateTurnIndicator();
      boardManager.highlightActivePlayer(gameStateManager.getCurrentTurn());
      
      return; // Don't process the dice roll
    }
    
    // Save state before move (for undo)
    gameStateManager.saveStateToHistory();
    
    // Disable input during movement
    uiManager.disableDiceInput();
    
    try {
      // Check if player has reverse movement (confusion penalty)
      let actualDiceValue = diceValue;
      if (gameStateManager.hasReverseMovement(currentPlayerId)) {
        console.log(`🌀 CONFUSION: Player ${currentPlayerId} will move backward!`);
        actualDiceValue = -diceValue;
        gameStateManager.clearReverseMovement(currentPlayerId);
        
        // Show confusion message
        uiManager.showError(`Player ${currentPlayerId}는 혼란 상태! ${diceValue}칸 뒤로 이동합니다!`);
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
      
      // Move the player
      await movementController.movePlayer(currentPlayerId, actualDiceValue);
      
      // Auto-save after movement
      gameStateManager.saveCompleteGameState();
      
      // Update UI after movement
      uiManager.updatePlayerInfo(currentPlayerId);
      uiManager.updateLapControlDisplay(currentPlayerId);
      
      // Trigger tile event
      const player = gameStateManager.getPlayer(currentPlayerId);
      const tile = boardManager.getTile(player.position);
      console.log(`Player ${currentPlayerId} landed on ${tile.type} tile at position ${player.position}`);
      
      // Trigger event for the tile
      await eventHandler.triggerEvent(currentPlayerId, tile);
      
      // Auto-save after event (inventory may have changed)
      gameStateManager.saveCompleteGameState();
      inventoryManager.saveInventory();
      cardDeckManager.saveDeckStates();
      
      // Check if game is over
      if (gameStateManager.isGameOver()) {
        const winnerId = gameStateManager.getWinner();
        console.log(`Game Over! Player ${winnerId} wins!`);
        
        // Show win screen
        uiManager.showWinScreen(winnerId);
        
        // Play fireworks animation
        uiManager.playFireworks();
        
        // Play victory music
        if (audioManager) {
          audioManager.playVictoryMusic();
        }
        
        return;
      }
      
      // Check if player has bonus dice roll
      if (gameStateManager.hasBonusDiceRoll(currentPlayerId)) {
        gameStateManager.useBonusDiceRoll(currentPlayerId);
        console.log(`✨ BONUS DICE: Player ${currentPlayerId} has bonus dice roll - keeping turn`);
        
        // Show bonus dice message
        const bonusMsg = `🎲 보너스 주사위! Player ${currentPlayerId}는 한 번 더 주사위를 굴릴 수 있습니다!`;
        uiManager.showError(bonusMsg); // Using showError for visibility
        
        // Don't switch turn - player rolls again
      } else {
        // Switch turn normally
        gameStateManager.switchTurn();
        uiManager.updateTurnIndicator();
        boardManager.highlightActivePlayer(gameStateManager.getCurrentTurn());
      }
      
    } catch (error) {
      console.error('Error during dice roll handling:', error);
      uiManager.showError('An error occurred during gameplay. Please try again.');
    } finally {
      // Re-enable input if game is not over
      if (!gameStateManager.isGameOver()) {
        uiManager.enableDiceInput();
      }
      // Update undo button state
      uiManager.updateUndoButton();
    }
  });
  
  // Set up undo callback
  uiManager.setUndoCallback(() => {
    console.log('Undo button clicked');
    
    if (!gameStateManager.canUndo()) {
      uiManager.showError('No moves to undo');
      return;
    }
    
    // Undo last move
    const success = gameStateManager.undoLastMove();
    
    if (success) {
      console.log('Move undone successfully');
      
      // Re-render board with updated positions
      const players = gameStateManager.getAllPlayers();
      boardManager.renderPlayerPieces(players);
      
      // Update UI
      uiManager.updatePlayerInfo(1);
      uiManager.updatePlayerInfo(2);
      uiManager.updateTurnIndicator();
      boardManager.highlightActivePlayer(gameStateManager.getCurrentTurn());
      
      // Update undo button state
      uiManager.updateUndoButton();
      
      // Clear any error messages
      uiManager.clearErrorMessage();
    } else {
      uiManager.showError('Failed to undo move');
    }
  });
  
  // Set up reset callback
  uiManager.setResetCallback(() => {
    console.log('Reset button clicked');
    
    // Reset game state
    gameStateManager.resetGame();
    
    // Clear inventory (prize list)
    if (inventoryManager) {
      inventoryManager.clearInventory(0);
      console.log('Inventory cleared');
    }
    
    // Clear all saved states from localStorage
    gameStateManager.clearSavedGameState();
    inventoryManager.clearSavedInventory();
    cardDeckManager.clearSavedDeckStates();
    console.log('All saved states cleared');
    
    // Re-render board
    boardManager.renderBoard();
    
    // Render player pieces at start
    const players = gameStateManager.getAllPlayers();
    boardManager.renderPlayerPieces(players);
    
    // Update UI
    uiManager.updatePlayerInfo(1);
    uiManager.updatePlayerInfo(2);
    uiManager.updateTurnIndicator();
    boardManager.highlightActivePlayer(gameStateManager.getCurrentTurn());
    
    // Update lap controls
    uiManager.updateAllLapControls();
    
    // Update undo button state
    uiManager.updateUndoButton();
    
    // Clear any error messages
    uiManager.clearErrorMessage();
    
    // Enable dice input
    uiManager.enableDiceInput();
    
    console.log('Game reset successfully');
  });
  
  // Enable dice input for Player 1
  uiManager.enableDiceInput();
  
  updateLoadingProgress(100, 'Game ready!');
  
  // Hide loading screen and show game container
  setTimeout(async () => {
    const loadingScreen = document.getElementById('loading-screen');
    const gameContainer = document.getElementById('game-container');
    
    if (loadingScreen) loadingScreen.style.display = 'none';
    if (gameContainer) gameContainer.style.display = 'flex';
    
    console.log('Game started successfully!');
    
    // Check for saved game state AFTER loading screen is hidden
    const savedState = gameStateManager.loadCompleteGameState();
    
    if (savedState) {
      // Show restore dialog
      const shouldRestore = await uiManager.showRestoreDialog(savedState);
      
      if (shouldRestore) {
        // Restore game state
        if (gameStateManager.restoreGameState(savedState)) {
          inventoryManager.loadInventory();
          cardDeckManager.loadDeckStates();
          
          // Re-render board with restored state
          boardManager.renderBoard();
          const players = gameStateManager.getAllPlayers();
          boardManager.renderPlayerPieces(players);
          
          // Update UI
          uiManager.updatePlayerInfo(1);
          uiManager.updatePlayerInfo(2);
          uiManager.updateTurnIndicator();
          boardManager.highlightActivePlayer(gameStateManager.getCurrentTurn());
          uiManager.updateAllLapControls();
          
          // Update undo button state (history was cleared)
          uiManager.updateUndoButton();
          
          // Enable dice input for restored game
          uiManager.enableDiceInput();
          
          // Show notification
          uiManager.addAdminNotification('게임이 복원되었습니다', 'info');
          
          console.log('🎮 Game restored from saved state');
        } else {
          console.warn('Failed to restore game, continuing with new game');
          gameStateManager.clearSavedGameState();
        }
      } else {
        // User chose not to restore, clear saved state
        gameStateManager.clearSavedGameState();
        inventoryManager.clearSavedInventory();
        cardDeckManager.clearSavedDeckStates();
        console.log('🎮 Starting new game (saved state discarded)');
      }
    }
  }, 500);
}

/**
 * Main initialization function
 */
async function initGame() {
  console.log('Initializing Dungeon Fighter Board Game...');
  
  try {
    // Show loading screen
    updateLoadingProgress(0, 'Starting...');
    
    // Validate configuration
    updateLoadingProgress(5, 'Validating configuration...');
    if (!validateConfiguration()) {
      throw new Error('Configuration validation failed. Please check console for details.');
    }
    
    // Preload all assets
    const { audioManager } = await preloadAssets();
    
    // Initialize all managers
    const managers = initializeManagers(audioManager);
    
    // Store game instance globally
    game = managers;
    window.game = managers; // Make accessible to EventHandler
    
    // Add toggle immunity function
    window.game.toggleImmunity = function(playerId) {
      const player = managers.gameState.getPlayer(playerId);
      if (player.penaltyImmunity) {
        managers.gameState.usePenaltyImmunity(playerId);
      } else {
        managers.gameState.grantPenaltyImmunity(playerId);
      }
      managers.uiManager.updatePlayerBuffs(playerId);
      console.log(`Admin toggled immunity for Player ${playerId}: ${player.penaltyImmunity ? 'ON' : 'OFF'}`);
    };
    
    // Start the game
    startGame(managers);
    
  } catch (error) {
    console.error('Error initializing game:', error);
    showErrorScreen(
      error.message || 'Failed to initialize game. Please check your internet connection and try again.',
      () => {
        location.reload();
      }
    );
  }
}

// Start the game when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGame);
} else {
  initGame();
}

console.log('Dungeon Fighter Board Game - Main.js loaded');

/**
 * Speech Bubble Toggle Functions
 * Toggle notification indicators on/off
 * Only shows on Mission (?) and Penalty (!) tiles
 */

// Add speech bubble toggle handler after game loads
document.addEventListener('DOMContentLoaded', () => {
  // Wait a bit for the game to fully load
  setTimeout(() => {
    const toggleButton = document.getElementById('toggle-notifications');
    
    if (toggleButton) {
      toggleButton.addEventListener('click', () => {
        const currentState = toggleButton.getAttribute('data-state');
        
        if (currentState === 'off') {
          // Turn ON - Show notifications
          console.log('Turning speech bubbles ON...');
          
          // Add notifications ONLY to mission and penalty TILES (special cards row removed)
          // NotificationManager.addSpecialCardNotification('mission', 'question');
          // NotificationManager.addSpecialCardNotification('penalty', 'exclamation');
          
          // Add notifications to mission tiles (green ?)
          // Mission tiles: [1, 2, 5, 8, 11, 14, 17, 20]
          NotificationManager.addTileNotification(1, 'question');
          NotificationManager.addTileNotification(2, 'question');
          NotificationManager.addTileNotification(5, 'question');
          NotificationManager.addTileNotification(8, 'question');
          NotificationManager.addTileNotification(11, 'question');
          NotificationManager.addTileNotification(14, 'question');
          NotificationManager.addTileNotification(17, 'question');
          NotificationManager.addTileNotification(20, 'question');
          
          // Add notifications to penalty tiles (red !)
          // Penalty tiles: [4, 10, 16, 22]
          NotificationManager.addTileNotification(4, 'exclamation');
          NotificationManager.addTileNotification(10, 'exclamation');
          NotificationManager.addTileNotification(16, 'exclamation');
          NotificationManager.addTileNotification(22, 'exclamation');
          
          // Update button state
          toggleButton.setAttribute('data-state', 'on');
          toggleButton.innerHTML = '💬 끄기';
          toggleButton.style.backgroundColor = '#2ecc71'; // Green when on
          
          console.log('✅ Speech bubbles ON - Mission (green ?) and Penalty (red !) on board tiles only');
        } else {
          // Turn OFF - Clear notifications
          console.log('Turning speech bubbles OFF...');
          NotificationManager.clearAllNotifications();
          
          // Update button state
          toggleButton.setAttribute('data-state', 'off');
          toggleButton.innerHTML = '💬 켜기';
          toggleButton.style.backgroundColor = ''; // Reset to default
          
          console.log('✅ Speech bubbles OFF');
        }
      });
    }
  }, 1000);
});
