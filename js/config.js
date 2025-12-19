/**
 * Configuration file for Dungeon Fighter Board Game
 * Contains board layout, tile positions, animation timings, and audio paths
 */

const BOARD_CONFIG = {
  // Board dimensions - rectangular border with 24 tiles
  size: 7,
  totalTiles: 24,
  lapsToWin: 3,
  
  // Special tile positions (corners)
  specialTiles: {
    danjin: 0,      // Top-left corner (start)
    abyss: 6,       // Top-right corner
    diceFate: 12,   // Bottom-right corner (Dice Fate)
    luck: 18        // Bottom-left corner
  },
  
  // Tile type distribution across the board (24 tiles total)
  tileTypes: {
    golden: [3, 9, 15, 21],
    mission: [1, 2, 5, 8, 11, 14, 17, 20], // Replaced monster tiles with mission tiles
    penalty: [4, 10, 16, 22],
    move: [
      { position: 7, steps: 3, direction: 'forward' },
      { position: 13, steps: 2, direction: 'backward' },
      { position: 19, steps: 2, direction: 'forward' },
      { position: 23, steps: 2, direction: 'backward' }
    ]
  },
  
  // Standard tiles (monsters/bosses) - COMMENTED OUT - Not used in this game
  // standardTiles: [1, 8],
  standardTiles: [],
  
  // Animation timings (milliseconds)
  animations: {
    movementDelay: 400,        // Time per tile during movement
    cardFlipDuration: 800,     // Golden card flip animation
    flashDuration: 500,        // Screen flash effect
    vortexDuration: 1000,      // Vortex/teleport animation
    potShuffleDuration: 2000,  // Pot shuffling animation
    fadeInDuration: 300,       // Pop-up fade in
    fadeOutDuration: 300       // Pop-up fade out
  },
  
  // Player configuration
  players: [
    {
      id: 1,
      name: 'Player 1',
      color: '#FF6B6B',
      photo: 'assets/images/players/player1.png',  // Player face photo (optional)
      startPosition: -1,  // Start outside board, roll 1 to reach tile 0
      startLap: 1
    },
    {
      id: 2,
      name: 'Player 2',
      color: '#4ECDC4',
      photo: 'assets/images/players/player2.png',  // Player face photo (optional)
      startPosition: -1,  // Start outside board, roll 1 to reach tile 0
      startLap: 1
    }
  ]
};

const AUDIO_CONFIG = {
  // Sound effects
  sfx: {
    movement: 'assets/audio/결투장 달빛주점 캐릭터 달리기/run_floor_01.wav',
    goldenCard: 'assets/audio/에픽빔/epic_ui_1st.wav',
    penalty: 'assets/audio/살의의 파동 시전사운드/kill_wave_loop.wav',
    potShuffle: 'assets/audio/봉인된자물쇠_이달의 아이템/seal_lock_item_03.wav',
    potBreak: 'assets/audio/항아리개봉/system_ui_danjin_gamble_jar_shatter.wav',
    potResult1st: 'assets/audio/항아리결과/system_ui_danjin_gamble_jar_result_1st.wav',
    potResult2nd: 'assets/audio/항아리결과/system_ui_danjin_gamble_jar_result_2nd.wav',
    potResult3rd: 'assets/audio/항아리결과/system_ui_danjin_gamble_jar_result_3rd.wav',
    teleport: 'assets/audio/매스텔레포트 시전사운드/massteleport_cast.wav',
    phaseShift: 'assets/audio/위상변화 시전사운드/phase_shift.wav',
    coinRevival: 'assets/audio/코인부활사운드/coin_in.wav',
    levelUp: 'assets/audio/코인부활사운드/levUp.wav',
    enhance: 'assets/audio/강화성공/strengthen_success_new.wav',
    // Card-specific sounds
    cardPhaseShift: 'assets/audio/위상변화 시전사운드/phase_shift.wav',
    cardKillWave: 'assets/audio/살의의 파동 시전사운드/kill_wave_loop.wav',
    cardMassTeleport: 'assets/audio/매스텔레포트 시전사운드/massteleport_cast.wav'
  },
  
  // Background music
  music: {
    victory: 'assets/audio/music/clear-bgm.mp3'
  },
  
  // Default audio settings
  defaultVolume: 0.7,
  defaultMuted: false
};

const TILE_IMAGES = {
  // Monster/boss tiles
  standard: 'assets/images/tiles/monsters/default-monster.png',
  
  // Special tiles
  golden: 'assets/images/tiles/special/golden-card.png',
  mission: 'assets/images/tiles/special/mission.png',
  penalty: 'assets/images/tiles/special/penalty.png',
  moveForward: 'assets/images/tiles/special/move-forward.png',
  moveBackward: 'assets/images/tiles/special/move-backward.png',
  
  // Corner tiles
  danjin: 'assets/images/tiles/special/danjin-pot.png',
  abyss: 'assets/images/tiles/special/abyss.png',
  reset: 'assets/images/tiles/special/reset.png',
  luck: 'assets/images/tiles/special/luck.png',
  
  // Player pieces
  player1: 'assets/images/players/player1.png',
  player2: 'assets/images/players/player2.png',
  
  // Event images
  pot: 'assets/images/events/pot.png',
  card: 'assets/images/events/golden-card.png',
  hammer: 'assets/images/events/hammer.png'
};

const MISSION_TEXTS = {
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
};

const PENALTY_TEXTS = [
  '벌칙 발동! - 다음 턴 한 번 쉬기!',
  '벌칙 발동! - 팔굽혀펴기 10개!',
  '벌칙 발동! - 애교 한 번 부리기!',
  '벌칙 발동! - 노래 한 소절 부르기!'
];

const GOLDEN_CARD_REWARDS = [
  '황금 카드! - 보너스 주사위 한 번 더!',
  '황금 카드! - 다음 벌칙 면제권!',
  '황금 카드! - 원하는 칸으로 이동!',
  '황금 카드! - 상대방 한 칸 뒤로!'
];

const DANJIN_POT_OUTCOMES = {
  bigWin: '스트리머가 원하는 경품을 최종 경품풀에 추가합니다!',
  midWin: '황금 카드 효과를 1회 발동합니다!',
  penalty: '스트리머 벌칙이 발동합니다!'
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    BOARD_CONFIG,
    AUDIO_CONFIG,
    TILE_IMAGES,
    MISSION_TEXTS,
    PENALTY_TEXTS,
    GOLDEN_CARD_REWARDS,
    DANJIN_POT_OUTCOMES
  };
}


/**
 * View Configuration
 * Settings for admin/player view separation
 */
const VIEW_CONFIG = {
  // Default view mode when no URL parameter is provided
  defaultView: 'admin',
  
  // Enable/disable view indicator badge
  viewIndicatorEnabled: true,
  
  // Synchronization settings
  syncInterval: 500, // Milliseconds between state checks in player view
  syncStorageKey: 'dungeon-fighter-game-state'
};

console.log('config.js loaded with VIEW_CONFIG');
