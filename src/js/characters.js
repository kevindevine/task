/**
 * ADHD Task Helper - Character Companion System
 * SVG character illustrations with emotional states
 */

// Character SVG definitions
// Simple, friendly animal companions
const characters = {
  koala: {
    name: 'Koala',
    emoji: '🐨',
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Round fluffy ears on top (koala-style) -->
        <circle cx="22" cy="28" r="16" fill="#7A8A8B"/>
        <circle cx="22" cy="28" r="9" fill="#95A5A6"/>
        <circle cx="78" cy="28" r="16" fill="#7A8A8B"/>
        <circle cx="78" cy="28" r="9" fill="#95A5A6"/>
        <!-- Big round head (koalas are very round) -->
        <circle cx="50" cy="52" r="36" fill="#7A8A8B"/>
        <!-- Lighter muzzle/cheek patch (koala hallmark) -->
        <ellipse cx="50" cy="58" rx="26" ry="22" fill="#95A5A6"/>
        <!-- Large leathery nose (prominent koala feature) -->
        <ellipse cx="50" cy="56" rx="14" ry="10" fill="#4A4A4A"/>
        <ellipse cx="48" cy="54" rx="4" ry="3" fill="#5A5A5A"/>
        <!-- Big round dark eyes (gentle koala look) -->
        <circle cx="34" cy="46" r="7" fill="#2D2D2D"/>
        <circle cx="66" cy="46" r="7" fill="#2D2D2D"/>
        <circle cx="36" cy="44" r="2.5" fill="#FFFFFF"/>
        <circle cx="68" cy="44" r="2.5" fill="#FFFFFF"/>
        <!-- Soft smile -->
        <path d="M40 70 Q50 76 60 70" stroke="#4A4A4A" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
    `
  },

  cat: {
    name: 'Cat',
    emoji: '🐱',
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Ears -->
        <path d="M20 45 L15 10 L40 35 Z" fill="#FFB366"/>
        <path d="M22 40 L20 18 L35 35 Z" fill="#FFD4A8"/>
        <path d="M80 45 L85 10 L60 35 Z" fill="#FFB366"/>
        <path d="M78 40 L80 18 L65 35 Z" fill="#FFD4A8"/>
        <!-- Head -->
        <ellipse cx="50" cy="55" rx="38" ry="35" fill="#FFB366"/>
        <!-- Face lighter area -->
        <ellipse cx="50" cy="62" rx="22" ry="18" fill="#FFE4C4"/>
        <!-- Nose -->
        <path d="M50 55 L46 60 L54 60 Z" fill="#FF9999"/>
        <!-- Eyes -->
        <ellipse cx="35" cy="48" rx="7" ry="8" fill="#4CAF50"/>
        <ellipse cx="65" cy="48" rx="7" ry="8" fill="#4CAF50"/>
        <ellipse cx="35" cy="48" rx="3" ry="6" fill="#2D2D2D"/>
        <ellipse cx="65" cy="48" rx="3" ry="6" fill="#2D2D2D"/>
        <circle cx="33" cy="46" r="2" fill="#FFFFFF"/>
        <circle cx="63" cy="46" r="2" fill="#FFFFFF"/>
        <!-- Whiskers -->
        <line x1="12" y1="55" x2="30" y2="58" stroke="#4A4A4A" stroke-width="1.5"/>
        <line x1="12" y1="62" x2="30" y2="62" stroke="#4A4A4A" stroke-width="1.5"/>
        <line x1="70" y1="58" x2="88" y2="55" stroke="#4A4A4A" stroke-width="1.5"/>
        <line x1="70" y1="62" x2="88" y2="62" stroke="#4A4A4A" stroke-width="1.5"/>
        <!-- Smile -->
        <path d="M44 68 Q50 75 56 68" stroke="#4A4A4A" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
    `
  },

  dog: {
    name: 'Dog',
    emoji: '🐶',
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Ears -->
        <ellipse cx="18" cy="45" rx="15" ry="25" fill="#C4956A" transform="rotate(-20 18 45)"/>
        <ellipse cx="82" cy="45" rx="15" ry="25" fill="#C4956A" transform="rotate(20 82 45)"/>
        <!-- Head -->
        <ellipse cx="50" cy="55" rx="38" ry="35" fill="#D4A574"/>
        <!-- Muzzle -->
        <ellipse cx="50" cy="65" rx="20" ry="18" fill="#F5DEB3"/>
        <!-- Nose -->
        <ellipse cx="50" cy="58" rx="8" ry="6" fill="#3D3D3D"/>
        <ellipse cx="48" cy="56" rx="2" ry="1.5" fill="#5A5A5A"/>
        <!-- Eyes -->
        <circle cx="35" cy="45" r="7" fill="#3D2314"/>
        <circle cx="65" cy="45" r="7" fill="#3D2314"/>
        <circle cx="37" cy="43" r="2.5" fill="#FFFFFF"/>
        <circle cx="67" cy="43" r="2.5" fill="#FFFFFF"/>
        <!-- Eyebrows -->
        <path d="M28 38 Q35 35 42 38" stroke="#8B6914" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M58 38 Q65 35 72 38" stroke="#8B6914" stroke-width="2" fill="none" stroke-linecap="round"/>
        <!-- Tongue -->
        <ellipse cx="50" cy="78" rx="6" ry="8" fill="#FF9999"/>
        <!-- Smile -->
        <path d="M40 70 Q50 76 60 70" stroke="#3D3D3D" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
    `
  },

  rabbit: {
    name: 'Rabbit',
    emoji: '🐰',
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Ears -->
        <ellipse cx="35" cy="20" rx="8" ry="25" fill="#E8E8E8"/>
        <ellipse cx="35" cy="20" rx="4" ry="18" fill="#FFB8C6"/>
        <ellipse cx="65" cy="20" rx="8" ry="25" fill="#E8E8E8"/>
        <ellipse cx="65" cy="20" rx="4" ry="18" fill="#FFB8C6"/>
        <!-- Head -->
        <ellipse cx="50" cy="60" rx="35" ry="32" fill="#E8E8E8"/>
        <!-- Cheeks -->
        <ellipse cx="30" cy="65" rx="10" ry="8" fill="#FFE4E4"/>
        <ellipse cx="70" cy="65" rx="10" ry="8" fill="#FFE4E4"/>
        <!-- Nose -->
        <ellipse cx="50" cy="58" rx="5" ry="4" fill="#FFB8C6"/>
        <!-- Eyes -->
        <circle cx="38" cy="52" r="6" fill="#4A4A4A"/>
        <circle cx="62" cy="52" r="6" fill="#4A4A4A"/>
        <circle cx="40" cy="50" r="2" fill="#FFFFFF"/>
        <circle cx="64" cy="50" r="2" fill="#FFFFFF"/>
        <!-- Mouth -->
        <path d="M47 65 L50 70 L53 65" stroke="#4A4A4A" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Whiskers -->
        <line x1="20" y1="60" x2="35" y2="62" stroke="#CCCCCC" stroke-width="1"/>
        <line x1="20" y1="65" x2="35" y2="65" stroke="#CCCCCC" stroke-width="1"/>
        <line x1="65" y1="62" x2="80" y2="60" stroke="#CCCCCC" stroke-width="1"/>
        <line x1="65" y1="65" x2="80" y2="65" stroke="#CCCCCC" stroke-width="1"/>
      </svg>
    `
  },

  penguin: {
    name: 'Penguin',
    emoji: '🐧',
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Body outline -->
        <ellipse cx="50" cy="55" rx="38" ry="40" fill="#2D3436"/>
        <!-- White belly -->
        <ellipse cx="50" cy="62" rx="25" ry="30" fill="#FAFAFA"/>
        <!-- Eyes white -->
        <ellipse cx="35" cy="40" rx="12" ry="14" fill="#FAFAFA"/>
        <ellipse cx="65" cy="40" rx="12" ry="14" fill="#FAFAFA"/>
        <!-- Eyes -->
        <circle cx="35" cy="42" r="6" fill="#2D2D2D"/>
        <circle cx="65" cy="42" r="6" fill="#2D2D2D"/>
        <circle cx="37" cy="40" r="2" fill="#FFFFFF"/>
        <circle cx="67" cy="40" r="2" fill="#FFFFFF"/>
        <!-- Beak -->
        <path d="M50 50 L42 58 L50 62 L58 58 Z" fill="#FFB84D"/>
        <!-- Cheeks -->
        <ellipse cx="30" cy="55" rx="5" ry="4" fill="#FFB8C6" opacity="0.6"/>
        <ellipse cx="70" cy="55" rx="5" ry="4" fill="#FFB8C6" opacity="0.6"/>
        <!-- Feet -->
        <ellipse cx="38" cy="92" rx="8" ry="4" fill="#FFB84D"/>
        <ellipse cx="62" cy="92" rx="8" ry="4" fill="#FFB84D"/>
      </svg>
    `
  },

  lion: {
    name: 'Lion',
    emoji: '🦁',
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Mane -->
        <circle cx="50" cy="50" r="45" fill="#D4956A"/>
        <circle cx="25" cy="35" r="12" fill="#C4854A"/>
        <circle cx="75" cy="35" r="12" fill="#C4854A"/>
        <circle cx="20" cy="55" r="10" fill="#C4854A"/>
        <circle cx="80" cy="55" r="10" fill="#C4854A"/>
        <circle cx="30" cy="75" r="10" fill="#C4854A"/>
        <circle cx="70" cy="75" r="10" fill="#C4854A"/>
        <!-- Face -->
        <ellipse cx="50" cy="55" rx="30" ry="28" fill="#FFD4A8"/>
        <!-- Muzzle -->
        <ellipse cx="50" cy="62" rx="15" ry="12" fill="#FFECD2"/>
        <!-- Nose -->
        <path d="M50 58 L45 64 L55 64 Z" fill="#4A4A4A"/>
        <!-- Eyes -->
        <circle cx="38" cy="48" r="6" fill="#5D4E37"/>
        <circle cx="62" cy="48" r="6" fill="#5D4E37"/>
        <circle cx="40" cy="46" r="2" fill="#FFFFFF"/>
        <circle cx="64" cy="46" r="2" fill="#FFFFFF"/>
        <!-- Smile -->
        <path d="M43 70 Q50 76 57 70" stroke="#4A4A4A" stroke-width="2" fill="none" stroke-linecap="round"/>
        <!-- Whisker dots -->
        <circle cx="42" cy="65" r="1.5" fill="#4A4A4A"/>
        <circle cx="46" cy="67" r="1.5" fill="#4A4A4A"/>
        <circle cx="54" cy="67" r="1.5" fill="#4A4A4A"/>
        <circle cx="58" cy="65" r="1.5" fill="#4A4A4A"/>
      </svg>
    `
  }
};

// Encouraging messages for different scenarios
const encouragementMessages = {
  start: [
    "Let's do this together!",
    "I believe in you!",
    "This is going to be great!",
    "Ready for an adventure?"
  ],
  progress: [
    "You're doing amazing!",
    "Keep going, you've got this!",
    "Wow, look at you go!",
    "So proud of you!"
  ],
  almostDone: [
    "Almost there!",
    "Just a little more!",
    "You're so close!",
    "The finish line is near!"
  ],
  complete: [
    "You did it!",
    "Amazing work!",
    "I knew you could do it!",
    "Champion!"
  ],
  reentry: [
    "Welcome back!",
    "You're back! Yay!",
    "I missed you!",
    "Let's keep going!"
  ]
};

/**
 * Get character SVG by type
 */
export function getCharacterSVG(type = 'koala') {
  return characters[type]?.svg || characters.koala.svg;
}

/**
 * Get character emoji by type
 */
export function getCharacterEmoji(type = 'koala') {
  return characters[type]?.emoji || '🐨';
}

/**
 * Get list of all character types
 */
export function getCharacterTypes() {
  return Object.entries(characters).map(([key, char]) => ({
    id: key,
    name: char.name,
    emoji: char.emoji
  }));
}

/**
 * Get random encouragement message for scenario
 */
export function getEncouragement(scenario = 'start') {
  const messages = encouragementMessages[scenario] || encouragementMessages.start;
  return messages[Math.floor(Math.random() * messages.length)];
}

/**
 * Get progress-appropriate encouragement
 */
export function getProgressEncouragement(completed, total) {
  if (completed === 0) return getEncouragement('start');
  if (completed === total) return getEncouragement('complete');
  if (completed >= total - 1) return getEncouragement('almostDone');
  return getEncouragement('progress');
}

/**
 * Render character into container
 */
export function renderCharacter(container, type = 'koala', animate = true) {
  if (!container) return;
  container.innerHTML = getCharacterSVG(type);
  if (animate) {
    container.classList.add('character--bounce');
  }
}
