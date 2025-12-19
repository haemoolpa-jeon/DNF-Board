/**
 * AnimationController
 * Manages complex animations and visual effects for the game
 */
class AnimationController {
  constructor() {
    // Animation configuration from config
    this.timings = {
      cardFlip: 800,
      vortex: 1000,
      potShuffle: 2000,
      flash: 500
    };
  }

  /**
   * Utility method to create a delay promise
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise<void>}
   */
  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Promise wrapper for CSS animation completion
   * @param {HTMLElement} element - Element to animate
   * @param {string} animationName - CSS animation class name
   * @returns {Promise<void>}
   */
  async waitForAnimation(element, animationName) {
    return new Promise(resolve => {
      const handleAnimationEnd = () => {
        element.removeEventListener('animationend', handleAnimationEnd);
        element.classList.remove(animationName);
        resolve();
      };
      
      element.addEventListener('animationend', handleAnimationEnd);
      element.classList.add(animationName);
    });
  }

  /**
   * Promise wrapper for CSS transition completion
   * @param {HTMLElement} element - Element with transition
   * @returns {Promise<void>}
   */
  async waitForTransition(element) {
    return new Promise(resolve => {
      const handleTransitionEnd = () => {
        element.removeEventListener('transitionend', handleTransitionEnd);
        resolve();
      };
      
      element.addEventListener('transitionend', handleTransitionEnd);
    });
  }

  /**
   * Animate card flip with 3D transform
   * @param {HTMLElement} element - Card element to flip
   * @returns {Promise<void>}
   */
  async animateCardFlip(element) {
    element.classList.add('card-flip');
    await this.delay(this.timings.cardFlip);
    element.classList.remove('card-flip');
  }

  /**
   * Animate card glow effect
   * @param {HTMLElement} element - Card element to glow
   * @returns {Promise<void>}
   */
  async animateCardGlow(element) {
    element.classList.add('card-glow');
    await this.delay(1000);
    element.classList.remove('card-glow');
  }

  /**
   * Animate vortex effect with spiral animation
   * @param {HTMLElement} element - Container element for vortex
   * @param {string} type - Vortex type ('abyss' or 'reset')
   * @returns {Promise<void>}
   */
  async animateVortex(element, type = 'abyss') {
    // Create vortex element
    const vortex = document.createElement('div');
    vortex.className = `vortex vortex-${type}`;
    element.appendChild(vortex);

    // Wait for animation to complete
    await this.delay(this.timings.vortex);

    // Remove vortex element
    vortex.remove();
  }

  /**
   * Animate pot shuffling with position swapping
   * @param {Array<HTMLElement>} elements - Array of pot elements to shuffle
   * @returns {Promise<void>}
   */
  async animatePotShuffle(elements) {
    // Add shuffle animation class to all pots
    elements.forEach(pot => {
      pot.classList.add('pot-shuffle');
    });

    // Wait for shuffle animation to complete
    await this.delay(this.timings.potShuffle);

    // Remove animation class
    elements.forEach(pot => {
      pot.classList.remove('pot-shuffle');
    });
  }

  /**
   * Animate pot breaking with shatter effect
   * @param {HTMLElement} element - Pot element to break
   * @returns {Promise<void>}
   */
  async animatePotBreak(element) {
    element.classList.add('pot-break');
    await this.delay(500);
    element.classList.remove('pot-break');
  }

  /**
   * Animate full-screen flash effect
   * @param {string} color - Flash color ('red' or 'gold')
   * @returns {Promise<void>}
   */
  async animateScreenFlash(color = 'red') {
    // Create flash overlay
    const flash = document.createElement('div');
    flash.className = `screen-flash screen-flash-${color}`;
    
    // Add flash to board container instead of body
    const boardContainer = document.querySelector('.board-container');
    if (boardContainer) {
      boardContainer.appendChild(flash);
    } else {
      document.body.appendChild(flash);
    }

    // Wait for flash animation to complete
    await this.delay(this.timings.flash);

    // Remove flash element
    flash.remove();
  }

  /**
   * Animate fireworks with particle effects
   * @param {HTMLElement} container - Container element for fireworks
   * @returns {Promise<void>}
   */
  async animateFireworks(container) {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    const particleCount = 50;
    const burstCount = 5;

    for (let burst = 0; burst < burstCount; burst++) {
      // Create a burst of particles
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random position in container
        const startX = Math.random() * container.offsetWidth;
        const startY = Math.random() * container.offsetHeight;
        particle.style.left = `${startX}px`;
        particle.style.top = `${startY}px`;
        
        // Random direction
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 50 + Math.random() * 100;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        particle.style.setProperty('--x', `${x}px`);
        particle.style.setProperty('--y', `${y}px`);
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => particle.remove(), 1000);
      }
      
      // Wait before next burst
      await this.delay(300);
    }
  }
}
