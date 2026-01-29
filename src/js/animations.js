/**
 * ADHD Task Helper - Animation Utilities
 * Celebration effects and transitions
 */

// Confetti colors matching our palette
const confettiColors = [
  '#66BB6A', // Success green
  '#FFB84D', // Accent warm
  '#5B8FB9', // Primary blue
  '#FF6B4A', // Coral
  '#8B5CF6', // Lavender
  '#3AAFA9', // Teal
  '#FFC21A', // Bright yellow
];

/**
 * Create confetti burst effect
 */
export function triggerConfetti(container, options = {}) {
  const {
    particleCount = 30,
    spread = 120,
    duration = 800,
    origin = { x: 0.5, y: 0.5 }
  } = options;

  const containerRect = container.getBoundingClientRect();

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    particle.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];

    // Start position (center)
    const startX = origin.x * 100;
    const startY = origin.y * 100;

    // Random angle and distance
    const angle = (Math.random() * spread - spread / 2) * (Math.PI / 180);
    const distance = 50 + Math.random() * 100;

    // End position
    const endX = startX + Math.cos(angle) * distance;
    const endY = startY + Math.sin(angle) * distance + 50; // Gravity effect

    // Random rotation
    const rotation = Math.random() * 720;

    // Set CSS variables for animation
    particle.style.setProperty('--start-x', `${startX}%`);
    particle.style.setProperty('--start-y', `${startY}%`);
    particle.style.setProperty('--end-x', `${endX}%`);
    particle.style.setProperty('--end-y', `${endY}%`);

    // Random size variation
    const size = 8 + Math.random() * 8;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Random shape
    if (Math.random() > 0.5) {
      particle.style.borderRadius = '50%';
    }

    // Random animation duration
    particle.style.animationDuration = `${duration + Math.random() * 300}ms`;
    particle.style.animationDelay = `${Math.random() * 100}ms`;

    container.appendChild(particle);

    // Remove after animation
    setTimeout(() => {
      particle.remove();
    }, duration + 500);
  }
}

/**
 * Create celebration burst (larger, more particles)
 */
export function triggerCelebration(container) {
  // Multiple bursts from different origins
  triggerConfetti(container, { particleCount: 40, origin: { x: 0.5, y: 0.3 } });

  setTimeout(() => {
    triggerConfetti(container, { particleCount: 25, origin: { x: 0.3, y: 0.5 } });
    triggerConfetti(container, { particleCount: 25, origin: { x: 0.7, y: 0.5 } });
  }, 200);

  setTimeout(() => {
    triggerConfetti(container, { particleCount: 30, origin: { x: 0.5, y: 0.6 } });
  }, 400);
}

/**
 * Show micro-celebration overlay
 */
export function showMicroCelebration(message = 'Amazing!') {
  const overlay = document.getElementById('celebration-overlay');
  const messageEl = document.getElementById('celebration-message');
  const confettiContainer = document.getElementById('confetti-container');

  if (!overlay) return Promise.resolve();

  // Set message
  if (messageEl) {
    messageEl.textContent = message;
  }

  // Show overlay
  overlay.classList.remove('is-hidden');

  // Trigger confetti
  if (confettiContainer) {
    triggerConfetti(confettiContainer, { particleCount: 25 });
  }

  // Play sound (if enabled)
  playSound('complete');

  // Hide after delay
  return new Promise(resolve => {
    setTimeout(() => {
      overlay.classList.add('is-hidden');
      resolve();
    }, 1200);
  });
}

/**
 * Show re-entry toast
 */
export function showReentryToast(message = 'Welcome back!') {
  const toast = document.getElementById('reentry-toast');
  if (!toast) return;

  const textEl = toast.querySelector('.reentry-toast__text');
  if (textEl) {
    textEl.textContent = message;
  }

  toast.classList.remove('is-hidden');
  toast.classList.add('is-visible');

  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => {
      toast.classList.add('is-hidden');
    }, 300);
  }, 2000);
}

/**
 * Animate progress bar
 */
export function animateProgressBar(element, fromPercent, toPercent) {
  if (!element) return;

  element.style.setProperty('--progress-from', `${fromPercent}%`);
  element.style.setProperty('--progress-to', `${toPercent}%`);
  element.style.width = `${toPercent}%`;
}

/**
 * Add task complete animation to card
 */
export function animateTaskComplete(cardElement) {
  if (!cardElement) return;

  cardElement.classList.add('completing');

  setTimeout(() => {
    cardElement.classList.remove('completing');
    cardElement.classList.add('is-complete');
  }, 400);
}

/**
 * Stagger children animation
 */
export function staggerChildren(container) {
  if (!container) return;
  container.classList.add('stagger-children');
}

/**
 * Play sound effect
 */
let audioContext = null;

export function playSound(type = 'complete') {
  // Check if sound is enabled in settings
  try {
    const state = JSON.parse(localStorage.getItem('task-helper-state'));
    if (state?.settings?.soundEnabled === false) return;
  } catch (e) {
    // If can't read settings, play anyway
  }

  // Simple synthesized sounds using Web Audio API
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.log('Web Audio not supported');
      return;
    }
  }

  // Resume context if suspended (iOS requirement)
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  const sounds = {
    complete: () => playChime([523, 659, 784], 0.15), // C5, E5, G5
    reward: () => playChime([392, 494, 587, 784], 0.2), // G4, B4, D5, G5
    click: () => playClick(),
  };

  const soundFn = sounds[type];
  if (soundFn) {
    try {
      soundFn();
    } catch (e) {
      console.log('Error playing sound:', e);
    }
  }
}

function playChime(frequencies, noteDuration) {
  frequencies.forEach((freq, i) => {
    setTimeout(() => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'sine';
      oscillator.frequency.value = freq;

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + noteDuration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + noteDuration);
    }, i * 100);
  });
}

function playClick() {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.type = 'sine';
  oscillator.frequency.value = 800;

  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.05);
}

/**
 * Trigger haptic feedback (if available)
 */
export function triggerHaptic(type = 'light') {
  if ('vibrate' in navigator) {
    const patterns = {
      light: [10],
      medium: [20],
      heavy: [30],
      success: [10, 50, 20],
    };
    navigator.vibrate(patterns[type] || patterns.light);
  }
}
