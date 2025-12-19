/**
 * TestManager - Testing utilities for tile events and game features
 * Allows developers to test all tile types and events without playing
 */

class TestManager {
  constructor(gameStateManager, boardManager, eventHandler) {
    this.gameState = gameStateManager;
    this.boardManager = boardManager;
    this.eventHandler = eventHandler;
    this.testPanelVisible = false;
  }

  /**
   * Initialize test panel in the UI
   */
  initialize() {
    this.createTestPanel();
    this.attachEventListeners();
  }

  /**
   * Create test panel UI
   */
  createTestPanel() {
    const adminPanel = document.querySelector('.admin-panel');
    if (!adminPanel) return;

    const testSection = document.createElement('div');
    testSection.className = 'admin-section test-section';
    testSection.innerHTML = `
      <h4>🧪 Test Mode</h4>
      <button id="toggle-test-panel" class="btn-secondary">Show Test Panel</button>
      <div id="test-panel" class="test-panel" style="display: none;">
        <div class="test-category">
          <h5>Regular Tiles</h5>
          <button class="test-btn" data-test="mission">❓ Mission</button>
          <button class="test-btn" data-test="golden">✨ Golden Card</button>
          <button class="test-btn" data-test="penalty">💀 Penalty</button>
          <button class="test-btn" data-test="move-forward">➡️ Move Forward</button>
          <button class="test-btn" data-test="move-backward">⬅️ Move Backward</button>
        </div>
        
        <div class="test-category">
          <h5>Special Corner Tiles</h5>
          <button class="test-btn" data-test="danjin">🏺 Danjin Pot</button>
          <button class="test-btn" data-test="abyss">🌀 Abyss</button>
          <button class="test-btn" data-test="reset">⏪ Reset</button>
          <button class="test-btn" data-test="luck">🍀 Luck</button>
        </div>
        
        <div class="test-category">
          <h5>Golden Card Rewards</h5>
          <button class="test-btn" data-test="golden-move">🎯 Move to Tile</button>
          <button class="test-btn" data-test="golden-bonus">🎲 Bonus Dice</button>
          <button class="test-btn" data-test="golden-immunity">🛡️ Penalty Immunity</button>
          <button class="test-btn" data-test="golden-opponent">⬅️ Opponent Back</button>
        </div>
        
        <div class="test-category">
          <h5>Penalties</h5>
          <button class="test-btn" data-test="penalty-skip">⏭️ Skip Turn</button>
          <button class="test-btn" data-test="penalty-random">🎲 Random Penalty</button>
        </div>
        
        <div class="test-category">
          <h5>Player Controls</h5>
          <button class="test-btn" data-test="teleport">📍 Teleport to Position</button>
          <button class="test-btn" data-test="switch-player">🔄 Switch Player</button>
          <button class="test-btn" data-test="add-lap">➕ Add Lap</button>
        </div>
        
        <div class="test-category">
          <h5>✨ Golden Cards (1-14)</h5>
          <button class="test-btn" data-test="card-golden-1">G1</button>
          <button class="test-btn" data-test="card-golden-2">G2</button>
          <button class="test-btn" data-test="card-golden-3">G3</button>
          <button class="test-btn" data-test="card-golden-4">G4</button>
          <button class="test-btn" data-test="card-golden-5">G5</button>
          <button class="test-btn" data-test="card-golden-6">G6</button>
          <button class="test-btn" data-test="card-golden-7">G7</button>
          <button class="test-btn" data-test="card-golden-8">G8</button>
          <button class="test-btn" data-test="card-golden-9">G9</button>
          <button class="test-btn" data-test="card-golden-10">G10</button>
          <button class="test-btn" data-test="card-golden-11">G11</button>
          <button class="test-btn" data-test="card-golden-12">G12</button>
          <button class="test-btn" data-test="card-golden-13">G13</button>
          <button class="test-btn" data-test="card-golden-14">G14</button>
        </div>
        
        <div class="test-category">
          <h5>❓ Mission Cards (1-13)</h5>
          <button class="test-btn" data-test="card-mission-1">M1</button>
          <button class="test-btn" data-test="card-mission-2">M2</button>
          <button class="test-btn" data-test="card-mission-3">M3</button>
          <button class="test-btn" data-test="card-mission-4">M4</button>
          <button class="test-btn" data-test="card-mission-5">M5</button>
          <button class="test-btn" data-test="card-mission-6">M6</button>
          <button class="test-btn" data-test="card-mission-7">M7</button>
          <button class="test-btn" data-test="card-mission-8">M8</button>
          <button class="test-btn" data-test="card-mission-9">M9</button>
          <button class="test-btn" data-test="card-mission-10">M10</button>
          <button class="test-btn" data-test="card-mission-11">M11</button>
          <button class="test-btn" data-test="card-mission-12">M12</button>
          <button class="test-btn" data-test="card-mission-13">M13</button>
        </div>
        
        <div class="test-category">
          <h5>💀 Penalty Cards (1-13)</h5>
          <button class="test-btn" data-test="card-penalty-1">P1</button>
          <button class="test-btn" data-test="card-penalty-2">P2</button>
          <button class="test-btn" data-test="card-penalty-3">P3</button>
          <button class="test-btn" data-test="card-penalty-4">P4</button>
          <button class="test-btn" data-test="card-penalty-5">P5</button>
          <button class="test-btn" data-test="card-penalty-6">P6</button>
          <button class="test-btn" data-test="card-penalty-7">P7</button>
          <button class="test-btn" data-test="card-penalty-8">P8</button>
          <button class="test-btn" data-test="card-penalty-9">P9</button>
          <button class="test-btn" data-test="card-penalty-10">P10</button>
          <button class="test-btn" data-test="card-penalty-11">P11</button>
          <button class="test-btn" data-test="card-penalty-12">P12</button>
          <button class="test-btn" data-test="card-penalty-13">P13</button>
        </div>
        
        <div class="test-category">
          <h5>🌟 Special Cards (1-4)</h5>
          <button class="test-btn" data-test="card-special-1">S1 (심연)</button>
          <button class="test-btn" data-test="card-special-2">S2 (운명)</button>
          <button class="test-btn" data-test="card-special-3">S3 (행운)</button>
          <button class="test-btn" data-test="card-special-4">S4 (단진)</button>
        </div>
        
        <div class="test-category">
          <h5>Visual Effects</h5>
          <button class="test-btn" data-test="vortex-abyss">🌀 Abyss Vortex</button>
          <button class="test-btn" data-test="vortex-reset">🔵 Reset Vortex</button>
          <button class="test-btn" data-test="flash-red">🔴 Red Flash</button>
          <button class="test-btn" data-test="flash-gold">🟡 Gold Flash</button>
          <button class="test-btn" data-test="win-screen">🎉 Win Screen</button>
        </div>
      </div>
    `;

    adminPanel.appendChild(testSection);
  }

  /**
   * Attach event listeners to test buttons
   */
  attachEventListeners() {
    const toggleBtn = document.getElementById('toggle-test-panel');
    const testPanel = document.getElementById('test-panel');

    if (toggleBtn && testPanel) {
      toggleBtn.addEventListener('click', () => {
        this.testPanelVisible = !this.testPanelVisible;
        testPanel.style.display = this.testPanelVisible ? 'block' : 'none';
        toggleBtn.textContent = this.testPanelVisible ? 'Hide Test Panel' : 'Show Test Panel';
      });
    }

    // Attach listeners to all test buttons
    document.querySelectorAll('.test-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const testType = btn.getAttribute('data-test');
        this.runTest(testType);
      });
    });
  }

  /**
   * Run a specific test
   * @param {string} testType - Type of test to run
   */
  async runTest(testType) {
    try {
      const currentPlayer = this.gameState.getCurrentTurn();
      console.log(`🧪 Running test: ${testType} for Player ${currentPlayer}`);
      console.log(`🧪 Event handler isEventActive: ${this.eventHandler.isEventActive}`);
      
      // Ensure game is in playing state before test
      this.gameState.setGamePhase('playing');

      switch (testType) {
        // Regular tiles
        case 'mission':
          await this.testMission(currentPlayer);
          break;
        case 'golden':
          await this.testGoldenCard(currentPlayer);
          break;
        case 'penalty':
          await this.testPenalty(currentPlayer);
          break;
        case 'move-forward':
          await this.testMoveForward(currentPlayer);
          break;
        case 'move-backward':
          await this.testMoveBackward(currentPlayer);
          break;

        // Special tiles
        case 'danjin':
          await this.testDanjin(currentPlayer);
          break;
        case 'abyss':
          await this.testAbyss(currentPlayer);
          break;
        case 'reset':
          await this.testReset(currentPlayer);
          break;
        case 'luck':
          await this.testLuck(currentPlayer);
          break;

        // Golden card rewards
        case 'golden-move':
          await this.testGoldenMove(currentPlayer);
          break;
        case 'golden-bonus':
          await this.testGoldenBonus(currentPlayer);
          break;
        case 'golden-immunity':
          await this.testGoldenImmunity(currentPlayer);
          break;
        case 'golden-opponent':
          await this.testGoldenOpponent(currentPlayer);
          break;

        // Penalties
        case 'penalty-skip':
          await this.testPenaltySkip(currentPlayer);
          break;
        case 'penalty-random':
          await this.testPenaltyRandom(currentPlayer);
          break;

        // Player controls
        case 'teleport':
          await this.testTeleport(currentPlayer);
          break;
        case 'switch-player':
          this.testSwitchPlayer();
          break;
        case 'add-lap':
          this.testAddLap(currentPlayer);
          break;

        // Golden cards 1-14
        case 'card-golden-1': await this.testSpecificCard('golden', 'golden_1'); break;
        case 'card-golden-2': await this.testSpecificCard('golden', 'golden_2'); break;
        case 'card-golden-3': await this.testSpecificCard('golden', 'golden_3'); break;
        case 'card-golden-4': await this.testSpecificCard('golden', 'golden_4'); break;
        case 'card-golden-5': await this.testSpecificCard('golden', 'golden_5'); break;
        case 'card-golden-6': await this.testSpecificCard('golden', 'golden_6'); break;
        case 'card-golden-7': await this.testSpecificCard('golden', 'golden_7'); break;
        case 'card-golden-8': await this.testSpecificCard('golden', 'golden_8'); break;
        case 'card-golden-9': await this.testSpecificCard('golden', 'golden_9'); break;
        case 'card-golden-10': await this.testSpecificCard('golden', 'golden_10'); break;
        case 'card-golden-11': await this.testSpecificCard('golden', 'golden_11'); break;
        case 'card-golden-12': await this.testSpecificCard('golden', 'golden_12'); break;
        case 'card-golden-13': await this.testSpecificCard('golden', 'golden_13'); break;
        case 'card-golden-14': await this.testSpecificCard('golden', 'golden_14'); break;
        
        // Mission cards 1-13
        case 'card-mission-1': await this.testSpecificCard('mission', 'mission_1'); break;
        case 'card-mission-2': await this.testSpecificCard('mission', 'mission_2'); break;
        case 'card-mission-3': await this.testSpecificCard('mission', 'mission_3'); break;
        case 'card-mission-4': await this.testSpecificCard('mission', 'mission_4'); break;
        case 'card-mission-5': await this.testSpecificCard('mission', 'mission_5'); break;
        case 'card-mission-6': await this.testSpecificCard('mission', 'mission_6'); break;
        case 'card-mission-7': await this.testSpecificCard('mission', 'mission_7'); break;
        case 'card-mission-8': await this.testSpecificCard('mission', 'mission_8'); break;
        case 'card-mission-9': await this.testSpecificCard('mission', 'mission_9'); break;
        case 'card-mission-10': await this.testSpecificCard('mission', 'mission_10'); break;
        case 'card-mission-11': await this.testSpecificCard('mission', 'mission_11'); break;
        case 'card-mission-12': await this.testSpecificCard('mission', 'mission_12'); break;
        case 'card-mission-13': await this.testSpecificCard('mission', 'mission_13'); break;
        
        // Penalty cards 1-13
        case 'card-penalty-1': await this.testSpecificCard('penalty', 'penalty_1'); break;
        case 'card-penalty-2': await this.testSpecificCard('penalty', 'penalty_2'); break;
        case 'card-penalty-3': await this.testSpecificCard('penalty', 'penalty_3'); break;
        case 'card-penalty-4': await this.testSpecificCard('penalty', 'penalty_4'); break;
        case 'card-penalty-5': await this.testSpecificCard('penalty', 'penalty_5'); break;
        case 'card-penalty-6': await this.testSpecificCard('penalty', 'penalty_6'); break;
        case 'card-penalty-7': await this.testSpecificCard('penalty', 'penalty_7'); break;
        case 'card-penalty-8': await this.testSpecificCard('penalty', 'penalty_8'); break;
        case 'card-penalty-9': await this.testSpecificCard('penalty', 'penalty_9'); break;
        case 'card-penalty-10': await this.testSpecificCard('penalty', 'penalty_10'); break;
        case 'card-penalty-11': await this.testSpecificCard('penalty', 'penalty_11'); break;
        case 'card-penalty-12': await this.testSpecificCard('penalty', 'penalty_12'); break;
        case 'card-penalty-13': await this.testSpecificCard('penalty', 'penalty_13'); break;
        
        // Special cards 1-4
        case 'card-special-1': await this.testSpecificCard('special', 'special_1'); break;
        case 'card-special-2': await this.testSpecificCard('special', 'special_2'); break;
        case 'card-special-3': await this.testSpecificCard('special', 'special_3'); break;
        case 'card-special-4': await this.testSpecificCard('special', 'special_4'); break;

        // Visual effects
        case 'vortex-abyss':
          await this.testVortexAbyss();
          break;
        case 'vortex-reset':
          await this.testVortexReset();
          break;
        case 'flash-red':
          await this.testFlashRed();
          break;
        case 'flash-gold':
          await this.testFlashGold();
          break;
        case 'win-screen':
          await this.testWinScreen(currentPlayer);
          break;

        default:
          console.warn(`Unknown test type: ${testType}`);
      }
    } catch (error) {
      console.error(`Test failed: ${testType}`, error);
    } finally {
      // Safety: Always reset game phase and enable dice after test
      setTimeout(() => {
        this.gameState.setGamePhase('playing');
        const uiManager = window.game?.uiManager;
        if (uiManager) {
          uiManager.enableDiceInput(true); // Force enable
        }
        console.log('🔧 Safety reset: Game phase set to playing, dice input enabled');
      }, 500); // Small delay to ensure event completes
    }
  }

  /**
   * Test a specific card by ID
   */
  async testSpecificCard(deckType, cardId) {
    const currentPlayer = this.gameState.getCurrentTurn();
    const cardDeckManager = window.game?.cardDeckManager;
    
    if (!cardDeckManager) {
      console.error('CardDeckManager not found');
      return;
    }
    
    // Find the card definition
    const cardDef = cardDeckManager.cardDefinitions[deckType].find(c => c.id === cardId);
    
    if (!cardDef) {
      console.error(`Card ${cardId} not found in ${deckType} deck`);
      return;
    }
    
    console.log(`🧪 Testing specific card: ${cardDef.name}`, cardDef);
    
    // Create a test card with draw number
    const testCard = {
      ...cardDef,
      drawNumber: 'TEST',
      uniqueId: `${cardDef.id}_test`
    };
    
    // For special cards, call the handler directly
    if (deckType === 'special') {
      await this.eventHandler.handleSpecialCard(currentPlayer, testCard);
      return;
    }
    
    // For other cards, temporarily inject into deck and trigger tile event
    const originalDeck = [...cardDeckManager.decks[deckType]];
    cardDeckManager.decks[deckType].push(testCard);
    
    // Trigger the appropriate tile event which will draw and display the card
    const tile = { type: deckType, eventData: { type: deckType } };
    await this.eventHandler.triggerEvent(currentPlayer, tile);
    
    // Restore original deck (remove test card if it wasn't drawn)
    cardDeckManager.decks[deckType] = originalDeck;
  }

  // Test implementations
  async testMission(playerId) {
    const tile = { type: 'mission', eventData: { type: 'mission' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testGoldenCard(playerId) {
    const tile = { type: 'golden', eventData: { type: 'golden' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testPenalty(playerId) {
    const tile = { type: 'penalty', eventData: { type: 'penalty' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testMoveForward(playerId) {
    const tile = { 
      type: 'move', 
      eventData: { type: 'move', steps: 3, direction: 'forward' } 
    };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testMoveBackward(playerId) {
    const tile = { 
      type: 'move', 
      eventData: { type: 'move', steps: 2, direction: 'backward' } 
    };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testDanjin(playerId) {
    const tile = { type: 'danjin', eventData: { type: 'danjin' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testAbyss(playerId) {
    const tile = { type: 'abyss', eventData: { type: 'abyss' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testReset(playerId) {
    const tile = { type: 'reset', eventData: { type: 'reset' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testLuck(playerId) {
    const tile = { type: 'luck', eventData: { type: 'luck' } };
    await this.eventHandler.triggerEvent(playerId, tile);
  }

  async testGoldenMove(playerId) {
    await this.eventHandler.applyGoldenCardReward(playerId, '황금 카드! - 원하는 칸으로 이동!');
  }

  async testGoldenBonus(playerId) {
    await this.eventHandler.applyGoldenCardReward(playerId, '황금 카드! - 보너스 주사위 한 번 더!');
    console.log(`Player ${playerId} has bonus dice:`, this.gameState.hasBonusDiceRoll(playerId));
  }

  async testGoldenImmunity(playerId) {
    await this.eventHandler.applyGoldenCardReward(playerId, '황금 카드! - 다음 벌칙 면제권!');
    console.log(`Player ${playerId} has immunity:`, this.gameState.hasPenaltyImmunity(playerId));
  }

  async testGoldenOpponent(playerId) {
    await this.eventHandler.applyGoldenCardReward(playerId, '황금 카드! - 상대방 한 칸 뒤로!');
  }

  async testPenaltySkip(playerId) {
    this.gameState.setSkipNextTurn(playerId);
    console.log(`Player ${playerId} will skip next turn:`, this.gameState.shouldSkipTurn(playerId));
    await this.eventHandler.showAlert(`Player ${playerId} will skip their next turn! Try rolling the dice.`);
  }

  async testPenaltyRandom(playerId) {
    await this.testPenalty(playerId);
  }

  async testTeleport(playerId) {
    const position = window.prompt('Enter position (0-23):', '0');
    if (position !== null) {
      const pos = parseInt(position);
      if (pos >= 0 && pos < 24) {
        const currentPos = this.gameState.getPlayer(playerId).position;
        this.gameState.setPlayerPosition(playerId, pos);
        const player = this.gameState.getPlayer(playerId);
        this.boardManager.updatePlayerPosition(player, currentPos);
        console.log(`Player ${playerId} teleported to position ${pos}`);
      }
    }
  }

  testSwitchPlayer() {
    this.gameState.switchTurn();
    const uiManager = window.game?.uiManager;
    if (uiManager) {
      uiManager.updateTurnIndicator();
    }
    this.boardManager.highlightActivePlayer(this.gameState.getCurrentTurn());
    console.log(`Switched to Player ${this.gameState.getCurrentTurn()}`);
  }

  testAddLap(playerId) {
    const player = this.gameState.getPlayer(playerId);
    const newLap = player.lap + 1;
    this.gameState.setPlayerLap(playerId, newLap);
    const uiManager = window.game?.uiManager;
    if (uiManager) {
      uiManager.updatePlayerInfo(playerId);
    }
    console.log(`Player ${playerId} lap increased to ${newLap}`);
  }

  async testVortexAbyss() {
    await this.eventHandler.playVortexAnimation('abyss');
  }

  async testVortexReset() {
    await this.eventHandler.playVortexAnimation('reset');
  }

  async testFlashRed() {
    await this.eventHandler.createScreenFlash('red');
  }

  async testFlashGold() {
    await this.eventHandler.createScreenFlash('gold');
  }

  async testWinScreen(playerId) {
    const uiManager = window.game?.uiManager;
    if (uiManager) {
      uiManager.showWinScreen(playerId);
      uiManager.playFireworks();
      console.log(`Win screen displayed for Player ${playerId}`);
    }
  }
}

// Make TestManager available globally
window.TestManager = TestManager;
