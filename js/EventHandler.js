/**
 * EventHandler - Manages tile events and their associated animations/pop-ups
 * Handles all event types: Golden Card, Mission, Penalty, Move, and special tiles
 */

class EventHandler {
  constructor(gameStateManager, boardManager, audioManager, movementController) {
    this.gameState = gameStateManager;
    this.boardManager = boardManager;
    this.audioManager = audioManager;
    this.movementController = movementController;
    this.uiManager = null;
    this.config = gameStateManager.config;
    this.popupOverlay = null;
    this.popupContent = null;
    this.isEventActive = false;
    this.isClosing = false;
    this.popupCloseResolver = null;
    this.specialCardCounter = 0; // Counter for special cards drawn
    
    // Tarot card backgrounds for random selection with names
    // Images optimized: 82-102MB → 350-465KB (99.5% reduction!)
    this.tarotCards = [
      { path: 'assets/images/tarot/던전앤파이터_타로카드_디레지에.jpg', name: '디레지에' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_로터스.jpg', name: '로터스' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_루크.jpg', name: '루크' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_미카엘라.jpg', name: '미카엘라' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_바칼.jpg', name: '바칼' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_시로코.jpg', name: '시로코' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_안톤.jpg', name: '안톤' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_오즈마.jpg', name: '오즈마' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_카시야스.jpg', name: '카시야스' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_카인.jpg', name: '카인' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_프레이.jpg', name: '프레이' },
      { path: 'assets/images/tarot/던전앤파이터_타로카드_힐더.jpg', name: '힐더' }
    ];
    
    // Feature flag to enable/disable tarot backgrounds
    this.useTarotBackgrounds = true; // ✅ ENABLED - Images are now optimized!
  }

  /**
   * Initialize event handler (get DOM references)
   */
  initialize() {
    this.popupOverlay = document.getElementById('popup-overlay');
    this.popupContent = document.getElementById('popup-content');
    
    // IMPORTANT: Prevent overlay clicks from closing popups
    // Users must click action buttons (확인, 예/아니오, etc.) to close
    if (this.popupOverlay) {
      this.popupOverlay.addEventListener('click', (e) => {
        // Only close if clicking directly on overlay (not on content)
        // But we disable this entirely to prevent accidental closures
        e.stopPropagation();
        e.preventDefault();
        console.log('⚠️ Overlay click blocked - use action buttons to close');
      });
    }
  }
  

  
  /**
   * Set UI manager instance
   * @param {UIManager} uiManager - UIManager instance
   */
  setUIManager(uiManager) {
    this.uiManager = uiManager;
  }

  /**
   * Trigger event based on tile type
   * @param {number} playerId - Player ID
   * @param {Object} tile - Tile object with event data
   * @returns {Promise<void>} Resolves when event is complete
   */
  async triggerEvent(playerId, tile) {
    console.log(`🎯 TRIGGER EVENT: Player ${playerId}, Tile Type: ${tile.eventData.type}, Position: ${tile.position}`);
    
    // Allow nested events (e.g., Abyss -> destination tile event)
    // Only block if the exact same event type is already running
    const wasEventActive = this.isEventActive;
    
    this.isEventActive = true;
    this.gameState.setGamePhase('event');

    try {
      const eventType = tile.eventData.type;

      // Route to appropriate event handler
      switch (eventType) {
        case 'golden':
          await this.handleGoldenCard(playerId);
          break;

        case 'mission':
          await this.handleMission(playerId, tile.eventData);
          break;

        case 'penalty':
          await this.handlePenalty(playerId, tile.eventData);
          break;

        case 'move':
          await this.handleMove(playerId, tile.eventData);
          break;

        case 'abyss':
          await this.handleAbyss(playerId);
          break;

        case 'diceFate':
          // Always trigger special_2 (Dice Fate) - no deck draw
          this.specialCardCounter++;
          const diceFateCard = {
            id: 'special_2',
            name: '운명의 주사위',
            description: '주사위를 던집니다 1~2 벌칙카드 3~4 미션카드 5 황금카드 6 황금카드 2개 발동',
            action: 'dice_fate',
            drawNumber: this.specialCardCounter
          };
          await this.handleDiceFate(playerId, diceFateCard);
          break;

        case 'luck':
          await this.handleLuck(playerId);
          break;

        case 'danjin':
          await this.handleDanjin(playerId);
          break;

        case 'standard':
        default:
          // No event for standard tiles
          break;
      }
    } catch (error) {
      console.error('Error triggering event:', error);
    } finally {
      // Only reset if this was the top-level event
      if (!wasEventActive) {
        this.isEventActive = false;
        this.gameState.setGamePhase('playing');
      }
    }
  }

  /**
   * Handle Golden Card event
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async handleGoldenCard(playerId) {
    console.log(`🎴 GOLDEN CARD START: Player ${playerId}`);
    console.log('window.game:', window.game);
    
    // Draw a card from the golden deck first
    const cardDeckManager = window.game?.cardDeckManager;
    if (!cardDeckManager) {
      console.error('❌ CardDeckManager not found! window.game:', window.game);
      await this.showAlert('Error: Card system not initialized. Please refresh the page.');
      return;
    }

    console.log('✅ CardDeckManager found, drawing card...');
    const card = cardDeckManager.drawCard('golden');
    if (!card) {
      console.error('❌ No golden cards available!');
      await this.showAlert('Error: No golden cards available. Deck may need reshuffling.');
      return;
    }
    
    console.log(`🎴 GOLDEN CARD DRAWN: ${card.name}`, card);

    // Play card-specific sound based on card name
    if (this.audioManager) {
      this.audioManager.playCardSound(card.name);
    }

    // UI texts
    const title = '✨ 황금 카드! ✨';
    const confirmText = '확인';

    // Get card image - use specific image for certain cards, otherwise random tarot
    let cardImage = '';
    let cardImageName = '';
    let needsRotation = false; // Flag for G12, G13, G14
    
    // Map specific cards to their images
    if (card.name.includes('[위상변화')) {
      cardImage = 'assets/images/01_위상변화.png';
      cardImageName = '';
      needsRotation = true; // G12
    } else if (card.name.includes('[살의의 파동')) {
      cardImage = 'assets/images/02_살의의 파동.png';
      cardImageName = '';
      needsRotation = true; // G13
    } else if (card.name.includes('[매스텔레포트')) {
      cardImage = 'assets/images/03_매스 텔레포트.png';
      cardImageName = '';
      needsRotation = true; // G14
    } else {
      const tarotCard = this.getRandomTarotCard();
      cardImage = tarotCard ? tarotCard.path : '';
      cardImageName = tarotCard ? tarotCard.name : '';
    }

    // For "경품 누적" cards, extract prize info
    let cardInfo = '';
    if (card.name.includes('[경품 누적!]') && card.actionData && card.actionData.item) {
      cardInfo = `
        <span class="card-info-label">레전더리</span>
        <span class="card-info-detail">${card.actionData.item}</span>
        <span class="card-info-detail">x${card.actionData.quantity}</span>
      `;
    } else {
      cardInfo = `
        <span class="card-info-label">레전더리</span>
        <span class="card-info-detail">황금 카드 효과</span>
      `;
    }

    // Determine final card image (string or object)
    let finalCardImage = cardImage;
    if (cardImageName) {
      finalCardImage = { path: cardImage, name: cardImageName };
    }

    // Get draw number (e.g., "1/7", "2/7")
    const cardNumber = card.drawNumber || 'No.?';
    
    // Create DNF-style card pop-up with full card display
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(finalCardImage, card.description, card.name, cardNumber, 'golden', needsRotation)}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">${confirmText}</button>
        </div>
      </div>
    `;

    // Show pop-up
    console.log('📋 Showing golden card popup...');
    console.log('Popup content length:', content.length);
    console.log('Popup elements:', { overlay: !!this.popupOverlay, content: !!this.popupContent });
    this.showPopup(content);

    // Wait for user to close
    console.log('⏳ Waiting for popup close...');
    await this.waitForPopupClose();
    console.log('✅ Popup closed');
    
    console.log(`🎴 GOLDEN CARD: Applying reward for Player ${playerId}`);
    
    // Apply card action
    await this.executeCardAction(playerId, card);
    
    console.log(`🎴 GOLDEN CARD END: Player ${playerId}`);
  }

  /**
   * Execute card action based on card type
   * @param {number} playerId - Player ID
   * @param {Object} card - Card object with action and actionData
   * @returns {Promise<void>}
   */
  async executeCardAction(playerId, card) {
    const { action, actionData } = card;
    const inventoryManager = window.game?.inventoryManager;
    
    console.log(`Executing card action: ${action}`, actionData);
    
    switch (action) {
      case 'add_item':
        // Add item to player inventory
        if (inventoryManager) {
          inventoryManager.addItem(playerId, actionData.item, actionData.quantity);
          
          // Show notification
          const notificationManager = window.game?.notificationManager;
          if (notificationManager) {
            notificationManager.showNotification(
              `🎁 ${actionData.item} x${actionData.quantity} 획득!`,
              'success'
            );
          }
        }
        break;
        
      case 'instant_prize':
        // Instant prize given to viewer (not added to inventory)
        console.log(`💰 INSTANT PRIZE: ${actionData.prize} given to ${actionData.recipient}`);
        // Show notification to streamer
        const notificationMgr = window.game?.notificationManager;
        if (notificationMgr) {
          notificationMgr.showNotification(
            `💰 ${actionData.prize}를 시청자 1명에게 지급하세요!`,
            'info'
          );
        }
        break;
        
      case 'choose_item':
        // Let player choose an item
        await this.showItemChoicePopup(playerId);
        break;
        
      case 'bonus_dice':
        // Grant bonus dice roll
        this.gameState.grantBonusDiceRoll(playerId);
        console.log(`✨ BONUS DICE GRANTED: Player ${playerId} can roll dice again`);
        break;
        
      case 'teleport_start':
        // Move to outside board (position -1)
        const currentPos = this.gameState.getPlayer(playerId).position;
        this.gameState.setPlayerPosition(playerId, -1);
        const player = this.gameState.getPlayer(playerId);
        this.boardManager.updatePlayerPosition(player, currentPos);
        console.log(`Player ${playerId} teleported outside board (position -1)`);
        break;
        
      case 'cancel_penalty':
        // Grant penalty immunity (no UI update needed - automatic)
        this.gameState.grantPenaltyImmunity(playerId);
        console.log(`✅ Player ${playerId} granted penalty immunity`);
        console.log(`✅ Immunity status:`, this.gameState.hasPenaltyImmunity(playerId));
        console.log(`ℹ️ Next penalty will be automatically canceled`);
        break;
        
      case 'move_opponent_back':
        // Move opponent backward
        const opponentId = playerId === 1 ? 2 : 1;
        await this.movementController.movePlayer(opponentId, -actionData.steps);
        console.log(`Opponent ${opponentId} moved back ${actionData.steps} steps`);
        break;
        
      case 'swap_position':
        // Swap positions with opponent
        await this.swapPlayerPositions(playerId);
        break;
        
      case 'close_eyes_roll':
        // Set flag for next dice roll to have visual effect
        this.gameState.setCloseEyesRoll(playerId);
        console.log(`Player ${playerId} will roll with eyes closed effect`);
        break;
        
      case 'force_teleport':
      case 'force_teleport_opponent':
        // Teleport opponent to player's position
        await this.teleportOpponentToPlayer(playerId);
        break;
        
      case 'move_back':
        // Move player backward (penalty)
        await this.movementController.movePlayer(playerId, -actionData.steps);
        console.log(`Player ${playerId} moved back ${actionData.steps} steps`);
        break;
        
      case 'skip_turn':
        // Skip next turn
        this.gameState.setSkipNextTurn(playerId);
        console.log(`Player ${playerId} will skip next turn`);
        
        // Show notification in admin panel
        const uiManager = window.game?.uiManager;
        if (uiManager) {
          const player = this.gameState.getPlayer(playerId);
          const playerName = player?.name || `Player ${playerId}`;
          uiManager.addAdminNotification(`${playerName}의 다음 턴이 건너뛰어집니다 (상태이상 효과)`, 'skip-turn');
        }
        break;
        
      case 'move_back_dice':
        // Move backward on next dice roll
        this.gameState.setReverseMovement(playerId);
        console.log(`Player ${playerId} will move backward on next roll`);
        break;
        
      // Manual/streamer-driven actions (no automation needed)
      case 'quiz':
      case 'challenge':
      case 'dice_match':
      case 'number_match':
      case 'rps':
      case 'number_guess':
      case 'shout_together':
      case 'mute':
      case 'skill_seal':
      case 'speech_limit':
      case 'forbidden_word':
      case 'pose_penalty':
      case 'reverse_speech':
      case 'quiz_penalty':
      case 'dice_guess':
      case 'gift_viewer':
      case 'acrostic_poem':
      case 'tmi_speech':
        // These are manual actions performed by streamer
        console.log(`Manual action: ${action} - Streamer will perform this`);
        break;
        
      default:
        console.warn(`Unknown card action: ${action}`);
    }
  }

  /**
   * Show item choice popup for "choose any item" golden card
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async showItemChoicePopup(playerId) {
    const cardDeckManager = window.game?.cardDeckManager;
    const inventoryManager = window.game?.inventoryManager;
    const currentInventory = inventoryManager ? inventoryManager.getInventory(0) : {};
    const availableItems = cardDeckManager ? cardDeckManager.getAvailableItems(currentInventory) : [];
    
    // If no items available, show message
    if (availableItems.length === 0) {
      const content = `
        <div class="popup-item-choice">
          <div class="popup-header">
            <h2 class="popup-title">🎁 아이템 선택</h2>
          </div>
          <div class="popup-body">
            <p>모든 아이템이 최대 수량에 도달했습니다!</p>
            <button class="btn-primary" onclick="eventHandler.closePopup()">확인</button>
          </div>
        </div>
      `;
      this.showPopup(content);
      await this.waitForPopupClose();
      return;
    }
    
    const content = `
      <div class="popup-item-choice">
        <div class="popup-header">
          <h2 class="popup-title">🎁 아이템 선택</h2>
        </div>
        <div class="popup-body">
          <p>원하는 아이템을 선택하세요 (각 아이템은 1번만 선택 가능):</p>
          <div class="item-choice-grid">
            ${availableItems.map((item) => `
              <button class="item-choice-btn" onclick="eventHandler.selectItem(${playerId}, '${item.name}')">
                ${item.name}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    
    this.showPopup(content);
    await this.waitForPopupClose();
  }

  /**
   * Select item from choice popup
   * @param {number} playerId - Player ID
   * @param {string} itemName - Selected item name
   */
  selectItem(playerId, itemName) {
    const cardDeckManager = window.game?.cardDeckManager;
    const inventoryManager = window.game?.inventoryManager;
    
    // No quantity limit check - always allow adding
    
    // Add to inventory
    if (inventoryManager) {
      inventoryManager.addItem(playerId, itemName, 1);
      
      const notificationManager = window.game?.notificationManager;
      if (notificationManager) {
        notificationManager.showNotification(
          `🎁 ${itemName} 획득!`,
          'success'
        );
      }
    }
    
    this.closePopup();
  }

  /**
   * Swap positions between player and opponent
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async swapPlayerPositions(playerId) {
    const opponentId = playerId === 1 ? 2 : 1;
    const player = this.gameState.getPlayer(playerId);
    const opponent = this.gameState.getPlayer(opponentId);
    
    const playerPos = player.position;
    const opponentPos = opponent.position;
    
    // Swap positions
    this.gameState.setPlayerPosition(playerId, opponentPos);
    this.gameState.setPlayerPosition(opponentId, playerPos);
    
    // Update UI
    this.boardManager.updatePlayerPosition(this.gameState.getPlayer(playerId), playerPos);
    this.boardManager.updatePlayerPosition(this.gameState.getPlayer(opponentId), opponentPos);
    
    console.log(`Swapped positions: Player ${playerId} (${playerPos} -> ${opponentPos}), Player ${opponentId} (${opponentPos} -> ${playerPos})`);
  }

  /**
   * Teleport opponent to player's position
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async teleportOpponentToPlayer(playerId) {
    const opponentId = playerId === 1 ? 2 : 1;
    const player = this.gameState.getPlayer(playerId);
    const opponent = this.gameState.getPlayer(opponentId);
    
    const playerPos = player.position;
    const opponentOldPos = opponent.position;
    
    // Teleport opponent
    this.gameState.setPlayerPosition(opponentId, playerPos);
    this.boardManager.updatePlayerPosition(this.gameState.getPlayer(opponentId), opponentOldPos);
    
    console.log(`Teleported Player ${opponentId} from ${opponentOldPos} to ${playerPos}`);
  }
  
  /**
   * Apply golden card reward effects (LEGACY - kept for compatibility)
   * @param {number} playerId - Player ID
   * @param {string} reward - Reward text
   * @returns {Promise<void>}
   */
  async applyGoldenCardReward(playerId, reward) {
    // 1. Move to desired tile
    if (reward.includes('원하는 칸으로 이동')) {
      const selectedPosition = await this.showTileSelector(playerId, 'golden');
      
      if (selectedPosition !== null && selectedPosition !== undefined) {
        const currentPosition = this.gameState.getPlayer(playerId).position;
        this.gameState.setPlayerPosition(playerId, selectedPosition);
        
        const player = this.gameState.getPlayer(playerId);
        this.boardManager.updatePlayerPosition(player, currentPosition);
        
        console.log(`Golden Card: Player ${playerId} moved from position ${currentPosition} to ${selectedPosition}`);
        
        const destinationTile = this.boardManager.getTile(selectedPosition);
        if (destinationTile) {
          await this.triggerEvent(playerId, destinationTile);
        }
      }
    }
    
    // 2. Bonus dice roll
    else if (reward.includes('보너스 주사위')) {
      this.gameState.grantBonusDiceRoll(playerId);
      console.log(`✨ BONUS DICE GRANTED: Player ${playerId} can roll dice again`);
      console.log(`Player ${playerId} bonusDiceRoll flag:`, this.gameState.getPlayer(playerId).bonusDiceRoll);
    }
    
    // 3. Penalty immunity
    else if (reward.includes('벌칙 면제')) {
      this.gameState.grantPenaltyImmunity(playerId);
      console.log(`Golden Card: Player ${playerId} has penalty immunity`);
    }
    
    // 4. Opponent moves back 1
    else if (reward.includes('상대방 한 칸 뒤로')) {
      const opponentId = playerId === 1 ? 2 : 1;
      const opponent = this.gameState.getPlayer(opponentId);
      const currentPosition = opponent.position;
      
      // Move opponent back 1 tile
      await this.movementController.movePlayer(opponentId, -1);
      
      console.log(`Golden Card: Player ${opponentId} moved back from position ${currentPosition}`);
    }
    
    // 5. Auto-succeed next mission
    else if (reward.includes('미션 성공 자동')) {
      this.gameState.grantMissionAutoSuccess(playerId);
      console.log(`Golden Card: Player ${playerId} will auto-succeed next mission`);
    }
    
    // 6. Move forward 2 tiles
    else if (reward.includes('2칸 앞으로')) {
      await this.movementController.movePlayer(playerId, 2);
      
      const player = this.gameState.getPlayer(playerId);
      const destinationTile = this.boardManager.getTile(player.position);
      
      console.log(`Golden Card: Player ${playerId} moved forward 2 tiles to position ${player.position}`);
      
      if (destinationTile) {
        await this.triggerEvent(playerId, destinationTile);
      }
    }
  }

  /**
   * Handle Mission event
   * @param {number} playerId - Player ID
   * @param {Object} missionData - Mission event data
   * @returns {Promise<void>}
   */
  async handleMission(playerId, missionData) {
    // Check for mission auto-success
    if (this.gameState.hasMissionAutoSuccess(playerId)) {
      this.gameState.useMissionAutoSuccess(playerId);
      
      // Show auto-success message
      const tarotBg = this.getRandomTarotCard();
      const content = `
        <div class="card-container-new">
          ${this.generateCardImageHTML(tarotBg, '황금 카드 효과로 미션을 자동으로 성공합니다!', '✨ 자동 성공', 'No.?', 'golden')}
          <div class="card-buttons-bottom">
            <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">확인</button>
          </div>
        </div>
      `;
      
      this.showPopup(content);
      await this.waitForPopupClose();
      return; // Skip mission
    }
    
    // Draw a mission card from the deck
    const cardDeckManager = window.game?.cardDeckManager;
    let missionCard = null;
    let missionText = '';
    
    if (cardDeckManager) {
      missionCard = cardDeckManager.drawCard('mission');
      if (missionCard) {
        // Only show card name, not description
        missionText = `${missionCard.name}`;
        console.log(`🎯 MISSION CARD DRAWN: ${missionCard.name}`, missionCard);
      }
    }
    
    // Fallback to TextManager if no card deck
    if (!missionText) {
      const missionType = Math.random() < 0.5 ? 'audience' : 'solo';
      const missions = missionType === 'audience' ? MISSION_TEXTS.audience : MISSION_TEXTS.solo;
      missionText = missions[Math.floor(Math.random() * missions.length)];
    }

    // UI texts
    const title = '🎯 미션 발동! 🎯';
    const successText = '성공 ✓';
    const failureText = '실패 ✗';

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Get card info for display
    const cardDescription = missionCard ? missionCard.description : missionText;
    const cardName = missionCard ? missionCard.name : '미션';
    const cardNumber = missionCard && missionCard.drawNumber ? missionCard.drawNumber : 'No.?';

    // Create DNF-style mission card with new structure
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, cardDescription, cardName, cardNumber, 'mission')}
        <div class="card-buttons-bottom">
          <button class="btn-success" onclick="eventHandler.handleMissionSuccess(${playerId})">${successText}</button>
          <button class="btn-failure" onclick="eventHandler.handleMissionFailure(${playerId})">${failureText}</button>
        </div>
      </div>
    `;

    // Show pop-up
    this.showPopup(content);

    // Wait for user to close
    await this.waitForPopupClose();
  }
  
  /**
   * Handle mission success
   * @param {number} playerId - Player ID
   */
  handleMissionSuccess(playerId) {
    // Player stays at current position
    this.closePopup();
  }
  
  /**
   * Handle mission failure
   * @param {number} playerId - Player ID
   */
  async handleMissionFailure(playerId) {
    // Close the mission popup first
    this.closePopup();
    
    // Wait a moment for popup to close
    await this.delay(300);
    
    // UI texts
    const failureMessage = '이전 위치로 돌아갑니다!';
    const confirmText = '확인';
    
    // Show failure message FIRST (before moving piece)
    const tarotBg = this.getRandomTarotCard();
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, failureMessage, '❌ 실패', 'No.?', 'mission')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">${confirmText}</button>
        </div>
      </div>
    `;
    
    this.showPopup(content);
    await this.waitForPopupClose();
    
    // NOW move the player back (after user acknowledges failure)
    // Get current position before restoring
    const currentPosition = this.gameState.getPlayer(playerId).position;
    
    // Restore player to previous position and lap
    this.gameState.restorePreviousPosition(playerId);
    
    // Get updated player data after restoration
    const player = this.gameState.getPlayer(playerId);
    
    console.log(`Mission failed: Player ${playerId} moved from position ${currentPosition} back to ${player.position}, lap ${player.lap}`);
    
    // Update board display - remove from current position and show at previous position
    this.boardManager.updatePlayerPosition(player, currentPosition);
    
    // Update UI to reflect restored position and lap
    if (this.uiManager) {
      this.uiManager.updatePlayerInfo(playerId);
    }
  }

  /**
   * Handle Penalty event
   * @param {number} playerId - Player ID
   * @param {Object} penaltyData - Penalty event data
   * @returns {Promise<void>}
   */
  async handlePenalty(playerId, penaltyData) {
    console.log(`🔍 Checking penalty immunity for Player ${playerId}:`, this.gameState.hasPenaltyImmunity(playerId));
    
    // Check for penalty immunity FIRST (before showing anything)
    if (this.gameState.hasPenaltyImmunity(playerId)) {
      console.log(`🛡️ Player ${playerId} has immunity! Blocking penalty entirely.`);
      
      // Use immunity
      this.gameState.usePenaltyImmunity(playerId);
      
      // Show cancellation message (no penalty card shown)
      const tarotBg = this.getRandomTarotCard();
      const cancelContent = `
        <div class="card-container-new">
          ${this.generateCardImageHTML(tarotBg, '황금 카드 효과로 벌칙을 면제합니다!', '🛡️ 벌칙 취소', 'No.?', 'golden')}
          <div class="card-buttons-bottom">
            <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">확인</button>
          </div>
        </div>
      `;
      
      this.showPopup(cancelContent);
      await this.waitForPopupClose();
      
      console.log(`✅ Penalty canceled for Player ${playerId}`);
      return; // Skip penalty entirely
    }
    
    console.log(`💀 No immunity - applying penalty to Player ${playerId}`);
    
    // Play penalty sound
    if (this.audioManager) {
      this.audioManager.playPenaltySound();
    }

    // Create full-screen red flash
    await this.createScreenFlash('red');

    // Draw a penalty card from the deck
    const cardDeckManager = window.game?.cardDeckManager;
    let penaltyCard = null;
    let penaltyText = '';
    
    if (cardDeckManager) {
      penaltyCard = cardDeckManager.drawCard('penalty');
      if (penaltyCard) {
        // Only show card name, not description
        penaltyText = `${penaltyCard.name}`;
        console.log(`💀 PENALTY CARD DRAWN: ${penaltyCard.name}`, penaltyCard);
      }
    }
    
    // Fallback if no card deck
    if (!penaltyText) {
      penaltyText = PENALTY_TEXTS[Math.floor(Math.random() * PENALTY_TEXTS.length)];
    }

    // UI texts
    const title = '⚠️ 벌칙 발동! ⚠️';
    const confirmText = '확인';

    // Get card image - use specific image for certain penalties, otherwise random tarot
    let cardImage = this.getRandomTarotCard();
    let isStatusEffect = false;
    let isSilenceEffect = false;
    
    // Map specific penalty cards to their images
    if (penaltyText.includes('빙결')) {
      cardImage = 'assets/images/빙결.gif';
      isStatusEffect = true;
    } else if (penaltyText.includes('침묵')) {
      cardImage = 'assets/images/침묵.gif';
      isStatusEffect = true;
      isSilenceEffect = true;  // Special flag for silence card
    } else if (penaltyText.includes('혼란')) {
      cardImage = 'assets/images/혼란.gif';
      isStatusEffect = true;
    }

    // Get card info for display
    const cardDescription = penaltyCard ? penaltyCard.description : penaltyText;
    const cardName = penaltyCard ? penaltyCard.name : '벌칙';
    const cardNumber = penaltyCard && penaltyCard.drawNumber ? penaltyCard.drawNumber : 'No.?';

    // Create DNF-style penalty card with new structure
    const content = `
      <div class="card-container-new siren-flash">
        ${isStatusEffect 
          ? `<div class="card-type-header" style="border-color: #EA3323;">⚠️ 벌칙 카드 ⚠️</div>
             <div class="card-full-display" style="border-color: #EA3323;">
               <div class="card-image-container status-effect-container">
                 <img src="${cardImage}" alt="Status Effect" class="status-effect-image ${isSilenceEffect ? 'silence-effect' : ''}">
               </div>
               <div class="card-center-overlay">
                 <div class="card-description-text">${cardDescription}</div>
               </div>
               <div class="card-bottom-overlay">
                 <div class="card-number-label">${cardNumber}</div>
                 <div class="card-name-label">${cardName}</div>
               </div>
             </div>`
          : this.generateCardImageHTML(cardImage, cardDescription, cardName, cardNumber, 'penalty')
        }
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">${confirmText}</button>
        </div>
      </div>
    `;

    // Show pop-up
    this.showPopup(content);

    // Wait for user to close
    await this.waitForPopupClose();
    
    // Execute penalty card action if available
    if (penaltyCard && penaltyCard.action) {
      await this.executeCardAction(playerId, penaltyCard);
    }
    // Legacy check for old penalty texts
    else if (penaltyText.includes('한 번 쉬기') || penaltyText.includes('한 턴 쉬기')) {
      this.gameState.setSkipNextTurn(playerId);
      console.log(`💀 PENALTY: Player ${playerId} will skip next turn`);
      
      // Show notification in admin panel
      const uiManager = window.game?.uiManager;
      if (uiManager) {
        const player = this.gameState.getPlayer(playerId);
        const playerName = player?.name || `Player ${playerId}`;
        uiManager.addAdminNotification(`${playerName}의 다음 턴이 건너뛰어집니다 (벌칙 효과)`, 'skip-turn');
      }
    }
  }

  /**
   * Handle Move Tile event
   * @param {number} playerId - Player ID
   * @param {Object} moveData - Move event data (steps, direction)
   * @returns {Promise<void>}
   */
  async handleMove(playerId, moveData) {
    // Play move card sound (phase shift)
    if (this.audioManager) {
      this.audioManager.playMoveCardSound();
    }

    // Generate random steps (1-3) and use direction from tile data
    const steps = Math.floor(Math.random() * 3) + 1; // Random 1, 2, or 3
    const { direction } = moveData;
    
    // UI texts
    const title = '🎲 이동 타일! 🎲';
    const forwardText = '칸 앞으로!';
    const backwardText = '칸 뒤로!';
    const confirmText = '확인';
    
    const moveText = direction === 'forward' 
      ? `${steps}${forwardText}` 
      : `${steps}${backwardText}`;

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Card info for display
    const cardDescription = moveText;
    const cardName = direction === 'forward' ? '⬆️ 전진' : '⬇️ 후퇴';
    const cardNumber = 'No.?'; // Move tiles don't have unique numbers

    // Create DNF-style move card with new structure
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, cardDescription, cardName, cardNumber, 'move')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">${confirmText}</button>
        </div>
      </div>
    `;

    // Show pop-up
    this.showPopup(content);

    // Wait for user to close
    await this.waitForPopupClose();

    // Calculate movement steps (negative for backward)
    const actualSteps = direction === 'forward' ? steps : -steps;

    // Move player
    await this.movementController.movePlayer(playerId, actualSteps);

    // Get new position and trigger event of destination tile
    const player = this.gameState.getPlayer(playerId);
    const destinationTile = this.boardManager.getTile(player.position);
    
    console.log(`Move tile: Player ${playerId} moved to position ${player.position}, tile type: ${destinationTile.type}`);
    
    // Always trigger event of destination tile (the triggerEvent method will handle it)
    await this.triggerEvent(playerId, destinationTile);
  }

  /**
   * Handle Abyss special tile (teleport to any tile)
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async handleAbyss(playerId) {
    // Play phase shift sound for Abyss
    if (this.audioManager) {
      this.audioManager.playPhaseShiftSound();
    }

    // Always use special_1 (Abyss) - no deck draw
    this.specialCardCounter++;
    const specialCard = {
      id: 'special_1',
      name: '심연의틈',
      description: '심연의 틈이 열립니다! 원하는 칸 1곳을 선택해 즉시 이동합니다! (각 모서리 제외)',
      drawNumber: this.specialCardCounter
    };

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Card info for display
    const cardNumber = specialCard.drawNumber;

    // Show Abyss card first with new structure
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, specialCard.description, specialCard.name, cardNumber, 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">타일 선택</button>
        </div>
      </div>
    `;

    // Show pop-up and wait for user to click
    this.showPopup(content);
    await this.waitForPopupClose();

    // Show tile selector overlay
    const selectedPosition = await this.showTileSelector(playerId);

    if (selectedPosition === null || selectedPosition === undefined) {
      console.warn('No tile selected for Abyss');
      return;
    }

    // Play vortex animation
    await this.playVortexAnimation('abyss');

    // Move player to selected tile
    const currentPosition = this.gameState.getPlayer(playerId).position;
    this.gameState.setPlayerPosition(playerId, selectedPosition);
    
    // Update board display
    const player = this.gameState.getPlayer(playerId);
    this.boardManager.updatePlayerPosition(player, currentPosition);

    // Trigger event of the selected tile
    const destinationTile = this.boardManager.getTile(selectedPosition);
    
    console.log(`Abyss: Player ${playerId} teleported to position ${selectedPosition}, tile type: ${destinationTile.type}`);
    
    // Always trigger event of destination tile
    await this.triggerEvent(playerId, destinationTile);
  }

  /**
   * Handle Reset special tile (return to start)
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async handleReset(playerId) {
    // Draw special card from deck
    const cardDeckManager = window.game?.cardDeckManager;
    let specialCard = null;
    
    if (cardDeckManager) {
      specialCard = cardDeckManager.drawCard('special');
      
      // Check if this is the dice fate card
      if (specialCard && specialCard.action === 'dice_fate') {
        await this.handleDiceFate(playerId, specialCard);
        return;
      }
    }
    
    // Play teleportation sound
    if (this.audioManager) {
      this.audioManager.playTeleportSound();
    }

    let cardName = '초기화';
    let cardDescription = '시작 지점으로 강제 이동합니다!';
    
    if (specialCard && specialCard.id === 'special_2') {
      cardName = specialCard.name;
      cardDescription = specialCard.description;
      console.log(`⏰ SPECIAL CARD DRAWN: ${specialCard.name}`, specialCard);
    }

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Card info for display
    const cardNumber = specialCard && specialCard.drawNumber ? specialCard.drawNumber : '0';

    // Show Reset card first with new structure
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, cardDescription, cardName, cardNumber, 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">확인</button>
        </div>
      </div>
    `;

    // Show pop-up and wait for user to click
    this.showPopup(content);
    await this.waitForPopupClose();

    // Play "Time Gate" vortex animation
    await this.playVortexAnimation('reset');

    // Get current position before reset
    const currentPosition = this.gameState.getPlayer(playerId).position;

    // Move player to position 0 (Start)
    this.gameState.setPlayerPosition(playerId, 0);

    // Reset player's lap counter to 1
    this.gameState.setPlayerLap(playerId, 1);

    // Update board display
    const player = this.gameState.getPlayer(playerId);
    this.boardManager.updatePlayerPosition(player, currentPosition);

    // Trigger Start tile (Danjin's Pot) event after reset
    const startTile = this.boardManager.getTile(0);
    
    console.log(`Reset: Player ${playerId} moved to start (position 0), tile type: ${startTile.type}`);
    
    // Always trigger event of start tile
    await this.triggerEvent(playerId, startTile);
  }

  /**
   * Handle Dice Fate special card (운명의 주사위)
   * @param {number} playerId - Player ID
   * @param {Object} specialCard - Special card object
   * @returns {Promise<void>}
   */
  async handleDiceFate(playerId, specialCard) {
    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Card info for display
    const cardNumber = specialCard && specialCard.drawNumber ? specialCard.drawNumber : '0';

    // Show dice fate card with input inside the card
    const content = `
      <div class="card-container-new">
        <div class="card-type-header" style="border-color: #2C03F5;">✨ 특수 카드 ✨</div>
        <div class="card-full-display" style="border-color: #2C03F5;">
          <div class="card-image-dimmed">
            <img src="${tarotBg.path}" alt="Card Background" class="card-full-image">
          </div>
          <div class="card-center-overlay">
            <div class="card-description-text">${specialCard.description}</div>
            <div class="dice-fate-input-inline">
              <label for="dice-fate-value">주사위 결과 입력 (1-6):</label>
              <input type="number" id="dice-fate-value" min="1" max="6" value="1" class="dice-fate-input-field">
            </div>
          </div>
          <div class="card-bottom-overlay">
            <div class="card-number-label">${cardNumber}</div>
            <div class="card-name-label">${specialCard.name}</div>
          </div>
        </div>
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.processDiceFate(${playerId})">확인</button>
        </div>
      </div>
    `;

    this.showPopup(content);
    await this.waitForPopupClose();
  }

  /**
   * Process dice fate result
   * @param {number} playerId - Player ID
   */
  async processDiceFate(playerId) {
    const input = document.getElementById('dice-fate-value');
    const diceValue = parseInt(input?.value) || 1;
    
    // Validate dice value
    if (diceValue < 1 || diceValue > 6) {
      await this.showAlert('주사위 값은 1-6 사이여야 합니다!');
      return;
    }
    
    // Close the popup
    this.closePopup();
    
    // Wait a moment
    await this.delay(500);
    
    // Execute action based on dice value
    if (diceValue >= 1 && diceValue <= 2) {
      // 1-2: Penalty card
      console.log(`🎲 Dice Fate: ${diceValue} - Penalty Card`);
      await this.handlePenalty(playerId, {});
    } else if (diceValue >= 3 && diceValue <= 4) {
      // 3-4: Mission card
      console.log(`🎲 Dice Fate: ${diceValue} - Mission Card`);
      await this.handleMission(playerId, {});
    } else if (diceValue === 5) {
      // 5: Golden card
      console.log(`🎲 Dice Fate: ${diceValue} - Golden Card`);
      await this.handleGoldenCard(playerId);
    } else if (diceValue === 6) {
      // 6: 2x Golden cards
      console.log(`🎲 Dice Fate: ${diceValue} - 2x Golden Cards`);
      await this.handleGoldenCard(playerId);
      await this.delay(500);
      await this.handleGoldenCard(playerId);
    }
  }

  /**
   * Handle Mysterious Luck special tile (double Golden Card)
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async handleLuck(playerId) {
    // Always use special_3 (Lucky) - no deck draw
    this.specialCardCounter++;
    const specialCard = {
      id: 'special_3',
      name: '신비한 행운',
      description: '세리아의 신비한 행운! 즉시 황금 카드를 2번 연속으로 발동합니다!',
      drawNumber: this.specialCardCounter
    };

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Card info for display
    const cardNumber = specialCard.drawNumber;

    // Show luck tile message with new card design
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, specialCard.description, specialCard.name, cardNumber, 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">확인</button>
        </div>
      </div>
    `;
    
    this.showPopup(content);
    await this.waitForPopupClose();
    
    // First Golden Card
    await this.handleGoldenCard(playerId);
    
    // Wait a brief moment before second card
    await this.delay(500);
    
    // Second Golden Card
    await this.handleGoldenCard(playerId);
  }

  /**
   * Handle special card directly (for testing)
   * @param {number} playerId - Player ID
   * @param {Object} specialCard - Special card object
   * @returns {Promise<void>}
   */
  async handleSpecialCard(playerId, specialCard) {
    console.log(`🧪 Testing special card: ${specialCard.name}`, specialCard);
    
    switch (specialCard.action) {
      case 'teleport_choice':
        await this.handleAbyssWithCard(playerId, specialCard);
        break;
      case 'dice_fate':
        await this.handleDiceFate(playerId, specialCard);
        break;
      case 'draw_golden_card':
        await this.handleLuckWithCard(playerId, specialCard);
        break;
      case 'fortune_pot':
        await this.handleDanjinWithCard(playerId, specialCard);
        break;
      default:
        console.warn(`Unknown special card action: ${specialCard.action}`);
    }
  }

  /**
   * Handle Danjin's Random Pot special tile
   * @param {number} playerId - Player ID
   * @returns {Promise<void>}
   */
  async handleDanjin(playerId) {
    // Always use special_4 (Danjin Pot) - no deck draw
    this.specialCardCounter++;
    const specialCard = {
      id: 'special_4',
      name: '단진의 랜덤 항아리',
      description: '[대박]: 스트리머가 원하는 경품을 최종 경품풀에 추가합니다! [쪽박]: 황금 카드 효과를 1회 발동합니다! [꽝]: 스트리머 벌칙이 발동합니다',
      drawNumber: this.specialCardCounter
    };

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Card info for display
    const cardNumber = specialCard.drawNumber;

    // Show Danjin card first with new structure
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, specialCard.description, specialCard.name, cardNumber, 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">항아리 선택</button>
        </div>
      </div>
    `;

    // Show pop-up and wait for user to click
    this.showPopup(content);
    await this.waitForPopupClose();

    // Randomly assign outcomes to three pots
    const outcomes = ['bigWin', 'midWin', 'penalty'];
    const shuffledOutcomes = this.shuffleArray([...outcomes]);

    // Show pot selection UI with shuffling animation
    const selectedPotIndex = await this.showPotSelector(shuffledOutcomes);

    if (selectedPotIndex === null || selectedPotIndex === undefined) {
      console.warn('No pot selected');
      return;
    }

    // Get the outcome for the selected pot
    const outcome = shuffledOutcomes[selectedPotIndex];

    // Wait a moment for pot break animation to complete
    await this.delay(500);

    // Show outcome based on what was in the pot
    await this.handlePotOutcome(playerId, outcome);
  }

  /**
   * Handle Abyss with a specific special card
   * @param {number} playerId - Player ID
   * @param {Object} specialCard - The special card drawn
   * @returns {Promise<void>}
   */
  async handleAbyssWithCard(playerId, specialCard) {
    await this.handleAbyss(playerId);
  }

  /**
   * Handle Luck with a specific special card
   * @param {number} playerId - Player ID
   * @param {Object} specialCard - The special card drawn
   * @returns {Promise<void>}
   */
  async handleLuckWithCard(playerId, specialCard) {
    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();
    const cardNumber = specialCard.drawNumber || '0';

    // Show luck tile message with new card design
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, specialCard.description, specialCard.name, cardNumber, 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">확인</button>
        </div>
      </div>
    `;
    
    this.showPopup(content);
    await this.waitForPopupClose();
    
    // Draw golden cards based on actionData count
    const count = specialCard.actionData?.count || 2;
    for (let i = 0; i < count; i++) {
      await this.handleGoldenCard(playerId);
      if (i < count - 1) {
        await this.delay(500);
      }
    }
  }

  /**
   * Handle Danjin with a specific special card
   * @param {number} playerId - Player ID
   * @param {Object} specialCard - The special card drawn
   * @returns {Promise<void>}
   */
  async handleDanjinWithCard(playerId, specialCard) {
    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();
    const cardNumber = specialCard.drawNumber || '0';

    // Show Danjin card first with new structure
    const content = `
      <div class="card-container-new">
        ${this.generateCardImageHTML(tarotBg, specialCard.description, specialCard.name, cardNumber, 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">항아리 선택</button>
        </div>
      </div>
    `;

    this.showPopup(content);
    await this.waitForPopupClose();

    // Randomly assign outcomes to three pots
    const outcomes = ['bigWin', 'midWin', 'penalty'];
    const shuffledOutcomes = this.shuffleArray([...outcomes]);

    // Show pot selection UI with shuffling animation
    const selectedPotIndex = await this.showPotSelector(shuffledOutcomes);

    if (selectedPotIndex === null || selectedPotIndex === undefined) {
      console.warn('No pot selected');
      return;
    }

    // Get the outcome for the selected pot
    const outcome = shuffledOutcomes[selectedPotIndex];

    // Wait a moment for pot break animation to complete
    await this.delay(500);

    // Show outcome based on what was in the pot
    await this.handlePotOutcome(playerId, outcome);
  }

  /**
   * Show pop-up with content
   * @param {string} content - HTML content for pop-up
   */
  showPopup(content) {
    console.log('🎯 showPopup called');
    if (!this.popupOverlay || !this.popupContent) {
      console.error('❌ Pop-up elements not found:', {
        overlay: this.popupOverlay,
        content: this.popupContent
      });
      return;
    }

    console.log('✅ Popup elements found, setting content...');
    // Set content
    this.popupContent.innerHTML = content;
    
    // Apply saved font size if available
    const savedFontSize = localStorage.getItem('cardFontSize');
    if (savedFontSize) {
      const descElement = document.getElementById('card-description-text');
      if (descElement) {
        descElement.style.fontSize = savedFontSize + 'rem';
      }
    }

    console.log('✅ Content set, showing overlay...');
    // Show overlay with fade-in animation
    this.popupOverlay.style.display = 'flex';
    this.popupOverlay.classList.add('fade-in');

    console.log('✅ Popup displayed!');
    // Remove animation class after animation completes
    setTimeout(() => {
      this.popupOverlay.classList.remove('fade-in');
    }, 300);
  }

  /**
   * Close pop-up
   */
  closePopup() {
    if (!this.popupOverlay) {
      return;
    }
    
    // Prevent multiple close calls
    if (this.isClosing) {
      return;
    }
    
    this.isClosing = true;

    // Add fade-out animation
    this.popupOverlay.classList.add('fade-out');

    // Hide after animation
    setTimeout(() => {
      if (this.popupOverlay) {
        this.popupOverlay.style.display = 'none';
        this.popupOverlay.classList.remove('fade-out');
      }
      
      if (this.popupContent) {
        this.popupContent.innerHTML = '';
      }
      
      // Resolve the waiting promise
      if (this.popupCloseResolver) {
        this.popupCloseResolver();
        this.popupCloseResolver = null;
      }
      
      this.isClosing = false;
    }, 300);
  }

  /**
   * Wait for pop-up to be closed
   * @returns {Promise<void>}
   */
  waitForPopupClose() {
    return new Promise(resolve => {
      this.popupCloseResolver = resolve;
    });
  }

  /**
   * Show custom alert dialog (replaces browser alert)
   * @param {string} message - Alert message
   * @returns {Promise<void>}
   */
  async showAlert(message) {
    const content = `
      <div class="custom-dialog">
        <div class="dialog-content">
          <p class="dialog-message">${message}</p>
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">확인</button>
        </div>
      </div>
    `;
    this.showPopup(content);
    await this.waitForPopupClose();
  }

  /**
   * Show custom confirm dialog (replaces browser confirm)
   * @param {string} message - Confirm message
   * @returns {Promise<boolean>} True if confirmed, false if cancelled
   */
  async showConfirm(message) {
    return new Promise((resolve) => {
      const content = `
        <div class="custom-dialog">
          <div class="dialog-content">
            <p class="dialog-message">${message}</p>
            <div class="dialog-buttons">
              <button class="btn-secondary" onclick="eventHandler.resolveConfirm(false)">취소</button>
              <button class="btn-primary" onclick="eventHandler.resolveConfirm(true)">확인</button>
            </div>
          </div>
        </div>
      `;
      this.confirmResolver = resolve;
      this.showPopup(content);
    });
  }

  /**
   * Resolve confirm dialog
   * @param {boolean} result - User's choice
   */
  resolveConfirm(result) {
    if (this.confirmResolver) {
      this.confirmResolver(result);
      this.confirmResolver = null;
    }
    this.closePopup();
  }

  /**
   * Create a flash effect on the board
   * @param {string} color - Flash color ('red', 'gold', etc.)
   * @returns {Promise<void>}
   */
  createScreenFlash(color) {
    return new Promise(resolve => {
      const flash = document.createElement('div');
      flash.className = `screen-flash screen-flash-${color}`;
      
      // Append to board container instead of body
      const boardContainer = document.querySelector('.board-container');
      if (boardContainer) {
        boardContainer.appendChild(flash);
      } else {
        document.body.appendChild(flash);
      }

      // Remove after animation
      setTimeout(() => {
        flash.remove();
        resolve();
      }, 500);
    });
  }

  /**
   * Show tile selector overlay for Abyss event or Golden Card
   * @param {number} playerId - Player ID
   * @param {string} type - Type of selection ('abyss' or 'golden')
   * @returns {Promise<number>} Selected tile position
   */
  showTileSelector(playerId, type = 'abyss') {
    return new Promise(resolve => {
      // Create tile selector overlay
      const overlay = document.createElement('div');
      overlay.className = 'tile-selector-overlay';
      overlay.id = 'tile-selector-overlay';

      // Create title based on type
      const title = document.createElement('div');
      title.className = 'tile-selector-title';
      if (type === 'golden') {
        title.textContent = '✨ 황금 카드! 이동할 타일을 선택하세요 ✨';
        title.style.color = '#FDF251';
        title.style.textShadow = '0 0 20px rgba(253, 242, 81, 0.8)';
      } else {
        title.textContent = '🌀 어비스! 이동할 타일을 선택하세요 🌀';
      }
      overlay.appendChild(title);

      // Create instruction text
      const instruction = document.createElement('div');
      instruction.className = 'tile-selector-instruction';
      if (type === 'abyss') {
        instruction.textContent = '이동할 타일을 선택하세요 (모서리 제외)';
      } else {
        instruction.textContent = '보드의 타일을 클릭하세요';
      }
      overlay.appendChild(instruction);

      // Add overlay to board container instead of body
      const boardContainer = document.querySelector('.board-container');
      if (boardContainer) {
        boardContainer.appendChild(overlay);
      } else {
        document.body.appendChild(overlay);
      }

      // Define corner positions (4 corners) - these are EXCLUDED for abyss
      const cornerPositions = [0, 6, 12, 18];
      
      // Make tiles clickable
      const tiles = document.querySelectorAll('.tile');
      
      // Cleanup function to remove all event listeners
      const cleanup = () => {
        tiles.forEach(tile => {
          tile.removeEventListener('click', clickHandler);
          tile.classList.remove('tile-selectable');
        });
        overlay.remove();
      };
      
      const clickHandler = (event) => {
        const tileElement = event.currentTarget;
        const position = parseInt(tileElement.dataset.position);

        // Cleanup
        cleanup();

        // Resolve with selected position
        resolve(position);
      };

      // Add click handlers and selectable class to tiles
      tiles.forEach(tile => {
        const position = parseInt(tile.dataset.position);
        
        // For abyss, EXCLUDE corner tiles (allow all others)
        if (type === 'abyss' && cornerPositions.includes(position)) {
          return; // Skip corner tiles for abyss
        }
        
        tile.classList.add('tile-selectable');
        tile.addEventListener('click', clickHandler);
      });
      
      // Add timeout to prevent memory leak if user never selects
      // Auto-select current position after 30 seconds
      setTimeout(() => {
        const player = this.gameState.getPlayer(playerId);
        if (player && overlay.parentNode) {
          console.warn('Tile selector timeout - auto-selecting current position');
          cleanup();
          resolve(player.position);
        }
      }, 30000);
    });
  }

  /**
   * Play vortex animation on the board
   * @param {string} type - Vortex type ('abyss' or 'reset')
   * @returns {Promise<void>}
   */
  playVortexAnimation(type) {
    return new Promise(resolve => {
      // Create vortex element
      const vortex = document.createElement('div');
      vortex.className = `vortex vortex-${type}`;
      
      // Append to board container instead of body
      const boardContainer = document.querySelector('.board-container');
      if (boardContainer) {
        boardContainer.appendChild(vortex);
      } else {
        document.body.appendChild(vortex);
      }

      // Remove after animation completes
      setTimeout(() => {
        vortex.remove();
        resolve();
      }, 1000); // Match animation duration from config
    });
  }

  /**
   * Show pot selector for Danjin's Random Pot event
   * @param {Array} outcomes - Array of outcomes assigned to pots
   * @returns {Promise<number>} Selected pot index (0-2)
   */
  showPotSelector(outcomes) {
    return new Promise(resolve => {
      // Get random tarot card background with lighter overlay (more transparent)
      const tarotBg = this.getRandomTarotCard();
      const bgStyle = tarotBg 
        ? `background-image: linear-gradient(rgba(250, 112, 154, 0.65), rgba(254, 225, 64, 0.65)), url('${tarotBg}'); background-size: cover; background-position: center;`
        : '';

      // Create pop-up content with three pots using actual pot images
      const content = `
        <div class="popup-danjin" style="${bgStyle}">
          <div class="popup-header">
            <h2 class="popup-title">🏺 단진의 항아리! 🏺</h2>
          </div>
          <div class="popup-body">
            <div class="danjin-instruction">항아리 3개 중 1개를 선택하세요!</div>
            <div class="pot-container">
              <div class="pot pot-shuffle" data-pot-index="0">
                <img src="assets/images/pot.png" alt="Pot" class="pot-image">
              </div>
              <div class="pot pot-shuffle" data-pot-index="1">
                <img src="assets/images/pot.png" alt="Pot" class="pot-image">
              </div>
              <div class="pot pot-shuffle" data-pot-index="2">
                <img src="assets/images/pot.png" alt="Pot" class="pot-image">
              </div>
            </div>
          </div>
        </div>
      `;

      // Show pop-up
      this.showPopup(content);

      // Play card opening sound (epic beam)
      if (this.audioManager) {
        this.audioManager.playGoldenCardSound();
      }

      // Wait for shuffle animation to complete
      setTimeout(() => {
        // Make pots clickable after shuffle
        const pots = document.querySelectorAll('.pot');
        
        const clickHandler = (event) => {
          const potElement = event.currentTarget;
          const potIndex = parseInt(potElement.dataset.potIndex);

          // Disable all pots
          pots.forEach(p => p.style.pointerEvents = 'none');

          // Show hammer animation
          this.showHammerAnimation(potElement);

          // Wait for hammer animation, then break pot with 4-second animation
          setTimeout(() => {
            const potImage = potElement.querySelector('.pot-image');
            
            // Play pot break sound
            if (this.audioManager) {
              this.audioManager.playPotBreakSound();
            }
            
            // Stage 1: Cracked (0-1.3s)
            if (potImage) {
              potImage.src = 'assets/images/pot_cracked.png';
            }
            
            setTimeout(() => {
              // Stage 2: Exploding (1.3-2.6s)
              if (potImage) {
                potImage.src = 'assets/images/pot_exploding.png';
              }
              
              setTimeout(() => {
                // Stage 3: Exploded (2.6-4s)
                if (potImage) {
                  potImage.src = 'assets/images/pot_exploded.png';
                }
                potElement.classList.add('pot-break');
                
                setTimeout(() => {
                  // Close popup after full animation
                  this.closePopup();
                  
                  // Resolve with selected pot index
                  resolve(potIndex);
                }, 1400); // Final stage duration
              }, 1300); // Exploding stage duration
            }, 1300); // Cracked stage duration
          }, 600); // Hammer animation duration
        };

        // Add click handlers to all pots
        pots.forEach(pot => {
          pot.addEventListener('click', clickHandler);
        });
      }, 2000); // Match pot shuffle duration from config
    });
  }

  /**
   * Show hammer animation above a pot
   * @param {HTMLElement} potElement - The pot element to show hammer above
   */
  showHammerAnimation(potElement) {
    const hammer = document.createElement('div');
    hammer.className = 'hammer-animation';
    hammer.textContent = '🔨';
    
    // Position hammer above the pot
    const potRect = potElement.getBoundingClientRect();
    const popupContent = document.querySelector('.popup-content');
    const popupRect = popupContent.getBoundingClientRect();
    
    hammer.style.position = 'absolute';
    hammer.style.left = (potRect.left - popupRect.left + potRect.width / 2 - 40) + 'px';
    hammer.style.top = (potRect.top - popupRect.top - 80) + 'px';
    hammer.style.fontSize = '5rem';
    hammer.style.zIndex = '1000';
    
    popupContent.appendChild(hammer);
    
    // Remove hammer after animation
    setTimeout(() => {
      hammer.remove();
    }, 600);
  }

  /**
   * Handle the outcome of a pot selection
   * @param {number} playerId - Player ID
   * @param {string} outcome - Outcome type ('bigWin', 'midWin', 'penalty')
   * @returns {Promise<void>}
   */
  async handlePotOutcome(playerId, outcome) {
    // Get outcome text
    const outcomeText = DANJIN_POT_OUTCOMES[outcome];

    // UI texts
    const title = '🎲 결과! 🎲';
    const confirmText = '확인';

    // Determine outcome icon and style
    let outcomeIcon = '🎉';
    let outcomeClass = 'outcome-bigwin';
    
    if (outcome === 'bigWin') {
      outcomeIcon = '🎉';
      outcomeClass = 'outcome-bigwin';
    } else if (outcome === 'midWin') {
      outcomeIcon = '✨';
      outcomeClass = 'outcome-midwin';
    } else if (outcome === 'penalty') {
      outcomeIcon = '💀';
      outcomeClass = 'outcome-penalty';
    }

    // Get random tarot card image
    const tarotBg = this.getRandomTarotCard();

    // Determine card label based on outcome
    let cardLabel = '';
    if (outcome === 'bigWin') {
      cardLabel = '🎉 대박';
    } else if (outcome === 'midWin') {
      cardLabel = '✨ 쪽박';
    } else if (outcome === 'penalty') {
      cardLabel = '💀 꽝';
    }

    // Create DNF-style outcome card with new structure
    const content = `
      <div class="card-container-new ${outcomeClass}">
        ${this.generateCardImageHTML(tarotBg, outcomeText, cardLabel, '0', 'special')}
        <div class="card-buttons-bottom">
          <button class="btn-primary btn-confirm" onclick="eventHandler.closePopup()">${confirmText}</button>
        </div>
      </div>
    `;

    // Show outcome pop-up
    this.showPopup(content);

    // Play appropriate result sound (reversed: bigWin=3rd, penalty=1st)
    if (this.audioManager) {
      if (outcome === 'bigWin') {
        this.audioManager.playPotResultSound(3); // 3rd place sound for big win
      } else if (outcome === 'midWin') {
        this.audioManager.playPotResultSound(2); // 2nd place sound
      } else if (outcome === 'penalty') {
        this.audioManager.playPotResultSound(1); // 1st place sound for penalty
      }
    }

    // Wait for user to close
    await this.waitForPopupClose();

    // Execute the outcome
    switch (outcome) {
      case 'bigWin':
        // Big win: Choose any item to add to prize pool
        console.log(`🎉 BIG WIN: Player ${playerId} - 원하는 경품 선택!`);
        await this.showItemChoicePopup(playerId);
        break;

      case 'midWin':
        // Mid win: Give Golden Card
        console.log(`✨ MID WIN: Player ${playerId} - 황금 카드 획득!`);
        await this.handleGoldenCard(playerId);
        break;

      case 'penalty':
        // Fail: Trigger penalty
        console.log(`💀 FAIL: Player ${playerId} - 스트리머 벌칙!`);
        await this.handlePenalty(playerId, {});
        break;
    }
  }

  /**
   * Shuffle an array (Fisher-Yates algorithm)
   * @param {Array} array - Array to shuffle
   * @returns {Array} Shuffled array
   */
  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  /**
   * Get a random tarot card background with name
   * @returns {Object|null} Random tarot card object {path, name} or null if disabled
   */
  getRandomTarotCard() {
    if (!this.useTarotBackgrounds) {
      return null;
    }
    const randomIndex = Math.floor(Math.random() * this.tarotCards.length);
    return this.tarotCards[randomIndex];
  }

  /**
   * Generate card image HTML with optional apostle name
   * @param {string|Object} cardImage - Image path or tarot card object
   * @param {string} cardDescription - Description text to show in center
   * @param {string} cardName - Card name to show at bottom-left
   * @param {string} cardNumber - Card number to show at bottom-right
   * @param {string} cardType - Card type for header and border color (golden/mission/penalty/move/special)
   * @returns {string} HTML for card image container
   */
  generateCardImageHTML(cardImage, cardDescription = '', cardName = '', cardNumber = '', cardType = '', needsRotation = false) {
    let imagePath = '';
    let apostleName = '';
    
    if (typeof cardImage === 'object' && cardImage !== null) {
      imagePath = cardImage.path;
      apostleName = cardImage.name;
    } else {
      imagePath = cardImage;
    }
    
    // Determine card type header with icon and border color
    let cardTypeHeader = '';
    let borderColor = '#3a3a3a';
    
    switch(cardType) {
      case 'golden':
        cardTypeHeader = '💰 황금 카드 💰';
        borderColor = '#FDF251';
        break;
      case 'mission':
        cardTypeHeader = '🎯 미션 카드 🎯';
        borderColor = '#60D043';
        break;
      case 'penalty':
        cardTypeHeader = '⚠️ 벌칙 카드 ⚠️';
        borderColor = '#EA3323';
        break;
      case 'move':
        cardTypeHeader = '🎲 이동 카드 🎲';
        borderColor = '#FFFFFF';
        break;
      case 'special':
        cardTypeHeader = '✨ 특수 카드 ✨';
        borderColor = '#2C03F5';
        break;
      default:
        cardTypeHeader = '';
        borderColor = '#3a3a3a';
    }
    
    console.log('Card Display Info:', { cardDescription, cardName, cardNumber, cardType, imagePath });
    
    return `
      ${cardTypeHeader ? `<div class="card-type-header" style="border-color: ${borderColor};">${cardTypeHeader}</div>` : ''}
      <div class="card-full-display" style="border-color: ${borderColor};">
        <div class="card-image-dimmed">
          <img src="${imagePath}" alt="Card Background" class="card-full-image ${needsRotation ? 'rotate-left-90' : ''}">
        </div>
        <div class="card-center-overlay">
          <div class="card-description-text" id="card-description-text">${cardDescription || '카드 설명'}</div>
        </div>
        <div class="card-bottom-overlay">
          <div class="card-number-label">${cardNumber || 'No.?'}</div>
          <div class="card-name-label">${cardName || '카드 이름'}</div>
        </div>
      </div>
    `;
  }

  /**
   * Utility function to create a delay
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise<void>}
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EventHandler;
}

console.log('EventHandler.js loaded');
