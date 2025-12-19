/**
 * GameStateManager
 * Manages the current state of the game including player positions, lap counts, turn order, and game phase
 */

class GameStateManager {
  constructor(config) {
    this.config = config;
    this.state = this.initializeState();
    this.gameStartTime = new Date().toISOString();
    this.autoSaveEnabled = true;
    this.lastSaveTime = 0;
    this.saveThrottleMs = 1000; // Save at most once per second
  }

  /**
   * Initialize the game state with default values
   * @returns {Object} Initial game state
   */
  initializeState() {
    return {
      players: this.config.players.map(p => ({
        id: p.id,
        name: p.name,
        position: p.startPosition,
        previousPosition: p.startPosition, // Track previous position for mission failure
        lap: p.startLap,
        previousLap: p.startLap, // Track previous lap for mission failure
        color: p.color,
        photo: p.photo, // Player photo path (optional)
        penaltyImmunity: false, // Golden card: penalty immunity
        missionAutoSuccess: false, // Golden card: auto-succeed next mission
        bonusDiceRoll: false, // Golden card: bonus dice roll
        skipNextTurn: false, // Penalty: skip next turn
        reverseMovement: false // Penalty: move backward on next roll
      })),
      currentTurn: 1, // Player 1 starts
      gamePhase: 'playing', // 'playing', 'animating', 'event', 'ended'
      winner: null,
      history: [] // Track game history for undo functionality
    };
  }
  
  /**
   * Save current state to history (for undo)
   */
  saveStateToHistory() {
    const snapshot = {
      players: this.state.players.map(p => ({...p})),
      currentTurn: this.state.currentTurn,
      gamePhase: this.state.gamePhase,
      winner: this.state.winner
    };
    this.state.history.push(snapshot);
    
    // Keep only last 10 states to prevent memory issues
    if (this.state.history.length > 10) {
      this.state.history.shift();
    }
  }
  
  /**
   * Undo last move (restore previous state)
   * @returns {boolean} True if undo was successful
   */
  undoLastMove() {
    if (this.state.history.length === 0) {
      return false;
    }
    
    // Get last saved state
    const previousState = this.state.history.pop();
    
    // Restore state
    this.state.players = previousState.players.map(p => ({...p}));
    this.state.currentTurn = previousState.currentTurn;
    this.state.gamePhase = previousState.gamePhase;
    this.state.winner = previousState.winner;
    
    return true;
  }
  
  /**
   * Check if undo is available
   * @returns {boolean} True if there is history to undo
   */
  canUndo() {
    return this.state.history.length > 0;
  }
  
  /**
   * Reset game to initial state
   */
  resetGame() {
    this.state = this.initializeState();
  }

  /**
   * Get the current active player
   * @returns {Object} Current player object
   */
  getCurrentPlayer() {
    return this.state.players.find(p => p.id === this.state.currentTurn);
  }

  /**
   * Get a player by ID
   * @param {number} playerId - Player ID
   * @returns {Object} Player object
   */
  getPlayer(playerId) {
    return this.state.players.find(p => p.id === playerId);
  }

  /**
   * Get player's current position
   * @param {number} playerId - Player ID
   * @returns {number} Current position (0-48)
   */
  getPlayerPosition(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.position : 0;
  }

  /**
   * Get player's current lap
   * @param {number} playerId - Player ID
   * @returns {number} Current lap (1-3)
   */
  getPlayerLap(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.lap : 1;
  }

  /**
   * Set player's position
   * @param {number} playerId - Player ID
   * @param {number} position - New position (0-23)
   * @returns {boolean} True if position was set successfully
   */
  setPlayerPosition(playerId, position) {
    const player = this.getPlayer(playerId);
    if (!player) {
      console.error(`Invalid player ID: ${playerId}`);
      return false;
    }
    
    // Validate position bounds
    if (!this.isValidPosition(position)) {
      console.error(`Invalid position: ${position}. Must be -1 (outside board) or 0-${this.config.totalTiles - 1}`);
      return false;
    }
    
    player.previousPosition = player.position; // Save previous position
    player.position = position;
    return true;
  }
  
  /**
   * Get player's previous position
   * @param {number} playerId - Player ID
   * @returns {number} Previous position
   */
  getPlayerPreviousPosition(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.previousPosition : 0;
  }
  
  /**
   * Restore player to their previous position (for mission failure)
   * @param {number} playerId - Player ID
   */
  restorePreviousPosition(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      const temp = player.position;
      player.position = player.previousPosition;
      player.previousPosition = temp;
      
      // Also restore lap if it changed
      if (player.previousLap !== player.lap) {
        player.lap = player.previousLap;
      }
    }
  }

  /**
   * Set player's lap counter
   * @param {number} playerId - Player ID
   * @param {number} lap - New lap value
   */
  setPlayerLap(playerId, lap) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.previousLap = player.lap; // Save previous lap
      player.lap = Math.max(1, Math.min(lap, this.config.lapsToWin + 1));
    }
  }

  /**
   * Increment player's lap counter
   * @param {number} playerId - Player ID
   */
  incrementLap(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.previousLap = player.lap; // Save previous lap
      // Allow lap to go beyond lapsToWin to trigger win condition
      // Win condition checks if lap > lapsToWin
      player.lap++;
      console.log(`Player ${playerId} lap incremented to ${player.lap}`);
    }
  }

  /**
   * Decrement player's lap counter
   * @param {number} playerId - Player ID
   */
  decrementLap(playerId) {
    const player = this.getPlayer(playerId);
    if (player && player.lap > 1) {
      player.previousLap = player.lap; // Save previous lap
      player.lap--;
    }
  }

  /**
   * Switch to the next player's turn
   */
  switchTurn() {
    if (this.state.gamePhase === 'ended') {
      return;
    }

    // Toggle between player 1 and player 2
    this.state.currentTurn = this.state.currentTurn === 1 ? 2 : 1;
  }

  /**
   * Get current game phase
   * @returns {string} Current phase
   */
  getGamePhase() {
    return this.state.gamePhase;
  }

  /**
   * Set game phase
   * @param {string} phase - New phase ('playing', 'animating', 'event', 'ended')
   */
  setGamePhase(phase) {
    this.state.gamePhase = phase;
  }

  /**
   * Check if the game is over
   * @returns {boolean} True if game has ended
   */
  isGameOver() {
    return this.state.gamePhase === 'ended' || this.state.winner !== null;
  }

  /**
   * Get the winner
   * @returns {number|null} Winner's player ID or null
   */
  getWinner() {
    return this.state.winner;
  }

  /**
   * End the game with a winner
   * @param {number} winnerId - Winning player's ID
   */
  endGame(winnerId) {
    this.state.winner = winnerId;
    this.state.gamePhase = 'ended';
  }

  /**
   * Get all players
   * @returns {Array} Array of player objects
   */
  getAllPlayers() {
    return this.state.players;
  }

  /**
   * Get current turn player ID
   * @returns {number} Current player's ID
   */
  getCurrentTurn() {
    return this.state.currentTurn;
  }

  /**
   * Validate if a dice roll is valid
   * @param {number} diceValue - Dice roll value
   * @returns {boolean} True if valid (1-6)
   */
  isValidMove(diceValue) {
    // Check if dice value is a number
    if (typeof diceValue !== 'number' || isNaN(diceValue)) {
      return false;
    }

    // Check if dice value is within valid range (1-6)
    if (diceValue < 1 || diceValue > 6) {
      return false;
    }

    // Check if game is not over
    if (this.isGameOver()) {
      return false;
    }

    // Check if game is in playing phase (not animating or in event)
    if (this.state.gamePhase !== 'playing') {
      return false;
    }

    return true;
  }

  /**
   * Check if a position is valid on the board
   * @param {number} position - Position to check
   * @returns {boolean} True if position is valid (-1 for outside board, 0-23 for tiles)
   */
  isValidPosition(position) {
    return position >= -1 && position < this.config.totalTiles;
  }

  /**
   * Calculate new position with boundary checking
   * @param {number} currentPosition - Current position
   * @param {number} steps - Number of steps to move (positive for forward, negative for backward)
   * @returns {Object} Object with newPosition and lapChange
   */
  calculateNewPosition(currentPosition, steps) {
    const totalTiles = this.config.totalTiles;
    let newPosition = currentPosition + steps;
    let lapChange = 0;

    // Handle forward movement crossing the finish line
    if (newPosition >= totalTiles) {
      newPosition = newPosition % totalTiles;
      lapChange = 1;
    }
    // Handle backward movement crossing the start line
    else if (newPosition < 0) {
      newPosition = totalTiles + newPosition;
      lapChange = -1;
    }

    return {
      newPosition,
      lapChange
    };
  }

  /**
   * Check if a player has won the game
   * @param {number} playerId - Player ID to check
   * @returns {boolean} True if player has completed 3 laps
   */
  hasPlayerWon(playerId) {
    const player = this.getPlayer(playerId);
    if (!player) {
      return false;
    }

    // Player wins when they complete lap 3 and cross the finish line
    return player.lap > this.config.lapsToWin;
  }

  /**
   * Save game state to localStorage for synchronization
   */
  saveGameState() {
    try {
      const storageKey = 'dungeon-fighter-game-state';
      const stateToSave = {
        players: this.state.players.map(p => ({
          id: p.id,
          name: p.name,
          position: p.position,
          lap: p.lap,
          color: p.color,
          penaltyImmunity: p.penaltyImmunity,
          missionAutoSuccess: p.missionAutoSuccess,
          bonusDiceRoll: p.bonusDiceRoll
        })),
        currentTurn: this.state.currentTurn,
        gamePhase: this.state.gamePhase,
        winner: this.state.winner,
        timestamp: Date.now()
      };
      
      localStorage.setItem(storageKey, JSON.stringify(stateToSave));
      console.log('Game state saved to localStorage');
    } catch (error) {
      console.warn('Failed to save game state to localStorage:', error);
    }
  }

  /**
   * Save popup state to localStorage for synchronization
   * @param {string} popupContent - HTML content of popup
   * @param {boolean} isVisible - Whether popup is visible
   */
  savePopupState(popupContent, isVisible) {
    try {
      const storageKey = 'dungeon-fighter-popup-state';
      const popupState = {
        content: popupContent,
        isVisible: isVisible,
        timestamp: Date.now()
      };
      
      localStorage.setItem(storageKey, JSON.stringify(popupState));
      console.log('Popup state saved to localStorage');
    } catch (error) {
      console.warn('Failed to save popup state to localStorage:', error);
    }
  }

  /**
   * Load popup state from localStorage
   * @returns {Object|null} Loaded popup state or null if not available
   */
  loadPopupState() {
    try {
      const storageKey = 'dungeon-fighter-popup-state';
      const savedState = localStorage.getItem(storageKey);
      
      if (!savedState) {
        return null;
      }
      
      const parsedState = JSON.parse(savedState);
      return parsedState;
    } catch (error) {
      console.warn('Failed to load popup state from localStorage:', error);
      return null;
    }
  }

  /**
   * Load game state from localStorage
   * @returns {Object|null} Loaded state or null if not available
   */
  loadGameState() {
    try {
      const storageKey = 'dungeon-fighter-game-state';
      const savedState = localStorage.getItem(storageKey);
      
      if (!savedState) {
        return null;
      }
      
      const parsedState = JSON.parse(savedState);
      console.log('Game state loaded from localStorage');
      return parsedState;
    } catch (error) {
      console.warn('Failed to load game state from localStorage:', error);
      return null;
    }
  }

  /**
   * Apply loaded state to current game
   * @param {Object} loadedState - State loaded from localStorage
   */
  applyLoadedState(loadedState) {
    if (!loadedState) {
      return;
    }
    
    try {
      // Update players
      loadedState.players.forEach(loadedPlayer => {
        const player = this.state.players.find(p => p.id === loadedPlayer.id);
        if (player) {
          player.position = loadedPlayer.position;
          player.lap = loadedPlayer.lap;
          player.penaltyImmunity = loadedPlayer.penaltyImmunity || false;
          player.missionAutoSuccess = loadedPlayer.missionAutoSuccess || false;
          player.bonusDiceRoll = loadedPlayer.bonusDiceRoll || false;
        }
      });
      
      // Update game state
      this.state.currentTurn = loadedState.currentTurn;
      this.state.gamePhase = loadedState.gamePhase;
      this.state.winner = loadedState.winner;
      
      console.log('Loaded state applied to game');
    } catch (error) {
      console.warn('Failed to apply loaded state:', error);
    }
  }

  /**
   * Golden Card Effects Management
   */
  
  /**
   * Grant penalty immunity to a player
   * @param {number} playerId - Player ID
   */
  grantPenaltyImmunity(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.penaltyImmunity = true;
      console.log(`Player ${playerId} granted penalty immunity`);
    }
  }
  
  /**
   * Check if player has penalty immunity
   * @param {number} playerId - Player ID
   * @returns {boolean} True if player has immunity
   */
  hasPenaltyImmunity(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.penaltyImmunity : false;
  }
  
  /**
   * Use penalty immunity (removes it after use)
   * @param {number} playerId - Player ID
   */
  usePenaltyImmunity(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.penaltyImmunity = false;
      console.log(`Player ${playerId} used penalty immunity`);
    }
  }
  
  /**
   * Grant mission auto-success to a player
   * @param {number} playerId - Player ID
   */
  grantMissionAutoSuccess(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.missionAutoSuccess = true;
      console.log(`Player ${playerId} granted mission auto-success`);
    }
  }
  
  /**
   * Check if player has mission auto-success
   * @param {number} playerId - Player ID
   * @returns {boolean} True if player has auto-success
   */
  hasMissionAutoSuccess(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.missionAutoSuccess : false;
  }
  
  /**
   * Use mission auto-success (removes it after use)
   * @param {number} playerId - Player ID
   */
  useMissionAutoSuccess(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.missionAutoSuccess = false;
      console.log(`Player ${playerId} used mission auto-success`);
    }
  }
  
  /**
   * Grant bonus dice roll to a player
   * @param {number} playerId - Player ID
   */
  grantBonusDiceRoll(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.bonusDiceRoll = true;
      console.log(`Player ${playerId} granted bonus dice roll`);
    }
  }
  
  /**
   * Check if player has bonus dice roll
   * @param {number} playerId - Player ID
   * @returns {boolean} True if player has bonus roll
   */
  hasBonusDiceRoll(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.bonusDiceRoll : false;
  }
  
  /**
   * Use bonus dice roll (removes it after use)
   * @param {number} playerId - Player ID
   */
  useBonusDiceRoll(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.bonusDiceRoll = false;
      console.log(`Player ${playerId} used bonus dice roll`);
    }
  }
  
  /**
   * Set player to skip their next turn
   * @param {number} playerId - Player ID
   */
  setSkipNextTurn(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.skipNextTurn = true;
      console.log(`Player ${playerId} will skip next turn`);
    }
  }
  
  /**
   * Check if player should skip their turn
   * @param {number} playerId - Player ID
   * @returns {boolean} True if player should skip turn
   */
  shouldSkipTurn(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.skipNextTurn : false;
  }
  
  /**
   * Clear skip turn flag (after turn is skipped)
   * @param {number} playerId - Player ID
   */
  clearSkipTurn(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.skipNextTurn = false;
      console.log(`Player ${playerId} skip turn cleared`);
    }
  }
  
  /**
   * Set player to move backward on next roll (confusion penalty)
   * @param {number} playerId - Player ID
   */
  setReverseMovement(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.reverseMovement = true;
      console.log(`Player ${playerId} will move backward on next roll`);
    }
  }
  
  /**
   * Check if player should move backward
   * @param {number} playerId - Player ID
   * @returns {boolean} True if player should move backward
   */
  hasReverseMovement(playerId) {
    const player = this.getPlayer(playerId);
    return player ? player.reverseMovement : false;
  }
  
  /**
   * Clear reverse movement flag (after movement)
   * @param {number} playerId - Player ID
   */
  clearReverseMovement(playerId) {
    const player = this.getPlayer(playerId);
    if (player) {
      player.reverseMovement = false;
      console.log(`Player ${playerId} reverse movement cleared`);
    }
  }

  // ============================================================================
  // STATE PERSISTENCE METHODS
  // ============================================================================

  /**
   * Save complete game state to localStorage (throttled)
   */
  saveCompleteGameState() {
    if (!this.autoSaveEnabled) return;
    
    // Throttle saves to once per second
    const now = Date.now();
    if (now - this.lastSaveTime < this.saveThrottleMs) {
      return;
    }
    this.lastSaveTime = now;
    
    try {
      const gameState = {
        // Player data
        players: this.state.players.map(p => ({
          id: p.id,
          name: p.name,
          position: p.position,
          previousPosition: p.previousPosition,
          lap: p.lap,
          previousLap: p.previousLap,
          color: p.color,
          penaltyImmunity: p.penaltyImmunity,
          missionAutoSuccess: p.missionAutoSuccess,
          bonusDiceRoll: p.bonusDiceRoll,
          skipNextTurn: p.skipNextTurn,
          reverseMovement: p.reverseMovement
        })),
        
        // Game state
        currentTurn: this.state.currentTurn,
        gamePhase: this.state.gamePhase,
        winner: this.state.winner,
        lapsToWin: this.config.lapsToWin,
        
        // Metadata
        lastSaved: new Date().toISOString(),
        gameStarted: this.gameStartTime,
        version: '1.0'
      };
      
      localStorage.setItem('dnf-game-state', JSON.stringify(gameState));
      console.log('💾 Game state auto-saved');
    } catch (error) {
      console.warn('Failed to save game state:', error);
      // Disable auto-save if quota exceeded
      if (error.name === 'QuotaExceededError') {
        this.autoSaveEnabled = false;
        console.warn('⚠️ Auto-save disabled due to storage quota');
      }
    }
  }

  /**
   * Load game state from localStorage
   * @returns {Object|null} Saved game state or null
   */
  loadCompleteGameState() {
    try {
      const saved = localStorage.getItem('dnf-game-state');
      if (!saved) return null;
      
      const gameState = JSON.parse(saved);
      
      // Validate saved state
      if (!gameState.players || gameState.players.length !== 2) {
        console.warn('Invalid saved game state - wrong player count');
        return null;
      }
      
      if (!gameState.version) {
        console.warn('Invalid saved game state - missing version');
        return null;
      }
      
      console.log('📂 Saved game state found:', {
        lastSaved: gameState.lastSaved,
        gameStarted: gameState.gameStarted,
        currentTurn: gameState.currentTurn,
        player1: { lap: gameState.players[0].lap, position: gameState.players[0].position },
        player2: { lap: gameState.players[1].lap, position: gameState.players[1].position }
      });
      
      return gameState;
    } catch (error) {
      console.warn('Failed to load game state:', error);
      return null;
    }
  }

  /**
   * Restore game from saved state
   * @param {Object} savedState - Saved game state
   */
  restoreGameState(savedState) {
    try {
      // Restore players
      this.state.players = savedState.players.map(p => ({
        ...p,
        // Ensure all properties exist
        previousPosition: p.previousPosition ?? p.position,
        previousLap: p.previousLap ?? p.lap,
        penaltyImmunity: p.penaltyImmunity ?? false,
        missionAutoSuccess: p.missionAutoSuccess ?? false,
        bonusDiceRoll: p.bonusDiceRoll ?? false,
        skipNextTurn: p.skipNextTurn ?? false,
        reverseMovement: p.reverseMovement ?? false
      }));
      
      // Restore game state
      this.state.currentTurn = savedState.currentTurn;
      this.state.gamePhase = savedState.gamePhase === 'ended' ? 'ended' : 'playing';
      this.state.winner = savedState.winner;
      this.config.lapsToWin = savedState.lapsToWin;
      this.gameStartTime = savedState.gameStarted;
      
      // Clear history (can't restore undo history reliably)
      this.state.history = [];
      
      console.log('✅ Game state restored successfully');
      return true;
    } catch (error) {
      console.error('Failed to restore game state:', error);
      return false;
    }
  }

  /**
   * Clear saved game state from localStorage
   */
  clearSavedGameState() {
    try {
      localStorage.removeItem('dnf-game-state');
      console.log('🗑️ Saved game state cleared');
    } catch (error) {
      console.warn('Failed to clear saved game state:', error);
    }
  }

  /**
   * Check if saved game exists
   * @returns {boolean} True if saved game exists
   */
  hasSavedGame() {
    return localStorage.getItem('dnf-game-state') !== null;
  }
}

// Make GameStateManager available globally for browser use
window.GameStateManager = GameStateManager;

// Export for use in other modules (Node.js compatibility)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GameStateManager;
}
