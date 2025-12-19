/**
 * MovementController
 * Handles player piece movement animations and position updates
 */

class MovementController {
  constructor(gameStateManager, boardManager, audioManager = null) {
    this.gameState = gameStateManager;
    this.boardManager = boardManager;
    this.audioManager = audioManager;
    this.config = gameStateManager.config;
    this.isMoving = false;
  }

  /**
   * Calculate new position after moving a certain number of steps
   * Handles lap boundary detection and crossing
   * @param {number} currentPosition - Current position (-1 to 23)
   * @param {number} steps - Number of steps to move (positive for forward, negative for backward)
   * @returns {Object} Object with newPosition and lapChange
   */
  calculateNewPosition(currentPosition, steps) {
    const totalTiles = this.config.totalTiles;
    let newPosition = currentPosition + steps;
    let lapChange = 0;

    // Handle starting from position -1 (outside board)
    if (currentPosition === -1) {
      // First move from start area
      newPosition = steps - 1; // Roll 1 lands on tile 0
      lapChange = 0;
    }
    // Handle forward movement crossing the finish line (position 0)
    else if (newPosition >= totalTiles) {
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
   * Check if movement should increment lap
   * @param {number} oldPosition - Previous position
   * @param {number} newPosition - New position
   * @returns {boolean} True if lap should be incremented
   */
  shouldIncrementLap(oldPosition, newPosition) {
    // Lap increments when crossing from position 48 to position 0 or beyond
    return oldPosition > newPosition && oldPosition >= this.config.totalTiles - 1;
  }

  /**
   * Check if movement should decrement lap
   * @param {number} oldPosition - Previous position
   * @param {number} newPosition - New position
   * @returns {boolean} True if lap should be decremented
   */
  shouldDecrementLap(oldPosition, newPosition) {
    // Lap decrements when crossing backward from position 0
    return newPosition > oldPosition && oldPosition === 0;
  }

  /**
   * Move player by a certain number of steps with animation
   * @param {number} playerId - Player ID
   * @param {number} steps - Number of steps to move
   * @returns {Promise<void>} Resolves when movement is complete
   */
  async movePlayer(playerId, steps) {
    if (this.isMoving) {
      console.warn('Movement already in progress');
      return;
    }

    this.isMoving = true;
    this.gameState.setGamePhase('animating');

    try {
      const player = this.gameState.getPlayer(playerId);
      if (!player) {
        throw new Error(`Player ${playerId} not found`);
      }

      const currentPosition = player.position;
      const currentLap = player.lap;
      
      // Save previous position and lap before moving
      player.previousPosition = currentPosition;
      player.previousLap = currentLap;
      
      // Calculate final position and lap change
      const { newPosition, lapChange } = this.calculateNewPosition(currentPosition, steps);

      // Animate movement tile by tile
      await this.animateMovement(playerId, currentPosition, steps);

      // Update player position in game state (this will also update previousPosition)
      player.position = newPosition;
      
      console.log(`Movement: Player ${playerId} moved from position ${currentPosition} to ${newPosition} (Display: ${currentPosition + 1} → ${newPosition + 1})`);

      // Handle lap changes
      if (lapChange > 0) {
        this.gameState.incrementLap(playerId);
      } else if (lapChange < 0) {
        this.gameState.decrementLap(playerId);
      }

      // Check for win condition
      if (this.gameState.hasPlayerWon(playerId)) {
        this.gameState.endGame(playerId);
      }

    } catch (error) {
      console.error('Error during player movement:', error);
    } finally {
      this.isMoving = false;
      this.gameState.setGamePhase('playing');
    }
  }

  /**
   * Move player to a specific position (for special tiles like Abyss)
   * @param {number} playerId - Player ID
   * @param {number} targetPosition - Target position (0-48)
   * @returns {Promise<void>} Resolves when movement is complete
   */
  async moveToPosition(playerId, targetPosition) {
    if (this.isMoving) {
      console.warn('Movement already in progress');
      return;
    }

    this.isMoving = true;
    this.gameState.setGamePhase('animating');

    try {
      const player = this.gameState.getPlayer(playerId);
      if (!player) {
        throw new Error(`Player ${playerId} not found`);
      }

      // Validate target position
      if (!this.gameState.isValidPosition(targetPosition)) {
        throw new Error(`Invalid target position: ${targetPosition}`);
      }

      const currentPosition = player.position;

      // Update position immediately (no tile-by-tile animation for teleportation)
      this.gameState.setPlayerPosition(playerId, targetPosition);
      
      // Update visual position
      this.boardManager.updatePlayerPosition(player, currentPosition);

    } catch (error) {
      console.error('Error during player teleportation:', error);
    } finally {
      this.isMoving = false;
      this.gameState.setGamePhase('playing');
    }
  }

  /**
   * Animate movement tile by tile
   * @param {number} playerId - Player ID
   * @param {number} startPosition - Starting position
   * @param {number} steps - Number of steps to move
   * @returns {Promise<void>} Resolves when animation is complete
   */
  async animateMovement(playerId, startPosition, steps) {
    const player = this.gameState.getPlayer(playerId);
    const totalTiles = this.config.totalTiles;
    const direction = steps > 0 ? 1 : -1;
    const totalSteps = Math.abs(steps);

    let currentPosition = startPosition;

    // Move one tile at a time
    for (let i = 0; i < totalSteps; i++) {
      const nextPosition = (currentPosition + direction + totalTiles) % totalTiles;
      
      // Animate single step
      await this.animateSingleStep(playerId, currentPosition, nextPosition);
      
      currentPosition = nextPosition;
    }
  }

  /**
   * Animate a single step from one tile to another
   * @param {number} playerId - Player ID
   * @param {number} fromPosition - Starting position
   * @param {number} toPosition - Ending position
   * @returns {Promise<void>} Resolves when animation is complete
   */
  async animateSingleStep(playerId, fromPosition, toPosition) {
    const player = this.gameState.getPlayer(playerId);
    
    // Play movement sound
    this.playMovementSound();

    // Update player position in the player object FIRST
    player.position = toPosition;

    // Then update visual position (this reads player.position)
    this.boardManager.updatePlayerPosition(player, fromPosition);

    // Wait for animation duration
    await this.delay(this.config.animations.movementDelay);
  }

  /**
   * Play movement sound effect
   */
  playMovementSound() {
    if (this.audioManager && typeof this.audioManager.playMovementSound === 'function') {
      this.audioManager.playMovementSound();
    }
  }

  /**
   * Utility function to create a delay
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise<void>} Resolves after delay
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Check if movement is currently in progress
   * @returns {boolean} True if moving
   */
  isMovementInProgress() {
    return this.isMoving;
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MovementController;
}

console.log('MovementController.js loaded');
