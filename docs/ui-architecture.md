# ADHD Task Helper Tool Frontend Architecture Document

**Version:** 1.0  
**Date:** January 19, 2026  
**Status:** Complete - Ready for Development  
**Author:** Architect Winston

---

## Template and Framework Selection

### Decision: Vanilla JavaScript (No Framework)

**Selected Approach:** Pure HTML, CSS, and JavaScript with ES6 modules - zero build tools, zero framework complexity

### Rationale

**Why Vanilla JS (No Framework):**
1. **Developer Skill Level:** Solo developer with "design background and basic web development skills" per NFR8 - frameworks add significant learning curve
2. **Timeline Constraint:** 1-2 weeks is extremely tight - no time to learn React/Vue/Angular ecosystem
3. **Application Simplicity:** 8 screens total (4 child + 4 parent), linear flow, localStorage only - doesn't justify framework complexity
4. **Zero Build Tools Requirement:** PRD specifies "Edit → Refresh → See changes immediately" workflow for fastest iteration
5. **Performance Critical:** Lightest possible bundle size critical for 60fps animations on iPad Safari (NFR3)
6. **Zero Budget:** No need for framework-specific hosting or tooling (NFR6)

**Why Not Frameworks:**
- **React:** Requires build tools (Webpack/Vite), JSX compilation, state management libraries, component lifecycle learning
- **Vue:** Lighter than React but still requires build setup (Vue CLI/Vite) and framework-specific concepts
- **Angular:** Way too heavy for this simple application - massive framework for 8 screens

**Progressive Enhancement Path:**
- **MVP (Weeks 1-2):** Vanilla JS for rapid validation
- **If Successful (Month 2-3):** Can refactor to Vue.js if component reuse becomes burden
- **Vanilla code structure** designed for easy migration to framework if needed

### Technology Stack Decision

**Core Stack:**
- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox, animations)
- JavaScript ES6+ (modules, async/await, classes)
- No transpilation, no bundling, no build step

**Rationale:** Meets all NFR requirements while minimizing complexity for solo developer timeline.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| January 19, 2026 | 0.1 | Initial Frontend Architecture creation from PRD v1.0 and UI/UX Spec v1.0 | Architect Winston |
| January 19, 2026 | 1.0 | Complete Frontend Architecture with tech stack, project structure, implementation details, code examples, and development guide | Architect Winston |

---

## Frontend Tech Stack

### Technology Stack Table

| Category | Technology | Version | Purpose | Rationale |
|----------|------------|---------|---------|-----------|
| **Framework** | Vanilla JavaScript | ES6+ (2015+) | Core application logic | Zero complexity, immediate productivity for developer with basic skills, no build tools needed |
| **Module System** | ES6 Modules | Native | Code organization | Supported natively by modern browsers, no bundler required, enables clean separation of concerns |
| **Markup** | HTML5 | Living Standard | Structure and semantics | Semantic elements, PWA manifest support, localStorage API |
| **Styling** | CSS3 Custom Properties | Living Standard | Theming and styling | CSS variables for design tokens, Grid/Flexbox for layouts, no preprocessor complexity |
| **State Management** | Custom localStorage wrapper | N/A | Task state persistence | Simple wrapper class around localStorage API, no library overhead, meets FR8 requirement |
| **Routing** | Hash-based routing | Custom | Screen navigation | Simple hash change events (`#/start`, `#/tasks`, etc.), no library needed, works offline |
| **Build Tool** | None (static files) | N/A | Development workflow | Serve directly from file system or local server, instant refresh on changes |
| **Testing** | Manual + Browser DevTools | N/A | Quality assurance | Manual testing on actual iPad per NFR5, browser console for debugging (automated testing deferred to Phase 2) |
| **Animation** | CSS Animations + Web Animations API | Native | Celebrations, transitions | Native browser APIs for 60fps performance, no library weight, hardware accelerated |
| **Sound** | Web Audio API | Native | Micro-celebration feedback | Preload audio files, play on task completion, meets FR5 multi-sensory feedback |
| **PWA** | Service Worker + Manifest | Native | Offline capability | Meets NFR4, enables "Add to Home Screen", no framework needed |
| **Icons** | SVG (inline or sprite) | N/A | Task icons, UI elements | Scalable, small file size, can be colored via CSS, no icon font library |
| **Font Loading** | Google Fonts (Nunito) | Latest | Typography | Single HTTP request, cached by browser, fallback to system fonts |
| **Hosting** | Netlify or Vercel or GitHub Pages | Free Tier | Static file serving | Zero cost (NFR6), automatic HTTPS, global CDN, git-push deployment |
| **Dev Server** | Python `http.server` or VS Code Live Server | N/A | Local development | Built-in to OS or IDE, no npm packages, instant setup |
| **Version Control** | Git + GitHub | N/A | Source control and deployment | Industry standard, triggers automatic deployment on push |

### Key Architectural Decisions

**Decision 1: Single HTML File vs Multi-page**
- **Choice:** Single `index.html` with JavaScript-driven screen rendering
- **Why:** SPA pattern without framework - all screens are div containers shown/hidden via JavaScript
- **Trade-off:** HTML file is larger (~500 lines) but eliminates navigation flicker and enables smooth transitions

**Decision 2: Inline CSS vs External Stylesheet**
- **Choice:** External `styles.css` with critical CSS inlined in `<head>`
- **Why:** Separation of concerns, reusability, but inline critical styles for instant first paint
- **Trade-off:** Extra HTTP request but better caching on repeat visits

**Decision 3: Module Structure**
- **Choice:** ES6 modules with clear separation:
  - `app.js` - Main entry point, router
  - `state.js` - State management, localStorage wrapper
  - `screens.js` - Screen rendering logic
  - `animations.js` - Celebration effects
  - `audio.js` - Sound management
  - `pwa.js` - Service worker registration
- **Why:** Maintainable code without framework - each module has single responsibility
- **Trade-off:** Slightly more complex than single JS file, but essential for 6+ screens

**Performance Budget:**
- Initial page load: <100KB total (HTML + CSS + JS)
- Images (rewards): Lazy loaded, max 200KB each
- Fonts: Nunito subset (Latin only), ~30KB
- Total first load: <200KB target for 2-second load on home WiFi (NFR1)

---

## Project Structure

```
fia/
├── docs/                           # Project documentation
│   ├── prd.md
│   ├── front-end-spec.md
│   ├── ui-architecture.md
│   └── brief.md
│
├── src/                            # Source code (served directly)
│   ├── index.html                  # Main HTML file (single page)
│   │
│   ├── css/
│   │   ├── main.css               # Main stylesheet
│   │   ├── child-screens.css     # Child interface styles
│   │   ├── parent-screens.css    # Parent admin styles
│   │   ├── animations.css        # Celebration animations
│   │   └── variables.css         # CSS custom properties (design tokens)
│   │
│   ├── js/
│   │   ├── app.js                 # Main entry point, initialization
│   │   ├── router.js              # Hash-based routing
│   │   ├── state.js               # State management + localStorage wrapper
│   │   ├── screens/
│   │   │   ├── start-screen.js   # Start/Activation screen
│   │   │   ├── task-list.js      # Task List/Progress view
│   │   │   ├── celebration.js    # Micro-celebration overlay
│   │   │   ├── reward-reveal.js  # Reward reveal screen
│   │   │   ├── parent-dashboard.js
│   │   │   ├── parent-settings.js
│   │   │   ├── parent-activities.js
│   │   │   └── parent-rewards.js
│   │   ├── components/
│   │   │   ├── task-card.js      # Task card rendering
│   │   │   ├── progress-bar.js   # Progress indicator
│   │   │   ├── reward-progress.js # Progressive reveal widget
│   │   │   └── button.js         # Reusable button component
│   │   ├── animations.js          # Animation utilities (confetti, etc.)
│   │   ├── audio.js               # Sound management
│   │   ├── utils.js               # Helper functions
│   │   └── config.js              # App configuration constants
│   │
│   ├── assets/
│   │   ├── icons/                 # SVG icons
│   │   │   ├── task-icons/       # Task icons (hairbrush, shirt, etc.)
│   │   │   └── ui-icons/         # UI icons (checkmark, star, trophy)
│   │   ├── sounds/                # Audio files
│   │   │   ├── task-complete.mp3
│   │   │   └── reward-reveal.mp3
│   │   ├── rewards/               # Parent-uploaded reward images
│   │   │   └── .gitkeep
│   │   └── images/                # Static images (if any)
│   │
│   ├── manifest.json              # PWA manifest
│   ├── service-worker.js          # Service worker for offline
│   └── favicon.ico
│
├── .gitignore
├── README.md
└── netlify.toml (or vercel.json)  # Deployment configuration
```

### File Size Estimates

```
index.html                 ~15KB  (all screen templates)
css/main.css              ~5KB   (base styles)
css/variables.css         ~2KB   (design tokens)
css/child-screens.css     ~8KB   (child UI)
css/parent-screens.css    ~5KB   (parent UI)
css/animations.css        ~3KB   (celebration effects)

js/app.js                 ~3KB   (initialization)
js/router.js              ~2KB   (hash routing)
js/state.js               ~4KB   (localStorage wrapper)
js/screens/* (8 files)    ~24KB  (3KB average per screen)
js/components/* (4 files) ~8KB   (2KB average per component)
js/animations.js          ~5KB   (confetti, particles)
js/audio.js               ~2KB   (sound management)
js/utils.js               ~2KB   (helpers)
js/config.js              ~1KB   (constants)

Total HTML+CSS+JS:        ~89KB  (well under 100KB budget)
```

### Development Workflow

**Starting Development Server:**

Option 1 - Python (built into macOS):
```bash
cd src
python3 -m http.server 8000
# Open http://localhost:8000
```

Option 2 - VS Code Live Server extension:
```bash
# Install "Live Server" extension in VS Code
# Right-click index.html → "Open with Live Server"
# Auto-refreshes on file save
```

**Deployment:**
```bash
git add .
git commit -m "Update UI"
git push origin main
# Netlify/Vercel auto-deploys from main branch
```

---

## Component Standards

### Component Pattern (Vanilla JS)

Since we're not using a framework, we'll use a simple module pattern for reusable components:

```javascript
// src/js/components/task-card.js

export function createTaskCard(task) {
  const card = document.createElement('div');
  card.className = `task-card ${task.completed ? 'task-card--completed' : ''}`;
  card.dataset.taskId = task.id;
  
  card.innerHTML = `
    <div class="task-card__icon">${task.icon}</div>
    <div class="task-card__name">${task.name}</div>
    ${!task.completed ? `
      <button class="task-card__button" data-action="complete">
        Done! ✓
      </button>
    ` : `
      <div class="task-card__checkmark">✓</div>
    `}
  `;
  
  // Add event listener if not completed
  if (!task.completed) {
    const button = card.querySelector('[data-action="complete"]');
    button.addEventListener('click', () => {
      handleTaskComplete(task.id);
    });
  }
  
  return card;
}

function handleTaskComplete(taskId) {
  // Import from state.js
  import('./state.js').then(({ completeTask }) => {
    completeTask(taskId);
  });
}
```

### Naming Conventions

**Files:**
- `kebab-case.js` for all JavaScript files
- `kebab-case.css` for all CSS files
- lowercase for asset files

**CSS Classes (BEM-ish):**
- Block: `.task-card`
- Element: `.task-card__button`
- Modifier: `.task-card--completed`
- State: `.is-hidden`, `.is-active`

**JavaScript:**
- `camelCase` for variables and functions
- `PascalCase` for constructor functions (rare)
- `SCREAMING_SNAKE_CASE` for constants
- `_prefixUnderscore` for private functions

**Examples:**
```javascript
// Constants
const MAX_TASKS = 10;
const DEFAULT_REWARD_MESSAGE = "Great job!";

// Variables
let currentScreen = 'start';
let completedTaskCount = 0;

// Functions
function showScreen(screenName) { }
function _renderTaskList() { }  // private helper

// DOM Elements
const taskListContainer = document.getElementById('task-list');
const startButton = document.querySelector('[data-action="start"]');
```

---

## State Management

### State Structure

```javascript
// src/js/state.js

const APP_STATE_KEY = 'adhd-task-helper-state';

// Default state shape
const defaultState = {
  currentActivity: 'gymnastics',
  activities: {
    gymnastics: {
      name: 'Saturday Gymnastics',
      tasks: [
        { id: 'task1', name: 'Brush hair', icon: '🪮', completed: false },
        { id: 'task2', name: 'Eat breakfast', icon: '🍽️', completed: false },
        { id: 'task3', name: 'Get dressed', icon: '👕', completed: false },
        { id: 'task4', name: 'Fill water bottle', icon: '💧', completed: false },
        { id: 'task5', name: 'Put on shoes', icon: '👟', completed: false },
        { id: 'task6', name: 'Pack gymnastics bag', icon: '🎒', completed: false }
      ],
      reward: {
        type: 'message',
        content: 'Ice cream after gymnastics! 🍦'
      }
    }
  },
  settings: {
    viewMode: 'all',          // 'all' or 'two-choice'
    soundEnabled: true,
    hapticEnabled: true,
    visualIntensity: 'high'   // 'high' or 'low'
  },
  history: {
    completedSessions: 0,
    lastCompleted: null,
    streak: 0
  }
};

class AppState {
  constructor() {
    this.state = this._loadState();
    this.listeners = [];
  }

  // Load state from localStorage or return default
  _loadState() {
    try {
      const saved = localStorage.getItem(APP_STATE_KEY);
      return saved ? JSON.parse(saved) : { ...defaultState };
    } catch (error) {
      console.error('Failed to load state:', error);
      return { ...defaultState };
    }
  }

  // Save current state to localStorage
  _saveState() {
    try {
      localStorage.setItem(APP_STATE_KEY, JSON.stringify(this.state));
      this._notifyListeners();
    } catch (error) {
      console.error('Failed to save state:', error);
    }
  }

  // Get current state (immutable copy)
  getState() {
    return JSON.parse(JSON.stringify(this.state));
  }

  // Get current activity
  getCurrentActivity() {
    const activityName = this.state.currentActivity;
    return this.state.activities[activityName];
  }

  // Complete a task
  completeTask(taskId) {
    const activity = this.getCurrentActivity();
    const task = activity.tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      task.completed = true;
      this._saveState();
      return true;
    }
    return false;
  }

  // Check if all tasks complete
  areAllTasksComplete() {
    const activity = this.getCurrentActivity();
    return activity.tasks.every(t => t.completed);
  }

  // Reset current activity tasks
  resetActivity() {
    const activity = this.getCurrentActivity();
    activity.tasks.forEach(t => t.completed = false);
    this._saveState();
  }

  // Save completion to history
  saveCompletion() {
    this.state.history.completedSessions++;
    this.state.history.lastCompleted = new Date().toISOString();
    // Update streak logic
    this._updateStreak();
    this._saveState();
  }

  _updateStreak() {
    const last = this.state.history.lastCompleted;
    if (!last) {
      this.state.history.streak = 1;
      return;
    }
    const lastDate = new Date(last);
    const today = new Date();
    const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 0) {
      // Same day - no streak change
    } else if (daysDiff === 1) {
      // Consecutive day - increment streak
      this.state.history.streak++;
    } else {
      // Broke streak - reset to 1
      this.state.history.streak = 1;
    }
  }

  // Update settings
  updateSettings(newSettings) {
    this.state.settings = { ...this.state.settings, ...newSettings };
    this._saveState();
  }

  // Subscribe to state changes
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  _notifyListeners() {
    this.listeners.forEach(listener => listener(this.getState()));
  }
}

// Export singleton instance
export const appState = new AppState();

// Export helper functions
export const getState = () => appState.getState();
export const getCurrentActivity = () => appState.getCurrentActivity();
export const completeTask = (taskId) => appState.completeTask(taskId);
export const areAllTasksComplete = () => appState.areAllTasksComplete();
export const resetActivity = () => appState.resetActivity();
export const saveCompletion = () => appState.saveCompletion();
export const updateSettings = (settings) => appState.updateSettings(settings);
export const subscribe = (listener) => appState.subscribe(listener);
```

---

## Routing

### Hash-based Router Implementation

```javascript
// src/js/router.js

const routes = {
  '': 'start',              // Default route
  'start': 'start',
  'tasks': 'tasks',
  'reward': 'reward',
  'admin': 'parent-dashboard',
  'admin/settings': 'parent-settings',
  'admin/activities': 'parent-activities',
  'admin/rewards': 'parent-rewards'
};

class Router {
  constructor() {
    this.currentRoute = null;
    this.listeners = [];
    
    // Listen for hash changes
    window.addEventListener('hashchange', () => this._handleRouteChange());
    
    // Handle initial load
    this._handleRouteChange();
  }

  _handleRouteChange() {
    const hash = window.location.hash.slice(1) || ''; // Remove #
    const route = routes[hash] || 'start';
    
    if (route !== this.currentRoute) {
      this.currentRoute = route;
      this._notifyListeners(route);
    }
  }

  navigate(path) {
    window.location.hash = path;
  }

  subscribe(listener) {
    this.listeners.push(listener);
    // Call immediately with current route
    listener(this.currentRoute);
    
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  _notifyListeners(route) {
    this.listeners.forEach(listener => listener(route));
  }

  // Check if we should auto-route based on state
  autoRouteFromState(state) {
    // If all tasks complete, go to reward screen
    if (state.areAllTasksComplete()) {
      this.navigate('reward');
    }
    // If tasks in progress, go to task list
    else if (state.getCurrentActivity().tasks.some(t => t.completed)) {
      this.navigate('tasks');
    }
    // Otherwise stay on start screen
  }
}

export const router = new Router();
```

---

## Styling Guidelines

### CSS Variables (Design Tokens)

```css
/* src/css/variables.css */

:root {
  /* Colors - from UX Spec */
  --color-primary: #4A90E2;
  --color-primary-light: #7BB3F0;
  --color-primary-dark: #2E5C8A;
  --color-secondary: #50C9CE;
  --color-accent-warm: #FFB84D;
  --color-accent-bright: #FFA726;
  --color-success: #66BB6A;
  --color-success-light: #A5D6A7;
  --color-warning: #FFF9C4;
  --color-error: #EF9A9A;
  
  /* Neutral grays */
  --color-gray-100: #F5F5F5;
  --color-gray-300: #E0E0E0;
  --color-gray-500: #9E9E9E;
  --color-gray-700: #616161;
  --color-gray-900: #212121;
  --color-white: #FFFFFF;
  
  /* Typography */
  --font-family-primary: 'Nunito', 'Quicksand', -apple-system, system-ui, sans-serif;
  --font-family-parent: 'Inter', 'SF Pro Text', -apple-system, sans-serif;
  
  --font-size-h1: 36px;
  --font-size-h2: 28px;
  --font-size-h3: 22px;
  --font-size-body: 20px;
  --font-size-small: 16px;
  --font-size-button: 24px;
  
  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  
  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  
  /* Spacing - 8px grid */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-xxl: 48px;
  
  /* Touch targets */
  --tap-target-min: 60px;
  --tap-target-preferred: 80px;
  
  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4, 0.0, 0.2, 1);
  --transition-normal: 300ms cubic-bezier(0.4, 0.0, 0.2, 1);
  --transition-slow: 500ms cubic-bezier(0.4, 0.0, 0.2, 1);
  --transition-bounce: 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
  
  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.12);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.16);
  --shadow-lg: 0 10px 20px rgba(0,0,0,0.19);
  
  /* Z-index layers */
  --z-base: 1;
  --z-dropdown: 100;
  --z-overlay: 200;
  --z-modal: 300;
  --z-notification: 400;
}

/* Visual Intensity Variants */
body[data-visual-intensity="low"] {
  --color-accent-warm: #E5A642;  /* 20% less saturated */
  --color-accent-bright: #E59922;
  --color-success: #5CAA60;
}
```

### Global Styles

```css
/* src/css/main.css */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden; /* Prevent scroll on iOS */
}

body {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-body);
  line-height: var(--line-height-normal);
  color: var(--color-gray-900);
  background-color: var(--color-primary-light);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  touch-action: manipulation; /* Disable double-tap zoom */
}

/* Screen container */
.screen {
  display: none;
  width: 100%;
  height: 100%;
  padding: var(--space-xl);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.screen.is-active {
  display: flex;
  flex-direction: column;
}

/* Utility classes */
.is-hidden {
  display: none !important;
}

.text-center {
  text-align: center;
}

/* Button base */
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--tap-target-preferred);
  min-height: var(--tap-target-min);
  padding: var(--space-md) var(--space-lg);
  font-family: var(--font-family-primary);
  font-size: var(--font-size-button);
  font-weight: var(--font-weight-semibold);
  border: none;
  border-radius: 12px;
  background-color: var(--color-accent-warm);
  color: var(--color-white);
  cursor: pointer;
  transition: transform var(--transition-fast);
  box-shadow: var(--shadow-md);
}

.button:active {
  transform: scale(0.95);
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Critical Implementation Details

### Progressive Reward Reveal - Recommended Approach

After analyzing the four options from the UX Spec, here's my technical recommendation:

**Option: Image Uncovering with CSS clip-path**

```javascript
// src/js/components/reward-progress.js

export function updateRewardProgress(completedCount, totalCount) {
  const progressPercent = (completedCount / totalCount) * 100;
  const rewardImage = document.querySelector('.reward-progress__image');
  
  // Reveal image from top to bottom as tasks complete
  const clipPath = `polygon(
    0% 0%, 
    100% 0%, 
    100% ${progressPercent}%, 
    0% ${progressPercent}%
  )`;
  
  rewardImage.style.clipPath = clipPath;
  rewardImage.style.webkitClipPath = clipPath; // Safari support
  
  // Add blur to unrevealed portion
  const blurAmount = 20 - (progressPercent / 100 * 20);
  rewardImage.style.filter = `blur(${blurAmount}px)`;
}
```

**Why this approach:**
- Pure CSS - no canvas complexity
- Smooth 60fps animation
- Works perfectly on iPad Safari
- Easy to implement and maintain
- Visual feedback without spoiling mystery

### Animation Performance

```javascript
// src/js/animations.js

export function triggerConfetti(container) {
  const particleCount = 30; // Reduced for performance
  const colors = ['#66BB6A', '#FFB84D', '#50C9CE', '#FFA726'];
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Random start position
    const startX = Math.random() * 100;
    const startY = -10;
    
    // Random end position
    const endX = startX + (Math.random() - 0.5) * 100;
    const endY = 120;
    
    // Use CSS animation for hardware acceleration
    particle.style.setProperty('--start-x', `${startX}%`);
    particle.style.setProperty('--start-y', `${startY}%`);
    particle.style.setProperty('--end-x', `${endX}%`);
    particle.style.setProperty('--end-y', `${endY}%`);
    
    container.appendChild(particle);
    
    // Remove after animation
    particle.addEventListener('animationend', () => {
      particle.remove();
    });
  }
}
```

```css
/* src/css/animations.css */

@keyframes confetti-fall {
  from {
    transform: translate(var(--start-x), var(--start-y)) rotate(0deg);
    opacity: 1;
  }
  to {
    transform: translate(var(--end-x), var(--end-y)) rotate(720deg);
    opacity: 0;
  }
}

.confetti-particle {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  pointer-events: none;
  animation: confetti-fall 0.8s ease-out forwards;
  will-change: transform, opacity;
}
```

---

## Testing Requirements

### Manual Testing Approach (MVP)

Per PRD testing requirements, automated tests are deferred to Phase 2. Manual testing focuses on real-world validation:

**Testing Checklist:**

1. **iPad Safari Testing (Primary)**
   - Test on actual iPad 10.2" (primary device)
   - Portrait and landscape orientations
   - Test with actual 8-year-old user during Saturday routine
   - Observe completion patterns, engagement, and usability

2. **Core User Flow Testing**
   - Start screen loads <2 seconds (NFR1)
   - Task completion responds <200ms (NFR2)
   - Animations render smoothly at 60fps (NFR3)
   - State persists across browser close/reopen
   - Progressive reward reveal shows progress correctly
   - All 6 tasks complete → auto-routes to reward screen

3. **Re-entry Testing (Critical for ADHD)**
   - Close browser, reopen → correct screen loads
   - Background app, return → state preserved
   - Device lock, unlock → seamless continuation
   - Re-entry feedback displays correctly

4. **Parent Admin Testing**
   - Triple-tap access works consistently
   - Configuration changes save to localStorage
   - Reward upload/change works
   - Settings toggles apply correctly
   - Exit returns to child Start screen

5. **Performance Testing**
   - Network throttling: slow 3G simulation
   - Clear cache, test first load
   - Monitor browser console for errors
   - Check localStorage size (should be <1MB)

6. **Accessibility Testing**
   - Tap targets minimum 60x60px (measure in DevTools)
   - Color contrast ratios meet 4.5:1 (use browser extension)
   - Text remains readable at different zoom levels

**Browser DevTools Usage:**
```javascript
// Performance monitoring in console
performance.mark('task-complete-start');
// ... code execution ...
performance.mark('task-complete-end');
performance.measure('task-complete', 'task-complete-start', 'task-complete-end');
console.table(performance.getEntriesByType('measure'));
```

**Test Data Setup:**
```javascript
// Reset state for testing
localStorage.clear();

// Load test activity
const testActivity = {
  name: 'Test Routine',
  tasks: [
    { id: 'test1', name: 'Test Task 1', icon: '✅', completed: false },
    { id: 'test2', name: 'Test Task 2', icon: '✅', completed: false }
  ],
  reward: { type: 'message', content: 'Test reward!' }
};
```

---

## Environment Configuration

### Configuration File

```javascript
// src/js/config.js

export const CONFIG = {
  APP_NAME: 'ADHD Task Helper',
  APP_VERSION: '1.0.0',
  
  // Performance targets
  MAX_LOAD_TIME_MS: 2000,        // NFR1
  MAX_INTERACTION_TIME_MS: 200,  // NFR2
  TARGET_FPS: 60,                // NFR3
  
  // Animation durations (milliseconds)
  MICRO_CELEBRATION_DURATION: 500,
  BIG_CELEBRATION_DURATION: 2000,
  SCREEN_TRANSITION_DURATION: 300,
  
  // localStorage keys
  STORAGE_KEY: 'adhd-task-helper-state',
  STORAGE_VERSION: '1.0',
  
  // Feature flags
  ENABLE_SOUND: true,
  ENABLE_HAPTIC: true,
  ENABLE_TIME_INDICATOR: false,  // Optional feature
  ENABLE_TWO_CHOICE_MODE: false, // Test with user first
  
  // Limits
  MAX_TASKS_PER_ACTIVITY: 10,
  MAX_REWARD_IMAGE_SIZE_KB: 200,
  
  // Parent admin
  ADMIN_TIMEOUT_MS: 5 * 60 * 1000, // 5 minutes
  TRIPLE_TAP_WINDOW_MS: 500,
  
  // URLs (if deployment needs dynamic config)
  ASSET_BASE_URL: '/assets/',
  
  // Debug mode (set to false for production)
  DEBUG: true
};

// Helper to check if debug mode
export const isDebug = () => CONFIG.DEBUG && localStorage.getItem('debug') === 'true';

// Helper to log only in debug mode
export const debugLog = (...args) => {
  if (isDebug()) {
    console.log('[DEBUG]', ...args);
  }
};
```

### No Environment Variables Needed

Since there's no backend API, no secrets, and no environment-specific configuration, we don't need `.env` files. All configuration is in `config.js` and can be changed there directly.

**For different deployments** (if needed later):
- Development: Set `CONFIG.DEBUG = true`
- Production: Set `CONFIG.DEBUG = false`

---

## Frontend Developer Standards

### Critical Coding Rules

**1. localStorage Access**
- ALWAYS use try-catch when accessing localStorage (can throw in private mode)
- ALWAYS JSON.parse/stringify - never store objects directly
- Check quota before large writes

**2. DOM Manipulation**
- Batch DOM operations to prevent layout thrashing
- Use `documentFragment` for inserting multiple elements
- Cache DOM queries - don't repeatedly query same elements

**3. Event Listeners**
- ALWAYS remove event listeners when elements are destroyed
- Use event delegation for dynamic elements
- Prevent default on form submissions

**4. Performance**
- Use CSS animations over JavaScript for simple transitions
- Add `will-change` property before animating
- Remove `will-change` after animation completes
- Keep particle counts low (<50 particles)

**5. State Management**
- Never mutate state directly - always go through AppState methods
- Subscribe to state changes, don't poll
- Unsubscribe when components unmount

**6. Routing**
- Always use `router.navigate()` instead of setting `window.location.hash` directly
- Check current route before navigating to prevent unnecessary re-renders

**7. Audio**
- Preload all audio files on app start
- Check `settings.soundEnabled` before playing
- Catch and handle audio play failures (browser autoplay policies)

**8. Accessibility**
- Use semantic HTML elements
- Add `aria-label` to icon-only buttons
- Ensure tab order is logical
- Test with keyboard navigation

**9. Error Handling**
- Wrap localStorage operations in try-catch
- Log errors to console in development
- Fail gracefully - never break the app
- Show user-friendly messages for errors

**10. Code Organization**
- One function = one responsibility
- Keep functions under 30 lines when possible
- Extract magic numbers to constants
- Comment WHY not WHAT

### Quick Reference

**Common Commands:**
```bash
# Development
cd src && python3 -m http.server 8000

# Clear state (for testing)
# Open browser console:
localStorage.clear()

# Enable debug mode
localStorage.setItem('debug', 'true')

# Deploy
git add . && git commit -m "Update" && git push
```

**Key Import Patterns:**
```javascript
// State management
import { getState, completeTask, subscribe } from './state.js';

// Routing
import { router } from './router.js';

// Components
import { createTaskCard } from './components/task-card.js';

// Utilities
import { CONFIG, debugLog } from './config.js';
import { triggerConfetti } from './animations.js';
import { playSound } from './audio.js';
```

**Common Patterns:**
```javascript
// Show/hide screens
document.querySelectorAll('.screen').forEach(s => s.classList.remove('is-active'));
document.getElementById(`${screenName}-screen`).classList.add('is-active');

// Get task completion count
const completedCount = activity.tasks.filter(t => t.completed).length;

// Check if all complete
const allComplete = activity.tasks.every(t => t.completed);

// Update progress text
progressElement.textContent = `${completedCount} done, ${remaining} to go!`;
```

---

## Deployment Configuration

### Netlify Configuration

```toml
# netlify.toml

[build]
  publish = "src"
  command = "" # No build command needed

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "same-origin"
    
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
    
[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=604800"
    
[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=604800"
```

### PWA Configuration

```json
// src/manifest.json

{
  "name": "ADHD Task Helper",
  "short_name": "Task Helper",
  "description": "Gamified task completion for ADHD children",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#4A90E2",
  "theme_color": "#4A90E2",
  "orientation": "any",
  "icons": [
    {
      "src": "/assets/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/assets/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker (Basic)

```javascript
// src/service-worker.js

const CACHE_NAME = 'adhd-task-helper-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/main.css',
  '/css/variables.css',
  '/css/child-screens.css',
  '/css/parent-screens.css',
  '/css/animations.css',
  '/js/app.js',
  '/js/router.js',
  '/js/state.js',
  '/manifest.json'
];

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// Fetch - serve from cache, fall back to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});

// Activate - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});
```

---

## Performance Optimization Strategies

### Initial Load Optimization

**1. Critical CSS Inlining**
```html
<head>
  <style>
    /* Inline critical above-the-fold CSS here */
    body { font-family: Nunito, sans-serif; background: #4A90E2; }
    .screen { display: none; }
    .screen.is-active { display: flex; }
  </style>
  <link rel="stylesheet" href="/css/main.css">
</head>
```

**2. Font Loading Strategy**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
```

**3. Asset Preloading**
```html
<link rel="preload" href="/assets/sounds/task-complete.mp3" as="audio">
<link rel="modulepreload" href="/js/app.js">
```

### Runtime Performance

**1. Debounce Expensive Operations**
```javascript
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Usage
const debouncedResize = debounce(() => {
  // Handle resize
}, 250);
window.addEventListener('resize', debouncedResize);
```

**2. RequestAnimationFrame for Animations**
```javascript
function animateProgressBar(targetPercent) {
  let currentPercent = 0;
  
  function step() {
    currentPercent += 2;
    progressBar.style.width = `${currentPercent}%`;
    
    if (currentPercent < targetPercent) {
      requestAnimationFrame(step);
    }
  }
  
  requestAnimationFrame(step);
}
```

**3. Lazy Load Reward Images**
```javascript
function loadRewardImage(imageUrl) {
  const img = new Image();
  img.onload = () => {
    rewardContainer.style.backgroundImage = `url(${imageUrl})`;
  };
  img.src = imageUrl;
}
```

**4. Monitor Performance**
```javascript
// Track 60fps requirement
let frameCount = 0;
let lastTime = performance.now();

function measureFPS() {
  frameCount++;
  const now = performance.now();
  
  if (now >= lastTime + 1000) {
    const fps = Math.round(frameCount * 1000 / (now - lastTime));
    debugLog(`FPS: ${fps}`);
    
    if (fps < 55) {
      console.warn('Frame rate below target!', fps);
    }
    
    frameCount = 0;
    lastTime = now;
  }
  
  requestAnimationFrame(measureFPS);
}

if (isDebug()) {
  measureFPS();
}
```

---

## Implementation Priority & Timeline

**Week 1: Core Functionality**
1. Day 1-2: Project setup, HTML structure, CSS variables, basic styling
2. Day 3-4: State management, router, Start + Task List screens
3. Day 5-6: Micro-celebration, reward reveal, animations
4. Day 7: Polish, iPad testing, bug fixes

**Week 2: Parent Admin & Polish**
1. Day 1-2: Parent configuration screens
2. Day 3: PWA setup (manifest, service worker)
3. Day 4: Settings implementation (sound, haptic, view modes)
4. Day 5: Performance optimization
5. Day 6-7: Real-world testing with daughter, final tweaks

---

## Next Steps

1. **Create GitHub Repository**
   - Initialize with README
   - Add .gitignore for common files
   - Set up Netlify deployment

2. **Build Basic Structure**
   - Create folder structure per architecture
   - Add index.html skeleton
   - Set up CSS variables file
   - Create empty JavaScript modules

3. **Implement Core Loop**
   - Start screen → Task list → Completion → Reward
   - Get this working before adding complexity

4. **Test on iPad Early**
   - Deploy to Netlify after Day 3
   - Test on actual iPad Safari
   - Validate 60fps animations

5. **Iterate with Real User**
   - First Saturday test (end of Week 1)
   - Gather feedback
   - Adjust based on actual usage

---

