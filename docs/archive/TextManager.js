/**
 * TextManager - Manages game text content from external JSON file
 * Allows easy editing of missions, penalties, and UI text without touching code
 */

class TextManager {
  constructor() {
    this.texts = null;
    
    // Track recently used items to prevent consecutive duplicates
    this.recentlyUsed = {
      mission: null,
      penalty: null,
      goldenCard: null
    };
    this.isLoaded = false;
  }

  /**
   * Load text data from JSON file
   * @param {string} filePath - Path to JSON file
   * @returns {Promise<void>}
   */
  async loadTexts(filePath = 'data/game-texts.json') {
    try {
      const response = await fetch(filePath);
      
      if (!response.ok) {
        throw new Error(`Failed to load texts: ${response.statusText}`);
      }
      
      this.texts = await response.json();
      this.isLoaded = true;
      console.log('Game texts loaded successfully');
      
      return this.texts;
    } catch (error) {
      console.error('Error loading game texts:', error);
      
      // Fallback to default texts if file loading fails
      this.loadDefaultTexts();
      
      throw error;
    }
  }

  /**
   * Load default texts as fallback
   */
  loadDefaultTexts() {
    console.warn('Using default fallback texts');
    
    this.texts = {
      missions: {
        audience: [
          '관객과 함께 미션! - 관객 중 한 명과 가위바위보!',
          '관객과 함께 미션! - 관객에게 노래 한 곡 불러주기!',
          '관객과 함께 미션! - 관객과 함께 춤추기!'
        ],
        solo: [
          '나 혼자 미션! - 10초 동안 플랭크 자세 유지하기!',
          '나 혼자 미션! - 혀 꼬이는 말 3번 빠르게 말하기!',
          '나 혼자 미션! - 눈 감고 코 만지기 5번 성공!'
        ]
      },
      penalties: [
        '벌칙 발동! - 다음 턴 한 번 쉬기!',
        '벌칙 발동! - 팔굽혀펴기 10개!',
        '벌칙 발동! - 애교 한 번 부리기!',
        '벌칙 발동! - 노래 한 소절 부르기!'
      ],
      goldenCards: [
        '황금 카드! - 보너스 주사위 한 번 더!',
        '황금 카드! - 다음 벌칙 면제권!',
        '황금 카드! - 원하는 칸으로 이동!',
        '황금 카드! - 상대방 한 칸 뒤로!'
      ],
      danjinPot: {
        bigWin: '스트리머가 원하는 경품을 최종 경품풀에 추가합니다!',
        midWin: '황금 카드 효과를 1회 발동합니다!',
        penalty: '스트리머 벌칙이 발동합니다!'
      },
      ui: {
        missionTitle: '🎯 미션 발동! 🎯',
        missionSuccess: '성공 ✓',
        missionFailure: '실패 ✗',
        missionFailedMessage: '미션 실패! 이전 위치로 돌아갑니다!',
        penaltyTitle: '⚠️ 벌칙 발동! ⚠️',
        goldenCardTitle: '✨ 황금 카드! ✨',
        danjinTitle: '🎲 단진의 항아리! 🎲',
        danjinInstruction: '항아리를 선택하세요!',
        danjinResultTitle: '🎲 결과! 🎲',
        moveTitle: '🎲 이동 타일! 🎲',
        moveForward: '칸 앞으로!',
        moveBackward: '칸 뒤로!',
        confirmButton: '확인',
        continueButton: '계속',
        resetConfirm: '게임을 초기화하시겠습니까? 모든 진행 상황이 사라집니다.',
        undoError: '되돌릴 이동이 없습니다',
        gameOver: '게임 종료!',
        playerWins: '플레이어 {player} 승리!'
      }
    };
    
    this.isLoaded = true;
  }

  /**
   * Get a random mission text
   * @param {string} type - Mission type ('audience' or 'solo')
   * @returns {string} Random mission text
   */
  getRandomMission(type = null) {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return 'Mission text not available';
    }

    // Randomly select type if not specified
    if (!type) {
      type = Math.random() < 0.5 ? 'audience' : 'solo';
    }

    const missions = this.texts.missions[type];
    if (!missions || missions.length === 0) {
      return `${type} mission not found`;
    }

    // If only one mission, return it
    if (missions.length === 1) {
      return missions[0];
    }

    // Select random mission, avoiding the last one if possible
    let selectedMission;
    let attempts = 0;
    const maxAttempts = 10;
    
    do {
      selectedMission = missions[Math.floor(Math.random() * missions.length)];
      attempts++;
    } while (selectedMission === this.recentlyUsed.mission && attempts < maxAttempts);
    
    this.recentlyUsed.mission = selectedMission;
    return selectedMission;
  }

  /**
   * Get a random penalty text
   * @returns {string} Random penalty text
   */
  getRandomPenalty() {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return 'Penalty text not available';
    }

    const penalties = this.texts.penalties;
    if (!penalties || penalties.length === 0) {
      return 'Penalty not found';
    }

    // If only one penalty, return it
    if (penalties.length === 1) {
      return penalties[0];
    }

    // Select random penalty, avoiding the last one if possible
    let selectedPenalty;
    let attempts = 0;
    const maxAttempts = 10;
    
    do {
      selectedPenalty = penalties[Math.floor(Math.random() * penalties.length)];
      attempts++;
    } while (selectedPenalty === this.recentlyUsed.penalty && attempts < maxAttempts);
    
    this.recentlyUsed.penalty = selectedPenalty;
    return selectedPenalty;
  }

  /**
   * Get a random golden card text
   * @returns {string} Random golden card text
   */
  getRandomGoldenCard() {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return 'Golden card text not available';
    }

    const goldenCards = this.texts.goldenCards;
    if (!goldenCards || goldenCards.length === 0) {
      return 'Golden card not found';
    }

    // If only one golden card, return it
    if (goldenCards.length === 1) {
      return goldenCards[0];
    }

    // Select random golden card, avoiding the last one if possible
    let selectedCard;
    let attempts = 0;
    const maxAttempts = 10;
    
    do {
      selectedCard = goldenCards[Math.floor(Math.random() * goldenCards.length)];
      attempts++;
    } while (selectedCard === this.recentlyUsed.goldenCard && attempts < maxAttempts);
    
    this.recentlyUsed.goldenCard = selectedCard;
    return selectedCard;
  }

  /**
   * Get Danjin pot outcome text
   * @param {string} outcome - Outcome type ('bigWin', 'midWin', 'penalty')
   * @returns {string} Outcome text
   */
  getDanjinPotOutcome(outcome) {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return 'Outcome text not available';
    }

    return this.texts.danjinPot[outcome] || 'Outcome not found';
  }

  /**
   * Get UI text
   * @param {string} key - UI text key
   * @param {Object} replacements - Object with placeholder replacements
   * @returns {string} UI text
   */
  getUIText(key, replacements = {}) {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return key;
    }

    let text = this.texts.ui[key] || key;

    // Replace placeholders like {player} with actual values
    Object.keys(replacements).forEach(placeholder => {
      text = text.replace(`{${placeholder}}`, replacements[placeholder]);
    });

    return text;
  }

  /**
   * Get all missions of a specific type
   * @param {string} type - Mission type ('audience' or 'solo')
   * @returns {Array<string>} Array of mission texts
   */
  getAllMissions(type) {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return [];
    }

    return this.texts.missions[type] || [];
  }

  /**
   * Get all penalties
   * @returns {Array<string>} Array of penalty texts
   */
  getAllPenalties() {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return [];
    }

    return this.texts.penalties || [];
  }

  /**
   * Get all golden cards
   * @returns {Array<string>} Array of golden card texts
   */
  getAllGoldenCards() {
    if (!this.isLoaded) {
      console.warn('Texts not loaded yet');
      return [];
    }

    return this.texts.goldenCards || [];
  }

  /**
   * Check if texts are loaded
   * @returns {boolean} True if texts are loaded
   */
  isReady() {
    return this.isLoaded;
  }

  /**
   * Reload texts from file
   * @param {string} filePath - Path to JSON file
   * @returns {Promise<void>}
   */
  async reload(filePath = 'data/game-texts.json') {
    this.isLoaded = false;
    return this.loadTexts(filePath);
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TextManager;
}

console.log('TextManager.js loaded');
