/**
 * CardDeckManager - Manages card decks with shuffling and drawing
 * Handles Golden Cards, Mission Cards, and Penalty Cards
 */

class CardDeckManager {
  constructor() {
    this.decks = {
      golden: [],
      mission: [],
      penalty: [],
      special: []
    };
    
    this.drawnCards = {
      golden: [],
      mission: [],
      penalty: [],
      special: []
    };
    
    // Maximum quantities for each prize item
    this.maxQuantities = {
      '세라핌 넨드로이드': 3,
      '스노우메이지 쿠션': 3,
      '랜덤 스트레스볼': 20,
      '스노우메이지 장패드-레드': 4,
      '스노우메이지 장패드-윈터': 10,
      '블루호크 해적단 담요 By SSS': 4,
      '랜덤 파핑파핑 지비츠&볼펜': 30
    };
    
    // Track draw count for each card ID (e.g., golden_1: 2 means 2nd copy drawn)
    this.cardDrawCount = {};
    
    this.cardDefinitions = this.defineCards();
  }

  /**
   * Define all card types and their properties
   */
  defineCards() {
    return {
      golden: [
        { id: 'golden_1', name: '[경품 누적!]', description: '세라핌 넨드로이드 1개가 최종 경품 풀에 추가됩니다!', quantity: 3, action: 'add_item', actionData: { item: '세라핌 넨드로이드', quantity: 1 } },
        { id: 'golden_2', name: '[경품 누적!]', description: '스노우메이지 쿠션 1개가 최종 경품 풀에 추가됩니다!', quantity: 2, action: 'add_item', actionData: { item: '스노우메이지 쿠션', quantity: 1 } },
        { id: 'golden_3', name: '[경품 누적!]', description: '랜덤 스트레스볼 2개가 최종 경품 풀에 추가됩니다!', quantity: 10, action: 'add_item', actionData: { item: '랜덤 스트레스볼', quantity: 2 } },
        { id: 'golden_4', name: '[경품 누적!]', description: '스노우메이지 장패드-레드 1개가 최종 경품 풀에 추가됩니다!', quantity: 3, action: 'add_item', actionData: { item: '스노우메이지 장패드-레드', quantity: 1 } },
        { id: 'golden_5', name: '[경품 누적!]', description: '스노우메이지 장패드-윈터 1개가 최종 경품 풀에 추가됩니다!', quantity: 9, action: 'add_item', actionData: { item: '스노우메이지 장패드-윈터', quantity: 1 } },
        { id: 'golden_6', name: '[경품 누적!]', description: '블루호크 해적단 담요 By SSS 1개가 최종 경품 풀에 추가됩니다!', quantity: 4, action: 'add_item', actionData: { item: '블루호크 해적단 담요 By SSS', quantity: 1 } },
        { id: 'golden_7', name: '[경품 누적!]', description: '랜덤 파핑파핑 지비츠&볼펜 3개가 최종 경품 풀에 추가됩니다!', quantity: 10, action: 'add_item', actionData: { item: '랜덤 파핑파핑 지비츠&볼펜', quantity: 3 } },
        { id: 'golden_8', name: '[잭팟! 더블 누적!]', description: '원하는 경품을 1개 더! 최종 경품 풀에 추가합니다!', quantity: 7, action: 'choose_item', actionData: { quantity: 1 } },
        { id: 'golden_9', name: '[+13 강화 성공!]', description: '다음 턴에 주사위를 한 번 더 굴립니다', quantity: 2, action: 'bonus_dice', actionData: { turns: 1 } },
        { id: 'golden_10', name: '[시간의 문]', description: '시작 칸으로 이동합니다', quantity: 1, action: 'teleport_start', actionData: {} },
        { id: 'golden_11', name: '[신의 가호]', description: '다음 벌칙 칸 효과를 1회 무효화합니다', quantity: 2, action: 'cancel_penalty', actionData: { count: 1 } },
        { id: 'golden_12', name: '[위상변화!]', description: '상대방 스트리머와 현재 위치를 바꿉니다', quantity: 1, action: 'swap_position', actionData: { target: 'opponent_streamer' } },
        { id: 'golden_13', name: '[살의의 파동]', description: '눈을 감고 주사위를 굴립니다', note: '주사위 눈을 맞출시 주사위 이동 가능 거리내에서 이동합니다', quantity: 1, action: 'close_eyes_roll', actionData: {} },
        { id: 'golden_14', name: '[매스텔레포트]', description: '상대방 스트리머를 현재 내 위치로 강제 소환합니다', quantity: 1, action: 'force_teleport_opponent', actionData: {} }
      ],
      
      mission: [
        { id: 'mission_1', name: '[그림자 실루엣 퀴즈!]', description: '화면에 나타난 그림자의 정체를 맞혀주세요! (힌트 1회)', quantity: 3, action: 'quiz', actionData: { type: 'silhouette' } },
        { id: 'mission_2', name: '[확대된 아이콘 퀴즈!]', description: '크게 확대된 아이콘의 정체를 맞혀주세요!', quantity: 3, action: 'quiz', actionData: { type: 'zoomed_item' } },
        { id: 'mission_3', name: '[스피드! O/X 퀴즈!]', description: '스트리머의 O/X 퀴즈! 손동작으로 정답을 보여주세요!', quantity: 3, action: 'quiz', actionData: { type: 'ox', time: 5 } },
        { id: 'mission_4', name: '[초성 퀴즈!]', description: '제시된 초성의 정답을 아시는 분은 손을 들어주세요!', quantity: 3, action: 'quiz', actionData: { type: 'chosung' } },
        { id: 'mission_5', name: '[운명의 주사위!]', description: '주사위의 결과는 홀? 짝? 예상이 되는 분은 손을 들어주세요!', quantity: 3, action: 'dice_match', actionData: {} },
        { id: 'mission_6', name: '[순간포착! 1초 퀴즈!]', description: '단 1초! 스쳐 지나간 이미지의 이름을 맞혀주세요!', quantity: 3, action: 'quiz', actionData: { type: 'instant', viewTime: 1, answerTime: 5 } },
        { id: 'mission_7', name: '[3초 순발력 챌린지!]', description: '스트리머의 기습 던파 질문! 순발력 있게 대답하세요!', quantity: 3, action: 'challenge', actionData: { type: 'quick_answer', time: 3 } },
        { id: 'mission_8', name: '[BGM 퀴즈!]', description: 'BGM이 나오는 지역(제목)을 맞혀주세요!', quantity: 3, action: 'quiz', actionData: { type: 'bgm' } },
        { id: 'mission_9', name: '[숫자 텔레파시!]', description: '이심전심! 지목된 2명이 동시에 같은 숫자를 표시하면 성공!', quantity: 3, action: 'number_match', actionData: {} },
        { id: 'mission_10', name: '[스트리머를 이겨라! (3인 1조)]', description: '스트리머를 이겨라! 3:1 가위바위보! (3명 중 1명이라도 이기면 성공)', quantity: 3, action: 'rps', actionData: { rounds: 3, target_wins: 1 } },
        { id: 'mission_11', name: '[스트리머 숫자 맞추기!]', description: '스트리머의 숫자를 맞혀라! (UP/DOWN, 기회는 3번)', quantity: 3, action: 'number_guess', actionData: { min: 1, max: 10, tries: 3 } },
        { id: 'mission_12', name: '[던파 효과음 퀴즈!]', description: '지금 이 소리는? 효과음의 정체를 맞혀주세요!', quantity: 3, action: 'quiz', actionData: { type: 'sound', time: 5 } },
        { id: 'mission_13', name: '[기억력 챌린지!]', description: '5초 동안 본 화면을 기억하라!', quantity: 3, action: 'challenge', actionData: { type: 'memory' } }
      ],
      penalty: [
        { id: 'penalty_1', name: '[강화 실패!]', description: '3칸 뒤로 이동', note: '쾅! 소리와 함께', quantity: 2, action: 'move_back', actionData: { steps: 3 } },
        { id: 'penalty_2', name: '[빙결 상태이상!]', description: '너무 춥습니다! 다음 턴에 주사위를 굴릴 수 없습니다', quantity: 2, action: 'skip_turn', actionData: { turns: 1 } },
        { id: 'penalty_3', name: '[혼란 상태이상!]', description: '방향 감각을 잃었습니다. 다음 턴에 주사위를 굴린 후 나온 수만큼 뒤로 이동합니다', quantity: 2, action: 'move_back_dice', actionData: {} },
        { id: 'penalty_4', name: '[침묵 상태이상!]', description: '다음 주사위를 던지기 전까지 아무말도 할 수 없습니다', quantity: 2, action: 'mute', actionData: { duration: 'next_roll' } },
        { id: 'penalty_5', name: '[스킬 봉인]', description: '다음 턴까지 아... 또는 이제... 같은 특정 감탄사/단어를 사용하면 안됩니다', note: '어길시 고삼차 / 기능여부 확인', quantity: 2, action: 'skill_seal', actionData: { duration: 'next_turn' } },
        { id: 'penalty_6', name: '[답답형 모드]', description: '다음 턴까지 모든 대답을 3글자 이하로만 해야 합니다', quantity: 2, action: 'speech_limit', actionData: { duration: 'next_turn', max_length: 3 } },
        { id: 'penalty_7', name: '[금지어 지정!]', description: '상대방 스트리머가 금지어를 1개 지정합니다(게임이 끝날때까지 적용)', note: '어길시 고삼차 / 기능여부 확인', quantity: 2, action: 'forbidden_word', actionData: {} },
        { id: 'penalty_8', name: '[메모]', description: '저는 벌칙 수행 중입니다 라고 적힌 포스트잇을 다음 턴까지 이마에 붙입니다', quantity: 2, action: 'pose_penalty', actionData: { duration: 'next_turn' } },
        { id: 'penalty_9', name: '[10초 스피드!]', description: '특정문장을 10초안에 말해야합니다', note: '성공, 실패에 상관없이 길고 복잡한 문장으로 진행', quantity: 2, action: 'reverse_speech', actionData: { time: 10 } },
        { id: 'penalty_10', name: '[퀴즈?]', description: '매우 어려운 문제 정답에 도전 합니다', note: '성공, 실패와 상관없이 객관식 수학문제로 진행', quantity: 2, action: 'quiz_penalty', actionData: { type: 'math' } },
        { id: 'penalty_11', name: '[기억력 테스트]', description: '본인이 맨 처음 굴린 주사위 숫자를 5초 안에 기억해서 말해야 합니다', quantity: 2, action: 'dice_guess', actionData: { time: 5 } },
        { id: 'penalty_12', name: '[던파 N행시]', description: '20주년 4행시 또는 2X로 2행시를 즉석에서 지어야 합니다', quantity: 2, action: 'acrostic_poem', actionData: { keywords: ['20주년', '2X년'] } },
        { id: 'penalty_13', name: '[초고속 TMI]', description: '10초 안에 오늘 아침에 일어나서 여기 오기까지 한 일을 TMI로 설명해야 합니다', note: 'TMI로 설명해야 합니다', quantity: 2, action: 'tmi_speech', actionData: { time: 10 } }
      ],
      special: [
        { id: 'special_1', name: '심연의틈', description: '심연의 틈이 열립니다! 원하는 칸 1곳을 선택해 즉시 이동합니다! (각 모서리 제외)', quantity: 1, location: '', action: 'teleport_choice', actionData: {} },
        { id: 'special_2', name: '운명의 주사위', description: '주사위를 던집니다 1~2 벌칙카드 3~4 미션카드 5 황금카드 6 황금카드 2개 발동', quantity: 1, location: '', action: 'dice_fate', actionData: {} },
        { id: 'special_3', name: '신비한 행운', description: '세리아의 신비한 행운! 즉시 황금 카드를 2번 연속으로 발동합니다!', quantity: 1, location: '모서리', action: 'draw_golden_card', actionData: { count: 2 } },
        { id: 'special_4', name: '단진의 랜덤 항아리', description: '[대박]: 스트리머가 원하는 경품을 최종 경품풀에 추가합니다!<br><br>[쪽박]: 황금 카드 효과를 1회 발동합니다!<br><br>[꽝]: 스트리머 벌칙이 발동합니다', quantity: 1, note: '원하는 경품의 경우 남은 경품 내에서 추가', location: '', action: 'fortune_pot', actionData: {} }
      ]
    };
  }

  /**
   * Initialize all decks with cards
   */
  initializeDecks() {
    // Build decks based on card definitions
    for (const [deckType, cards] of Object.entries(this.cardDefinitions)) {
      this.decks[deckType] = [];
      
      cards.forEach(cardDef => {
        // Add multiple copies based on quantity
        for (let i = 0; i < cardDef.quantity; i++) {
          this.decks[deckType].push({
            ...cardDef,
            uniqueId: `${cardDef.id}_${i}` // Unique ID for each copy
          });
        }
      });
      
      // Shuffle the deck
      this.shuffleDeck(deckType);
    }
    
    console.log('Card decks initialized:', {
      golden: this.decks.golden.length,
      mission: this.decks.mission.length,
      penalty: this.decks.penalty.length,
      special: this.decks.special.length
    });
  }

  /**
   * Shuffle a deck using Fisher-Yates algorithm
   * @param {string} deckType - Type of deck to shuffle
   */
  shuffleDeck(deckType) {
    const deck = this.decks[deckType];
    
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    
    console.log(`${deckType} deck shuffled`);
  }

  /**
   * Draw a card from the specified deck
   * @param {string} deckType - Type of deck to draw from
   * @returns {Object|null} Drawn card or null if deck is empty
   */
  drawCard(deckType) {
    const deck = this.decks[deckType];
    
    // If deck is empty, reshuffle with all cards
    if (deck.length === 0) {
      console.log(`${deckType} deck is empty, reshuffling...`);
      this.reshuffleDeck(deckType);
    }
    
    // Draw from top of deck
    const card = deck.pop();
    
    if (card) {
      // Track draw count for this card ID
      if (!this.cardDrawCount[card.id]) {
        this.cardDrawCount[card.id] = 0;
      }
      this.cardDrawCount[card.id]++;
      
      // Assign draw number (e.g., "1/7", "2/7")
      const currentDraw = this.cardDrawCount[card.id];
      const totalCopies = card.quantity;
      card.drawNumber = `${currentDraw}/${totalCopies}`;
      
      this.drawnCards[deckType].push(card);
      console.log(`Drew card: ${card.name} ${card.drawNumber} (${deck.length} cards remaining)`);
    }
    
    return card;
  }

  /**
   * Reshuffle deck with all cards
   * @param {string} deckType - Type of deck to reshuffle
   */
  reshuffleDeck(deckType) {
    // Reset deck with all cards
    this.decks[deckType] = [];
    const cards = this.cardDefinitions[deckType];
    
    cards.forEach(cardDef => {
      for (let i = 0; i < cardDef.quantity; i++) {
        this.decks[deckType].push({
          ...cardDef,
          uniqueId: `${cardDef.id}_${i}`
        });
      }
    });
    
    // Shuffle
    this.shuffleDeck(deckType);
    
    // Clear drawn cards history
    this.drawnCards[deckType] = [];
  }

  /**
   * Get remaining cards in deck
   * @param {string} deckType - Type of deck
   * @returns {number} Number of remaining cards
   */
  getRemainingCards(deckType) {
    return this.decks[deckType].length;
  }

  /**
   * Get all drawn cards
   * @param {string} deckType - Type of deck
   * @returns {Array} Array of drawn cards
   */
  getDrawnCards(deckType) {
    return this.drawnCards[deckType];
  }

  /**
   * Peek at top card without drawing
   * @param {string} deckType - Type of deck
   * @returns {Object|null} Top card or null
   */
  peekTopCard(deckType) {
    const deck = this.decks[deckType];
    return deck.length > 0 ? deck[deck.length - 1] : null;
  }

  /**
   * Get available items for selection based on current inventory
   * @param {Object} currentInventory - Current inventory from InventoryManager
   * @returns {Array} Array of available item objects with name and remaining quantity
   */
  getAvailableItems(currentInventory = {}) {
    const availableItems = [];
    
    // Return all items regardless of quantity (no limits)
    for (const [itemName, maxQty] of Object.entries(this.maxQuantities)) {
      const currentQty = currentInventory[itemName] || 0;
      
      availableItems.push({
        name: itemName,
        current: currentQty,
        max: maxQty,
        remaining: 999 // Always show as available
      });
    }
    
    return availableItems;
  }

  /**
   * Get maximum quantity for an item
   * @param {string} itemName - Name of the item
   * @returns {number} Maximum quantity or 0 if not found
   */
  getMaxQuantity(itemName) {
    return this.maxQuantities[itemName] || 0;
  }

  /**
   * Check if item can be added to inventory
   * @param {string} itemName - Name of the item
   * @param {number} currentQty - Current quantity in inventory
   * @param {number} addQty - Quantity to add
   * @returns {boolean} True if can be added
   */
  canAddItem(itemName, currentQty, addQty = 1) {
    // Always allow adding items (no quantity limits)
    return this.maxQuantities.hasOwnProperty(itemName);
  }

  /**
   * Generate a unique random number for a card (1-9999)
   * @returns {number} Unique random number
   */
  generateUniqueCardNumber() {
    let number;
    let attempts = 0;
    const maxAttempts = 10000;
    
    do {
      number = Math.floor(Math.random() * 9999) + 1;
      attempts++;
      
      if (attempts >= maxAttempts) {
        // If we've tried too many times, reset the used numbers
        console.warn('Resetting used card numbers due to exhaustion');
        this.usedNumbers.clear();
      }
    } while (this.usedNumbers.has(number) && attempts < maxAttempts);
    
    this.usedNumbers.add(number);
    return number;
  }

  /**
   * Reset all used card numbers (for new game)
   */
  resetCardNumbers() {
    this.usedNumbers.clear();
    console.log('Card numbers reset');
  }

  /**
   * Reset draw count for all cards (for new game)
   */
  resetDrawCount() {
    this.cardDrawCount = {};
    console.log('Card draw count reset');
  }

  // ============================================================================
  // STATE PERSISTENCE METHODS
  // ============================================================================

  /**
   * Save deck states to localStorage
   */
  saveDeckStates() {
    try {
      const deckStates = {
        drawnCards: this.drawnCards,
        cardDrawCount: this.cardDrawCount,
        usedNumbers: Array.from(this.usedNumbers),
        decks: {}
      };
      
      // Save remaining cards in each deck (just the IDs)
      for (const [deckType, cards] of Object.entries(this.decks)) {
        deckStates.decks[deckType] = cards.map(c => c.uniqueId);
      }
      
      localStorage.setItem('dnf-card-decks', JSON.stringify(deckStates));
      console.log('💾 Card decks auto-saved');
    } catch (error) {
      console.warn('Failed to save deck states:', error);
    }
  }

  /**
   * Load deck states from localStorage
   * @returns {boolean} True if loaded successfully
   */
  loadDeckStates() {
    try {
      const saved = localStorage.getItem('dnf-card-decks');
      if (!saved) return false;
      
      const deckStates = JSON.parse(saved);
      
      // Restore drawn cards and draw count
      this.drawnCards = deckStates.drawnCards || { golden: [], mission: [], penalty: [], special: [] };
      this.cardDrawCount = deckStates.cardDrawCount || {};
      this.usedNumbers = new Set(deckStates.usedNumbers || []);
      
      // Restore remaining cards in each deck
      for (const [deckType, cardIds] of Object.entries(deckStates.decks)) {
        this.decks[deckType] = cardIds
          .map(uniqueId => this.findCardByUniqueId(deckType, uniqueId))
          .filter(c => c !== null);
      }
      
      console.log('📂 Card decks loaded:', {
        golden: this.decks.golden.length,
        mission: this.decks.mission.length,
        penalty: this.decks.penalty.length,
        special: this.decks.special.length
      });
      
      return true;
    } catch (error) {
      console.warn('Failed to load deck states:', error);
      return false;
    }
  }

  /**
   * Find card by unique ID in card definitions
   * @param {string} deckType - Type of deck
   * @param {string} uniqueId - Unique card ID
   * @returns {Object|null} Card object or null
   */
  findCardByUniqueId(deckType, uniqueId) {
    const cards = this.cardDefinitions[deckType];
    if (!cards) return null;
    
    // Parse uniqueId (format: "cardId_copyNumber")
    const [cardId, copyNum] = uniqueId.split('_');
    
    // Find card definition
    const cardDef = cards.find(c => c.id === cardId);
    if (!cardDef) return null;
    
    // Return card with unique ID
    return {
      ...cardDef,
      uniqueId: uniqueId
    };
  }

  /**
   * Clear saved deck states from localStorage
   */
  clearSavedDeckStates() {
    try {
      localStorage.removeItem('dnf-card-decks');
      console.log('🗑️ Saved card decks cleared');
    } catch (error) {
      console.warn('Failed to clear saved deck states:', error);
    }
  }
}

// Make CardDeckManager available globally
window.CardDeckManager = CardDeckManager;
