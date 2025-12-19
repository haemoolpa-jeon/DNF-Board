/**
 * AudioManager - Handles audio playback
 * Manages sound effects and background music
 */

class AudioManager {
  constructor(audioConfig) {
    this.config = audioConfig;
    this.sounds = {};
    this.music = {};
    this.volume = audioConfig.defaultVolume || 0.7;
    this.muted = audioConfig.defaultMuted || false;
    this.initialized = false;
  }

  /**
   * Preload audio files
   * @param {Object} audioFiles - Object containing audio file paths
   * @returns {Promise<void>} Resolves when all audio is loaded
   */
  async preloadAudio(audioFiles) {
    try {
      // Preload sound effects
      if (audioFiles.sfx) {
        for (const [key, path] of Object.entries(audioFiles.sfx)) {
          this.sounds[key] = new Audio(path);
          this.sounds[key].volume = this.volume;
          this.sounds[key].preload = 'auto';
        }
      }

      // Preload music
      if (audioFiles.music) {
        for (const [key, path] of Object.entries(audioFiles.music)) {
          this.music[key] = new Audio(path);
          this.music[key].volume = this.volume;
          this.music[key].preload = 'auto';
        }
      }

      this.initialized = true;
      console.log('Audio preloaded successfully');
    } catch (error) {
      console.error('Error preloading audio:', error);
    }
  }

  /**
   * Play a sound effect
   * @param {string} soundId - Sound identifier
   */
  playSound(soundId) {
    if (this.muted) return;

    const sound = this.sounds[soundId];
    if (sound) {
      try {
        // Clone the audio to allow overlapping sounds
        const soundClone = sound.cloneNode();
        soundClone.volume = this.volume;
        soundClone.play().catch(err => {
          console.warn(`Failed to play sound ${soundId}:`, err);
        });
      } catch (error) {
        console.warn(`Error playing sound ${soundId}:`, error);
      }
    } else {
      console.warn(`Sound ${soundId} not found`);
    }
  }

  /**
   * Play movement sound effect
   */
  playMovementSound() {
    this.playSound('movement');
  }

  /**
   * Play Golden Card sound effect
   */
  playGoldenCardSound() {
    this.playSound('goldenCard');
  }

  /**
   * Play penalty sound effect
   */
  playPenaltySound() {
    this.playSound('penalty');
  }

  /**
   * Play pot shuffle sound effect
   */
  playPotShuffleSound() {
    this.playSound('potShuffle');
  }

  /**
   * Play pot breaking sound effect
   */
  playPotBreakSound() {
    this.playSound('potBreak');
  }

  /**
   * Play pot result sound effect (1st, 2nd, or 3rd place)
   * @param {number} rank - Rank (1, 2, or 3)
   */
  playPotResultSound(rank = 1) {
    const soundMap = {
      1: 'potResult1st',
      2: 'potResult2nd',
      3: 'potResult3rd'
    };
    this.playSound(soundMap[rank] || 'potResult1st');
  }

  /**
   * Play teleportation sound effect
   */
  playTeleportSound() {
    this.playSound('teleport');
  }

  /**
   * Play phase shift sound effect
   */
  playPhaseShiftSound() {
    this.playSound('phaseShift');
  }

  /**
   * Play coin revival sound effect
   */
  playCoinRevivalSound() {
    this.playSound('coinRevival');
  }

  /**
   * Play level up sound effect
   */
  playLevelUpSound() {
    this.playSound('levelUp');
  }

  /**
   * Play enhancement success sound effect
   */
  playEnhanceSound() {
    this.playSound('enhance');
  }

  /**
   * Play card-specific sound based on card name
   * @param {string} cardName - Name of the card
   */
  playCardSound(cardName) {
    if (cardName.includes('[위상변화')) {
      this.playSound('cardPhaseShift');
    } else if (cardName.includes('[살의의 파동')) {
      this.playSound('cardKillWave');
    } else if (cardName.includes('[매스텔레포트')) {
      this.playSound('cardMassTeleport');
    } else if (cardName.includes('[+13 강화 성공')) {
      this.playSound('enhance');
    } else if (cardName.includes('[신의 가호')) {
      this.playSound('coinRevival');
    } else {
      // Default golden card sound
      this.playGoldenCardSound();
    }
  }

  /**
   * Play move card sound (phase shift)
   */
  playMoveCardSound() {
    this.playSound('phaseShift');
  }

  /**
   * Play background music
   * @param {string} musicId - Music identifier
   * @param {boolean} loop - Whether to loop the music
   */
  playMusic(musicId, loop = true) {
    if (this.muted) return;

    const music = this.music[musicId];
    if (music) {
      try {
        music.loop = loop;
        music.volume = this.volume;
        music.play().catch(err => {
          console.warn(`Failed to play music ${musicId}:`, err);
        });
      } catch (error) {
        console.warn(`Error playing music ${musicId}:`, error);
      }
    } else {
      console.warn(`Music ${musicId} not found`);
    }
  }

  /**
   * Play victory music
   */
  playVictoryMusic() {
    this.playMusic('victory', false);
  }

  /**
   * Stop all music
   */
  stopMusic() {
    Object.values(this.music).forEach(music => {
      music.pause();
      music.currentTime = 0;
    });
  }

  /**
   * Set volume for all audio
   * @param {number} volume - Volume level (0-1)
   */
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    
    // Update all sound volumes
    Object.values(this.sounds).forEach(sound => {
      sound.volume = this.volume;
    });
    
    // Update all music volumes
    Object.values(this.music).forEach(music => {
      music.volume = this.volume;
    });
  }

  /**
   * Set muted state
   * @param {boolean} muted - Whether audio should be muted
   */
  setMuted(muted) {
    this.muted = muted;
    
    if (muted) {
      this.stopMusic();
    }
  }

  /**
   * Get current volume
   * @returns {number} Current volume (0-1)
   */
  getVolume() {
    return this.volume;
  }

  /**
   * Get muted state
   * @returns {boolean} Whether audio is muted
   */
  isMuted() {
    return this.muted;
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AudioManager;
}

console.log('AudioManager.js loaded');
