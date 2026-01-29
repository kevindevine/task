/**
 * ADHD Task Helper - Main Application
 * Entry point and screen orchestration
 */

import { appState, subscribe, getCurrentProfile, getCurrentActivity, completeTask, uncompleteTask, areAllTasksComplete, getCompletedCount, getTotalCount, getProgressPercent, resetCurrentActivity, getSettings, updateSettings } from './state.js';
import { getCharacterSVG, getCharacterTypes, getEncouragement, getProgressEncouragement, renderCharacter } from './characters.js';
import { showMicroCelebration, showReentryToast, triggerCelebration, animateProgressBar, animateTaskComplete, staggerChildren, playSound, triggerHaptic } from './animations.js';

// =========================================
// SCREEN MANAGEMENT
// =========================================

const screens = {
  start: 'start-screen',
  selector: 'activity-selector-screen',
  tasks: 'task-screen',
  reward: 'reward-screen',
  parent: 'parent-screen'
};

let currentScreen = null;
let tripleTapCount = 0;
let tripleTapTimer = null;
let lastCompletedCount = 0;

/**
 * Show a specific screen
 */
function showScreen(screenName) {
  // Hide all screens
  Object.values(screens).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-active');
  });

  // Show target screen
  const screenId = screens[screenName];
  const screenEl = document.getElementById(screenId);
  if (screenEl) {
    screenEl.classList.add('is-active');
    currentScreen = screenName;
  }

  // Update based on screen
  switch (screenName) {
    case 'start':
      renderStartScreen();
      break;
    case 'selector':
      renderActivitySelector();
      break;
    case 'tasks':
      renderTaskScreen();
      break;
    case 'reward':
      renderRewardScreen();
      break;
    case 'parent':
      renderParentScreen();
      break;
  }
}

/**
 * Determine which screen to show based on state
 */
function determineScreen() {
  const profile = getCurrentProfile();
  const activity = getCurrentActivity();

  if (!profile || !activity) {
    return 'start';
  }

  // If all tasks complete, show reward
  if (areAllTasksComplete()) {
    return 'reward';
  }

  // If there are multiple activities, and none selected, show selector
  // Otherwise show tasks or start
  const hasProgress = activity.tasks.some(t => t.completed);
  if (hasProgress) {
    return 'tasks';
  }

  return 'start';
}

// =========================================
// START SCREEN
// =========================================

function renderStartScreen() {
  const profile = getCurrentProfile();
  const activity = getCurrentActivity();
  const settings = getSettings();

  // Update background color based on profile
  if (profile?.backgroundColor) {
    document.body.setAttribute('data-bg-color', profile.backgroundColor);
  }

  // Render character
  const characterContainer = document.getElementById('start-character');
  if (characterContainer) {
    renderCharacter(characterContainer, settings.characterType);
  }

  // Update greeting with child's name
  const greeting = document.getElementById('start-greeting');
  if (greeting) {
    greeting.textContent = profile?.kidName ? `Are you ready ${profile.kidName}?` : 'Are you ready?';
  }

  // Update subtitle
  const subtitle = document.getElementById('start-subtitle');
  if (subtitle && settings.characterName) {
    subtitle.textContent = `${settings.characterName} says: ${getEncouragement('start')}`;
  }

  // Update activity info: single badge when 1 activity, list when 2+
  const activityInfo = document.getElementById('activity-info');
  const startBtn = document.getElementById('start-btn');
  if (activityInfo && profile) {
    if (profile.activities.length > 1) {
      activityInfo.innerHTML = `
        <div class="activity-list start-screen__activity-list">
          ${profile.activities.map(a => {
            const completed = a.tasks.filter(t => t.completed).length;
            const total = a.tasks.length;
            return `
              <div class="activity-item" data-activity-id="${a.id}">
                <div class="activity-item__info">
                  <span class="activity-item__name">${a.name}</span>
                  <span class="activity-item__progress">${completed}/${total} tasks done</span>
                </div>
                <span class="activity-item__arrow">→</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
      activityInfo.querySelectorAll('.activity-item').forEach(item => {
        item.addEventListener('click', () => {
          appState.setCurrentActivityId(item.dataset.activityId);
          showScreen('tasks');
        });
      });
      if (startBtn) startBtn.classList.add('is-hidden');
    } else if (activity) {
      const icon = activity.tasks[0]?.icon || '🤸';
      activityInfo.innerHTML = `
        <div class="activity-badge">
          <span class="activity-badge__icon">${icon}</span>
          <span class="activity-badge__name">${activity.name}</span>
        </div>
      `;
      if (startBtn) startBtn.classList.remove('is-hidden');
    }
  }

  // Update profile indicator
  updateProfileIndicator();
}

// =========================================
// ACTIVITY SELECTOR
// =========================================

function renderActivitySelector() {
  const profile = getCurrentProfile();
  const settings = getSettings();

  if (!profile) return;

  // Render character
  const characterContainer = document.getElementById('selector-character');
  if (characterContainer) {
    renderCharacter(characterContainer, settings.characterType);
  }

  // Render activity list
  const listContainer = document.getElementById('activity-list');
  if (!listContainer) return;

  listContainer.innerHTML = profile.activities.map(activity => {
    const completed = activity.tasks.filter(t => t.completed).length;
    const total = activity.tasks.length;

    return `
      <div class="activity-item" data-activity-id="${activity.id}">
        <div class="activity-item__info">
          <span class="activity-item__name">${activity.name}</span>
          <span class="activity-item__progress">${completed}/${total} tasks done</span>
        </div>
        <span class="activity-item__arrow">→</span>
      </div>
    `;
  }).join('');

  // Add click handlers
  listContainer.querySelectorAll('.activity-item').forEach(item => {
    item.addEventListener('click', () => {
      const activityId = item.dataset.activityId;
      appState.setCurrentActivityId(activityId);
      showScreen('tasks');
    });
  });
}

// =========================================
// TASK SCREEN
// =========================================

function renderTaskScreen() {
  const profile = getCurrentProfile();
  const activity = getCurrentActivity();
  const settings = getSettings();

  if (!profile || !activity) return;

  // Update header
  const kidName = document.getElementById('task-kid-name');
  const activityName = document.getElementById('task-activity-name');
  if (kidName) kidName.textContent = profile.kidName;
  if (activityName) activityName.textContent = activity.name;

  // Update background
  if (profile.backgroundColor) {
    document.body.setAttribute('data-bg-color', profile.backgroundColor);
  }

  // Render character
  const characterContainer = document.getElementById('task-character');
  if (characterContainer) {
    renderCharacter(characterContainer, settings.characterType, false);
  }

  // Update companion speech
  const speech = document.getElementById('companion-speech');
  if (speech) {
    const completed = getCompletedCount();
    const total = getTotalCount();
    speech.textContent = getProgressEncouragement(completed, total);
  }

  // Update progress
  updateProgress();

  // Render task grid
  renderTaskGrid();

  // Store last count for re-entry detection
  lastCompletedCount = getCompletedCount();
}

function renderTaskGrid() {
  const activity = getCurrentActivity();
  if (!activity) return;

  const grid = document.getElementById('task-grid');
  if (!grid) return;

  grid.innerHTML = activity.tasks.map((task, index) => `
    <div class="task-card ${task.completed ? 'is-complete' : ''}"
         data-task-id="${task.id}"
         style="--card-index: ${index}">
      <span class="task-card__icon">${task.icon}</span>
      <span class="task-card__name">${task.name}</span>
      ${task.completed ? `
        <div class="task-card__checkmark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <path d="M5 12l5 5L19 7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      ` : `
        <button class="btn btn--success btn--small task-card__btn">Done!</button>
      `}
    </div>
  `).join('');

  // Add click handlers
  grid.querySelectorAll('.task-card').forEach(card => {
    const taskId = card.dataset.taskId;
    const isComplete = card.classList.contains('is-complete');

    if (isComplete) {
      // Double-tap to uncomplete
      let lastTap = 0;
      card.addEventListener('click', () => {
        const now = Date.now();
        if (now - lastTap < 300) {
          uncompleteTask(taskId);
          renderTaskGrid();
          updateProgress();
        }
        lastTap = now;
      });
    } else {
      // Single tap to complete
      const btn = card.querySelector('.task-card__btn');
      if (btn) {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          handleTaskComplete(taskId, card);
        });
      }
      // Also allow clicking whole card
      card.addEventListener('click', async () => {
        handleTaskComplete(taskId, card);
      });
    }
  });

  // Stagger animation
  staggerChildren(grid);
}

const TASK_CHECKMARK_HTML = `
  <div class="task-card__checkmark">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
      <path d="M5 12l5 5L19 7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
`;

async function handleTaskComplete(taskId, cardElement) {
  // Complete the task
  const success = completeTask(taskId);
  if (!success) return;

  // Animate card
  animateTaskComplete(cardElement);

  // Replace Done button with tick after animation (same timing as is-complete in animateTaskComplete)
  setTimeout(() => {
    const btn = cardElement.querySelector('.task-card__btn');
    if (btn) btn.outerHTML = TASK_CHECKMARK_HTML;
  }, 400);

  // Haptic feedback
  triggerHaptic('success');

  // Show celebration
  const messages = ['Amazing!', 'Awesome!', 'Great job!', 'You did it!', 'Fantastic!'];
  const message = messages[Math.floor(Math.random() * messages.length)];
  await showMicroCelebration(message);

  // Check if all complete
  if (areAllTasksComplete()) {
    setTimeout(() => {
      showScreen('reward');
    }, 300);
  } else {
    // Update UI
    updateProgress();

    // Update companion speech
    const speech = document.getElementById('companion-speech');
    if (speech) {
      const completed = getCompletedCount();
      const total = getTotalCount();
      speech.textContent = getProgressEncouragement(completed, total);
    }
  }
}

function updateProgress() {
  const completed = getCompletedCount();
  const total = getTotalCount();
  const percent = getProgressPercent();

  // Update progress bar
  const fill = document.getElementById('progress-fill');
  if (fill) {
    fill.style.width = `${percent}%`;
  }

  // Update text
  const text = document.getElementById('progress-text');
  if (text) {
    text.innerHTML = `<span class="progress-text__count">${completed}</span> of <span class="progress-text__total">${total}</span> done!`;
  }

  // Update encouragement
  const encouragement = document.getElementById('progress-encouragement');
  if (encouragement) {
    const messages = {
      0: "You've got this!",
      1: "Great start!",
      2: "Keep it up!",
      3: "Halfway there!",
      4: "Almost done!",
      5: "So close!",
    };
    const remaining = total - completed;
    encouragement.textContent = remaining === 0 ? "All done!" : (messages[completed] || "You're doing great!");
  }
}

// =========================================
// REWARD SCREEN
// =========================================

function renderRewardScreen() {
  const profile = getCurrentProfile();
  const activity = getCurrentActivity();
  const settings = getSettings();

  if (!activity) return;

  // Render celebrating character
  const characterContainer = document.getElementById('reward-character');
  if (characterContainer) {
    renderCharacter(characterContainer, settings.characterType);
    characterContainer.classList.remove('character--bounce');
    characterContainer.classList.add('character--celebrate');
  }

  // Update subtitle
  const subtitle = document.getElementById('reward-subtitle');
  if (subtitle && profile) {
    subtitle.textContent = `${profile.kidName} is a ${activity.name} Champion!`;
  }

  // Update reward content
  const rewardContent = document.getElementById('reward-content');
  if (rewardContent && activity.reward) {
    if (activity.reward.type === 'message') {
      rewardContent.innerHTML = `<p>${activity.reward.content}</p>`;
    } else if (activity.reward.type === 'image') {
      rewardContent.innerHTML = `<img src="${activity.reward.content}" alt="Reward" style="max-width: 100%; border-radius: 12px;">`;
    }
  }

  // Update date
  const dateEl = document.getElementById('reward-date');
  if (dateEl) {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    dateEl.innerHTML = `<span class="check-icon">✓</span> Completed ${today}`;
  }

  // Trigger celebration
  const confettiContainer = document.getElementById('reward-confetti');
  if (confettiContainer) {
    setTimeout(() => {
      triggerCelebration(confettiContainer);
      playSound('reward');
    }, 300);
  }
}

// =========================================
// PARENT CONFIGURATION
// =========================================

let editingProfileId = null;
let editingActivityId = null;

function renderParentScreen() {
  renderProfileList();
}

function renderProfileList() {
  const listContainer = document.getElementById('profile-list');
  if (!listContainer) return;

  const profiles = appState.getState().profiles;

  listContainer.innerHTML = profiles.map(profile => `
    <div class="profile-item" data-profile-id="${profile.id}">
      <div class="profile-item__color" style="background: ${profile.backgroundColor}"></div>
      <div class="profile-item__info">
        <span class="profile-item__name">${profile.kidName}</span>
        <span class="profile-item__meta">${profile.activities.length} activities</span>
      </div>
      <span class="profile-item__arrow">→</span>
    </div>
  `).join('');

  // Add click handlers
  listContainer.querySelectorAll('.profile-item').forEach(item => {
    item.addEventListener('click', () => {
      editingProfileId = item.dataset.profileId;
      openProfileModal(editingProfileId);
    });
  });
}

function openProfileModal(profileId) {
  const profiles = appState.getState().profiles;
  const profile = profiles.find(p => p.id === profileId);
  if (!profile) return;

  const modal = document.getElementById('edit-profile-modal');
  const title = document.getElementById('modal-title');
  const nameInput = document.getElementById('kid-name');
  const colorPicker = document.getElementById('color-picker');
  const activityEditor = document.getElementById('activity-editor');

  if (title) title.textContent = profileId ? 'Edit Kid' : 'Add Kid';
  if (nameInput) nameInput.value = profile.kidName;

  // Set selected color
  if (colorPicker) {
    colorPicker.querySelectorAll('.color-swatch').forEach(swatch => {
      swatch.classList.toggle('is-selected', swatch.dataset.color === profile.backgroundColor);
    });
  }

  // Render activities
  if (activityEditor) {
    activityEditor.innerHTML = profile.activities.map(activity => `
      <div class="activity-editor-item" data-activity-id="${activity.id}">
        <span class="activity-editor-item__name">${activity.name}</span>
        <span class="activity-editor-item__count">${activity.tasks.length} tasks</span>
        <button type="button" class="activity-editor-item__duplicate" title="Duplicate activity" aria-label="Duplicate activity">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        </button>
        <span class="activity-editor-item__arrow">→</span>
      </div>
    `).join('');

    // Add click handlers
    activityEditor.querySelectorAll('.activity-editor-item').forEach(item => {
      const activityId = item.dataset.activityId;

      // Duplicate button: duplicate then open the copy for editing
      const duplicateBtn = item.querySelector('.activity-editor-item__duplicate');
      duplicateBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const newActivity = appState.duplicateActivity(activityId, editingProfileId);
        if (newActivity) {
          // Re-render activity list so the new one appears
          openProfileModal(editingProfileId);
          // Open the new activity in the edit modal so they can rename/tweak
          editingActivityId = newActivity.id;
          openActivityModal(newActivity.id);
        }
      });

      // Row click: open activity for editing
      item.addEventListener('click', (e) => {
        if (e.target.closest('.activity-editor-item__duplicate')) return;
        editingActivityId = activityId;
        openActivityModal(activityId);
      });
    });
  }

  modal?.classList.remove('is-hidden');
}

// Comprehensive emoji set for the task icon picker (all categories)
const taskEmojis = [
  // Smileys & emotion
  '😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '🥸', '😎', '🤓', '🧐', '😕', '😟', '🙁', '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬', '😈', '👿', '💀', '☠️', '💩', '🤡', '👹', '👺', '👻', '👽', '👾', '🤖', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾',
  // Gestures & hands
  '👋', '🤚', '🖐', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '✍️', '💅', '🤳', '💪', '🦾', '🦿', '🦵', '🦶', '👂', '🦻', '👃', '🧠', '🫀', '🫁', '🦷', '🦴', '👀', '👁', '👅', '👄', '💋', '🩸',
  // People & family
  '👶', '👧', '🧒', '👦', '👩', '🧑', '👨', '👩‍🦱', '🧑‍🦱', '👨‍🦱', '👩‍🦰', '🧑‍🦰', '👨‍🦰', '👱‍♀️', '👱', '👱‍♂️', '👩‍🦳', '🧑‍🦳', '👨‍🦳', '👩‍🦲', '🧑‍🦲', '👨‍🦲', '🧔', '👵', '🧓', '👴', '👲', '👳‍♀️', '👳', '👳‍♂️', '🧕', '👮‍♀️', '👮', '👮‍♂️', '👷‍♀️', '👷', '👷‍♂️', '💂‍♀️', '💂', '💂‍♂️', '🕵️‍♀️', '🕵️', '🕵️‍♂️', '👩‍⚕️', '🧑‍⚕️', '👨‍⚕️', '👩‍🌾', '🧑‍🌾', '👨‍🌾', '👩‍🍳', '🧑‍🍳', '👨‍🍳', '👩‍🎓', '🧑‍🎓', '👨‍🎓', '👩‍🎤', '🧑‍🎤', '👨‍🎤', '👩‍🏫', '🧑‍🏫', '👨‍🏫', '👩‍🏭', '🧑‍🏭', '👨‍🏭', '👩‍💻', '🧑‍💻', '👨‍💻', '👩‍💼', '🧑‍💼', '👨‍💼', '👩‍🔧', '🧑‍🔧', '👨‍🔧', '👩‍🔬', '🧑‍🔬', '👨‍🔬', '👩‍🎨', '🧑‍🎨', '👨‍🎨', '👩‍🚒', '🧑‍🚒', '👨‍🚒', '👩‍✈️', '🧑‍✈️', '👨‍✈️', '👩‍🚀', '🧑‍🚀', '👨‍🚀', '👩‍⚖️', '🧑‍⚖️', '👨‍⚖️', '👰‍♀️', '👰', '👰‍♂️', '🤵‍♀️', '🤵', '🤵‍♂️', '👸', '🤴', '🥷', '🦸‍♀️', '🦸', '🦸‍♂️', '🦹‍♀️', '🦹', '🦹‍♂️', '🤶', '🎅', '🧙‍♀️', '🧙', '🧙‍♂️', '🧝‍♀️', '🧝', '🧝‍♂️', '🧛‍♀️', '🧛', '🧛‍♂️', '🧜‍♀️', '🧜', '🧜‍♂️', '🧞‍♀️', '🧞', '🧞‍♂️', '🧟‍♀️', '🧟', '🧟‍♂️', '💆‍♀️', '💆', '💆‍♂️', '💇‍♀️', '💇', '💇‍♂️', '🚶‍♀️', '🚶', '🚶‍♂️', '🧍‍♀️', '🧍', '🧍‍♂️', '🧎‍♀️', '🧎', '🧎‍♂️', '🏃‍♀️', '🏃', '🏃‍♂️', '💃', '🕺', '🕴', '👯‍♀️', '👯', '👯‍♂️', '🧖‍♀️', '🧖', '🧖‍♂️', '🧗‍♀️', '🧗', '🧗‍♂️', '🤸‍♀️', '🤸', '🤸‍♂️', '⛹️‍♀️', '⛹️', '⛹️‍♂️', '🤾‍♀️', '🤾', '🤾‍♂️', '🏌️‍♀️', '🏌️', '🏌️‍♂️', '🏇', '⛷', '🏂', '🏋️‍♀️', '🏋️', '🏋️‍♂️', '🤼‍♀️', '🤼', '🤼‍♂️', '👭', '🧑‍🤝‍🧑', '👫', '👬', '💏', '👩‍❤️‍💋‍👨', '🧑‍❤️‍💋‍🧑', '👨‍❤️‍💋‍👨', '👩‍❤️‍💋‍👩', '💑', '👩‍❤️‍👨', '🧑‍❤️‍🧑', '👨‍❤️‍👨', '👩‍❤️‍👩', '👪', '👨‍👩‍👦', '👨‍👩‍👧', '👨‍👩‍👧‍👦', '👨‍👩‍👦‍👦', '👨‍👩‍👧‍👧', '👩‍👩‍👦', '👩‍👩‍👧', '👩‍👩‍👧‍👦', '👩‍👩‍👦‍👦', '👩‍👩‍👧‍👧', '👨‍👨‍👦', '👨‍👨‍👧', '👨‍👨‍👧‍👦', '👨‍👨‍👦‍👦', '👨‍👨‍👧‍👧', '👩‍👦', '👩‍👧', '👩‍👧‍👦', '👩‍👦‍👦', '👩‍👧‍👧', '👨‍👦', '👨‍👧', '👨‍👧‍👦', '👨‍👦‍👦', '👨‍👧‍👧', '🧶', '🪢', '🧵', '🪡', '🧥', '🥋', '👔', '👕', '👖', '🩲', '🩳', '👗', '👘', '🥻', '🩱', '👙', '👚', '👛', '👜', '👝', '🛍', '🎒', '🩴', '👞', '👟', '🥾', '🥿', '👠', '👡', '👢', '👑', '👒', '🎩', '🎓', '🧢', '🪖', '⛑', '📿', '💄', '💍', '💎',
  // Animals
  '🐶', '🐕', '🦮', '🐕‍🦺', '🐩', '🐺', '🦊', '🦝', '🐱', '🐈', '🐈‍⬛', '🦁', '🐯', '🐅', '🐆', '🐴', '🐎', '🦄', '🦓', '🦌', '🦬', '🐮', '🐂', '🐃', '🐄', '🐷', '🐖', '🐗', '🐽', '🐏', '🐑', '🐐', '🐪', '🐫', '🦙', '🦒', '🐘', '🦣', '🦏', '🦛', '🐭', '🐁', '🐀', '🐹', '🐰', '🐇', '🐿', '🦫', '🦔', '🦇', '🐻', '🐻‍❄️', '🐨', '🐼', '🦥', '🦦', '🦨', '🦘', '🦡', '🐾', '🦃', '🐔', '🐓', '🐣', '🐤', '🐥', '🐦', '🐧', '🕊', '🦅', '🦆', '🦢', '🦉', '🦤', '🪶', '🦩', '🦚', '🦜', '🐦‍⬛', '🐸', '🐊', '🐢', '🦎', '🐍', '🐲', '🐉', '🦕', '🦖', '🐳', '🐋', '🐬', '🦭', '🐟', '🐠', '🐡', '🦈', '🐙', '🐚', '🪸', '🪼', '🦑', '🦐', '🦞', '🦀', '🦪', '🐌', '🦋', '🐛', '🐜', '🐝', '🪲', '🐞', '🦗', '🪳', '🕷', '🕸', '🦂', '🦟', '🪰', '🪱', '🦠',
  // Food & drink
  '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶', '🫑', '🌽', '🥕', '🫒', '🧄', '🧅', '🥔', '🍠', '🥐', '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🦴', '🌭', '🍔', '🍟', '🍕', '🫓', '🥪', '🥙', '🧆', '🌮', '🌯', '🫔', '🥗', '🥘', '🫕', '🥫', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🦪', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥮', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '☕', '🫖', '🍵', '🍶', '🍾', '🍷', '🍸', '🍹', '🍺', '🍻', '🥂', '🥃', '🥤', '🧋', '🧃', '🧉', '🧊',
  // Activities & sports
  '⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅', '⛳', '🪁', '🏹', '🎣', '🤿', '🥊', '🥋', '🎽', '🛹', '🛼', '🛷', '⛸', '🥌', '🎿', '⛷', '🏂', '🪂', '🏋️', '🤸', '⛹️', '🤾', '🏌️', '🏇', '🏊', '🤽', '🏄', '🚣', '🧗', '🚵', '🚴', '🏆', '🥇', '🥈', '🥉', '🏅', '🎖', '🏵', '🎗', '🎀', '🎁', '🎪', '🎭', '🩰', '🎨', '🎬', '🎤', '🎧', '🎼', '🎹', '🥁', '🪘', '🎷', '🎺', '🪗', '🎸', '🪕', '🎻', '🪕', '🎲', '♟', '🎯', '🎳', '🎮', '🕹', '🎰', '🧩', '🃏', '🀄', '🎴', '🃏', '🪄', '🪅', '🎭', '🖼', '🎨', '🪆', '✏️', '✒️', '🖌', '🖍', '📝', '💼', '📁', '📂', '📅', '📆', '📇', '📈', '📉', '📊', '📋', '📌', '📍', '📎', '🖇', '📏', '📐', '✂️', '🗃', '🗄', '🗑', '🔒', '🔓', '🔑', '🔨', '🪛', '⛏', '🪚', '🔧', '🔩', '⚙️', '🗜', '⚖️', '🦯', '🔗', '⛓', '🪝', '🧰', '🪜', '⚗️', '🛠', '🧲', '🔫', '🪤', '🧪', '🧫', '🧬', '🔬', '🔭', '📡', '💉', '🩺', '💊', '🩹', '🩼', '🩺', '🩹', '🩼', '🧴', '🪥', '🪒', '🧽', '🪣', '🧹', '🛁', '🛀', '🪥', '🪒', '🧼', '🪥', '🪒', '🪥', '🪒', '🧽', '🪣', '🧺', '🛒', '📦', '🪤', '🏷', '💡', '🔦', '🪔', '📔', '📕', '📗', '📘', '📙', '📚', '📓', '📒', '📃', '📜', '📄', '📰', '🗞', '📑', '🔖', '🏷', '💰', '🪙', '💴', '💵', '💶', '💷', '💸', '💳', '🧾', '💹', '✉️', '📧', '📨', '📩', '📤', '📥', '📦', '📫', '📪', '📬', '📭', '📮', '📯', '📭', '📮', '📯', '📭', '📮', '📯', '🗳', '✏️', '✒️', '🖋', '🖊', '🖌', '🖍', '📝', '💼', '📁', '📂', '🗂', '📅', '📆', '🗒', '🗓', '📇', '📈', '📉', '📊', '📋', '📌', '📍', '📎', '🖇', '📏', '📐', '✂️', '🗃', '🗄', '🗑', '🔒', '🔓', '🔑', '🔨', '🪛', '⛏', '🪚', '🔧', '🔩', '⚙️', '🗜', '⚖️', '🦯', '🔗', '⛓', '🪝', '🧰', '🪜', '⚗️', '🛠', '🧲', '🔫', '🪤', '🧪', '🧫', '🧬', '🔬', '🔭', '📡', '💉', '🩺', '💊', '🩹', '🩼', '🩺', '🩹', '🩼', '🧴', '🪥', '🪒', '🧽', '🪣', '🧹', '🛁', '🛀', '🪥', '🪒', '🧼', '🪥', '🪒', '🪥', '🪒', '🧽', '🪣', '🧺', '🛒', '📦', '🪤', '🏷', '💡', '🔦', '🪔',
  // Travel & places
  '🚗', '🚕', '🚙', '🚌', '🚎', '🏎', '🚓', '🚑', '🚒', '🚐', '🛻', '🚚', '🚛', '🚜', '🏍', '🛵', '🚲', '🛴', '🛹', '🚏', '🛣', '🛤', '🛢', '⛽', '🛞', '🚨', '🚥', '🚦', '🛑', '🚧', '⚓', '🛟', '⛵', '🛶', '🚤', '🛳', '⛴', '🛥', '🚢', '✈️', '🛩', '🛫', '🛬', '🪂', '💺', '🛰', '🚀', '🛸', '🚁', '🛶', '⛵', '🛶', '🚤', '🛳', '⛴', '🛥', '🚢', '✈️', '🛩', '🛫', '🛬', '🪂', '💺', '🛰', '🚀', '🛸', '🚁', '⌛', '⏳', '⌚', '⏰', '⏱', '⏲', '🕰', '🕛', '🕧', '🕐', '🕜', '🕑', '🕝', '🕒', '🕞', '🕓', '🕟', '🕔', '🕠', '🕕', '🕡', '🕖', '🕢', '🕗', '🕣', '🕘', '🕤', '🕙', '🕥', '🕚', '🕦', '🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘', '🌙', '🌚', '🌛', '🌜', '🌡', '☀️', '🌝', '🌞', '🪐', '⭐', '🌟', '💫', '✨', '🌠', '🌌', '☁️', '⛅', '⛈', '🌤', '🌥', '🌦', '🌧', '🌨', '🌩', '🌪', '🌫', '🌬', '🌈', '🔇', '🔈', '🔉', '🔊', '📢', '📣', '📯', '🔔', '🔕', '🎼', '🎵', '🎶', '🎙', '🎚', '🎛', '🎤', '🎧', '📻', '🎷', '🪗', '🎸', '🎹', '🎺', '🎻', '🪕', '🥁', '🪘', '🪇', '🪈', '🔔', '🔕', '🪇', '🪈', '📱', '📲', '☎️', '📞', '📟', '📠', '🔋', '🔌', '💻', '🖥', '🖨', '⌨️', '🖱', '🖲', '💽', '💾', '💿', '📀', '🧮', '🎰', '🃏', '🎴', '🀄', '🎯', '🪀', '🪁', '🎳', '🎮', '🎲', '🧩', '♟', '🃏', '🀄', '🎯', '🪀', '🪁', '🎳', '🎮', '🎲', '🧩', '♟',
  // Symbols & misc
  '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐', '⛎', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '🆔', '⚛️', '🉑', '☢️', '☣️', '📴', '📳', '🈶', '🈚', '🈸', '🈺', '🈷️', '✴️', '🆚', '💮', '🉐', '㊙️', '㊗️', '🈴', '🈵', '🈹', '🈲', '🅰️', '🅱️', '🆎', '🆑', '🅾️', '🆘', '❌', '⭕', '🛑', '⛔', '📛', '🚫', '💯', '💢', '💥', '💫', '💦', '💨', '🕳', '💣', '💬', '👁‍🗨', '🗯', '💭', '💤', '👋', '🤚', '🖐', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '✅', '✔️', '☑️', '❌', '❎', '➖', '➕', '➗', '✖️', '♾️', '💲', '💱', '™️', '©️', '®️', '🔝', '🔙', '🔛', '🔜', '🔚', '⚠️', '🚸', '⛔', '🚫', '🚳', '🚭', '🚯', '🚱', '🚷', '📵', '🔞', '🔃', '🔄', '🔙', '🔛', '🔜', '🔚', '♻️', '✳️', '❇️', '‼️', '⁉️', '❓', '❔', '❗', '〰️', '💱', '➿', '🔰', '🔱', '⭕', '✅', '☑️', '✔️', '❌', '❎', '➖', '➕', '➗', '✖️', '♾️', '💲', '💱', '™️', '©️', '®️', '🔝', '🔙', '🔛', '🔜', '🔚', '➡️', '⬆️', '⬇️', '⬅️', '↗️', '↘️', '↙️', '↖️', '↕️', '↔️', '🔄', '↪️', '↩️', '⤴️', '⤵️', '🔀', '🔁', '🔂', '🔄', '🔃', '🎵', '🎶', '➕', '➖', '➗', '✖️', '♾️', '💲', '💱', '™️', '©️', '®️', '🔝', '🔙', '🔛', '🔜', '🔚', '✨', '🌟', '💫', '⭐', '🔥', '💯', '👍', '👎', '👏', '🙌', '👋', '🤚', '🖐', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙'
];

let currentEmojiPicker = null;

function openActivityModal(activityId) {
  const profile = appState.getState().profiles.find(p => p.id === editingProfileId);
  if (!profile) return;

  const activity = profile.activities.find(a => a.id === activityId);
  if (!activity) return;

  const modal = document.getElementById('edit-activity-modal');
  const title = document.getElementById('activity-modal-title');
  const nameInput = document.getElementById('activity-name');
  const taskEditor = document.getElementById('task-editor');
  const rewardMessage = document.getElementById('reward-message');

  if (title) title.textContent = activityId ? 'Edit Activity' : 'Add Activity';
  if (nameInput) nameInput.value = activity.name;
  if (rewardMessage) rewardMessage.value = activity.reward?.content || '';

  // Render tasks
  renderTaskEditor(taskEditor, activity.tasks);

  modal?.classList.remove('is-hidden');
}

function renderTaskEditor(taskEditor, tasks) {
  if (!taskEditor) return;

  taskEditor.innerHTML = tasks.map((task, index) => `
    <div class="task-editor-item" data-task-index="${index}" draggable="true">
      <span class="task-editor-item__drag">⋮⋮</span>
      <span class="task-editor-item__icon" data-emoji="${task.icon}" draggable="false">${task.icon}</span>
      <input type="text" class="task-editor-item__input" value="${task.name}" data-field="name">
      <button type="button" class="task-editor-item__delete" title="Delete task">✕</button>
    </div>
  `).join('');

  // Setup all task item handlers
  taskEditor.querySelectorAll('.task-editor-item').forEach(item => {
    setupTaskItemHandlers(item);
  });
}

function setupTaskItemHandlers(item) {
  // Delete handler
  const deleteBtn = item.querySelector('.task-editor-item__delete');
  deleteBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    item.remove();
  });

  // Emoji picker handler
  const iconEl = item.querySelector('.task-editor-item__icon');
  iconEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    openEmojiPicker(iconEl);
  });

  // Drag handlers
  item.addEventListener('dragstart', handleDragStart);
  item.addEventListener('dragend', handleDragEnd);
  item.addEventListener('dragover', handleDragOver);
  item.addEventListener('dragenter', handleDragEnter);
  item.addEventListener('dragleave', handleDragLeave);
  item.addEventListener('drop', handleDrop);
}

// =========================================
// EMOJI PICKER
// =========================================

function openEmojiPicker(iconElement) {
  // Close any existing picker
  closeEmojiPicker();

  const picker = document.createElement('div');
  picker.className = 'emoji-picker';
  const uniqueEmojis = [...new Set(taskEmojis)];
  picker.innerHTML = uniqueEmojis.map(emoji =>
    `<button type="button" class="emoji-picker__item" data-emoji="${emoji}">${emoji}</button>`
  ).join('');

  // Position picker
  const rect = iconElement.getBoundingClientRect();
  picker.style.position = 'fixed';
  picker.style.top = `${rect.bottom + 5}px`;
  picker.style.left = `${Math.max(10, rect.left - 100)}px`;

  // Handle emoji selection
  picker.addEventListener('click', (e) => {
    const btn = e.target.closest('.emoji-picker__item');
    if (btn) {
      const emoji = btn.dataset.emoji;
      iconElement.textContent = emoji;
      iconElement.dataset.emoji = emoji;
      closeEmojiPicker();
    }
  });

  document.body.appendChild(picker);
  currentEmojiPicker = picker;

  // Close picker when clicking outside (defer so same-tick click on emoji button is handled first on desktop)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (currentEmojiPicker) {
        document.addEventListener('click', closeEmojiPickerOnOutsideClick, true);
      }
    });
  });
}

function closeEmojiPicker() {
  if (currentEmojiPicker) {
    currentEmojiPicker.remove();
    currentEmojiPicker = null;
    document.removeEventListener('click', closeEmojiPickerOnOutsideClick, true);
  }
}

function closeEmojiPickerOnOutsideClick(e) {
  if (currentEmojiPicker && !currentEmojiPicker.contains(e.target) && !e.target.closest('.task-editor-item__icon')) {
    closeEmojiPicker();
  }
}

// =========================================
// DRAG AND DROP REORDERING
// =========================================

let draggedItem = null;

function handleDragStart(e) {
  // Don't start drag when clicking icon, delete, or input (so those clicks work on desktop)
  if (e.target.closest('.task-editor-item__icon, .task-editor-item__delete, .task-editor-item__input')) {
    e.preventDefault();
    return;
  }
  draggedItem = this;
  this.classList.add('is-dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', ''); // Required for Firefox
}

function handleDragEnd(e) {
  this.classList.remove('is-dragging');
  // Remove drag-over class from all items
  document.querySelectorAll('.task-editor-item').forEach(item => {
    item.classList.remove('drag-over');
  });
  draggedItem = null;
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

function handleDragEnter(e) {
  e.preventDefault();
  if (this !== draggedItem) {
    this.classList.add('drag-over');
  }
}

function handleDragLeave(e) {
  this.classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  e.stopPropagation();

  if (draggedItem && this !== draggedItem) {
    const taskEditor = this.parentNode;
    const allItems = [...taskEditor.querySelectorAll('.task-editor-item')];
    const draggedIndex = allItems.indexOf(draggedItem);
    const targetIndex = allItems.indexOf(this);

    if (draggedIndex < targetIndex) {
      // Moving down - insert after target
      this.parentNode.insertBefore(draggedItem, this.nextSibling);
    } else {
      // Moving up - insert before target
      this.parentNode.insertBefore(draggedItem, this);
    }
  }

  this.classList.remove('drag-over');
  return false;
}

function closeModals() {
  document.getElementById('edit-profile-modal')?.classList.add('is-hidden');
  document.getElementById('edit-activity-modal')?.classList.add('is-hidden');
}

function saveProfile() {
  const nameInput = document.getElementById('kid-name');
  const colorPicker = document.getElementById('color-picker');

  const name = nameInput?.value?.trim() || 'Kid';
  const selectedColor = colorPicker?.querySelector('.color-swatch.is-selected');
  const color = selectedColor?.dataset.color || '#7BB3F0';

  if (editingProfileId) {
    appState.updateProfile(editingProfileId, {
      kidName: name,
      backgroundColor: color
    });
  }

  closeModals();
  renderProfileList();
}

function saveActivity() {
  const nameInput = document.getElementById('activity-name');
  const taskEditor = document.getElementById('task-editor');
  const rewardMessage = document.getElementById('reward-message');

  const name = nameInput?.value?.trim() || 'Activity';
  const rewardContent = rewardMessage?.value?.trim() || 'Great job!';

  // Gather tasks
  const tasks = [];
  taskEditor?.querySelectorAll('.task-editor-item').forEach((item, index) => {
    const input = item.querySelector('.task-editor-item__input');
    const iconEl = item.querySelector('.task-editor-item__icon');
    tasks.push({
      id: `task-${Date.now()}-${index}`,
      name: input?.value || 'Task',
      icon: iconEl?.textContent || '✨',
      completed: false
    });
  });

  if (editingActivityId) {
    appState.updateActivity(editingActivityId, {
      name,
      tasks,
      reward: { type: 'message', content: rewardContent }
    });
  }

  closeModals();
  openProfileModal(editingProfileId);
}

// =========================================
// PROFILE INDICATOR
// =========================================

function updateProfileIndicator() {
  const indicator = document.getElementById('profile-indicator');
  const profileCount = appState.getProfileCount();

  if (!indicator) return;

  // Hide if only one profile
  if (profileCount <= 1) {
    indicator.classList.add('is-hidden');
    return;
  }

  indicator.classList.remove('is-hidden');

  const profile = getCurrentProfile();
  const nameEl = indicator.querySelector('.profile-indicator__name');
  const dotsContainer = indicator.querySelector('.profile-indicator__dots');

  if (nameEl && profile) {
    nameEl.textContent = profile.kidName;
  }

  if (dotsContainer) {
    const currentIndex = appState.getState().currentProfileIndex;
    dotsContainer.innerHTML = Array.from({ length: profileCount }, (_, i) =>
      `<span class="profile-indicator__dot ${i === currentIndex ? 'is-active' : ''}"></span>`
    ).join('');
  }
}

// =========================================
// EVENT HANDLERS
// =========================================

function setupEventListeners() {
  // Start button (only visible when single activity; multi-activity uses list on start screen)
  document.getElementById('start-btn')?.addEventListener('click', () => {
    showScreen('tasks');
  });

  // Reset button
  document.getElementById('reset-btn')?.addEventListener('click', () => {
    document.getElementById('reset-confirm')?.classList.remove('is-hidden');
  });

  // Reset confirmation
  document.getElementById('reset-cancel')?.addEventListener('click', () => {
    document.getElementById('reset-confirm')?.classList.add('is-hidden');
  });

  document.getElementById('reset-confirm-btn')?.addEventListener('click', () => {
    resetCurrentActivity();
    document.getElementById('reset-confirm')?.classList.add('is-hidden');
    renderTaskGrid();
    updateProgress();
  });

  // Finish button (reward screen)
  document.getElementById('finish-btn')?.addEventListener('click', () => {
    resetCurrentActivity();
    showScreen('start');
  });

  // Parent mode exit
  document.getElementById('exit-parent-btn')?.addEventListener('click', () => {
    showScreen(determineScreen());
  });

  // Profile modal
  document.getElementById('close-modal-btn')?.addEventListener('click', closeModals);
  document.getElementById('save-profile-btn')?.addEventListener('click', saveProfile);
  document.getElementById('delete-profile-btn')?.addEventListener('click', () => {
    if (editingProfileId && appState.deleteProfile(editingProfileId)) {
      closeModals();
      renderProfileList();
    }
  });

  // Activity modal
  document.getElementById('close-activity-modal-btn')?.addEventListener('click', () => {
    document.getElementById('edit-activity-modal')?.classList.add('is-hidden');
  });
  document.getElementById('save-activity-btn')?.addEventListener('click', saveActivity);
  document.getElementById('delete-activity-btn')?.addEventListener('click', () => {
    if (editingActivityId && appState.deleteActivity(editingActivityId)) {
      document.getElementById('edit-activity-modal')?.classList.add('is-hidden');
      openProfileModal(editingProfileId);
    }
  });

  // Add kid button
  document.getElementById('add-kid-btn')?.addEventListener('click', () => {
    const newProfile = appState.addProfile();
    if (newProfile) {
      editingProfileId = newProfile.id;
      openProfileModal(newProfile.id);
    }
  });

  // Add activity button
  document.getElementById('add-activity-btn')?.addEventListener('click', () => {
    const newActivity = appState.addActivity(editingProfileId);
    if (newActivity) {
      editingActivityId = newActivity.id;
      openActivityModal(newActivity.id);
    }
  });

  // Add task button
  document.getElementById('add-task-btn')?.addEventListener('click', () => {
    const taskEditor = document.getElementById('task-editor');
    if (taskEditor) {
      const index = taskEditor.children.length;
      const taskHtml = `
        <div class="task-editor-item" data-task-index="${index}" draggable="true">
          <span class="task-editor-item__drag">⋮⋮</span>
          <span class="task-editor-item__icon" data-emoji="✨" draggable="false">✨</span>
          <input type="text" class="task-editor-item__input" value="New Task" data-field="name">
          <button type="button" class="task-editor-item__delete" title="Delete task">✕</button>
        </div>
      `;
      taskEditor.insertAdjacentHTML('beforeend', taskHtml);

      // Setup handlers for new item (including emoji picker and drag)
      const newItem = taskEditor.lastElementChild;
      setupTaskItemHandlers(newItem);

      // Focus the input
      newItem.querySelector('.task-editor-item__input')?.focus();
    }
  });

  // Color picker
  document.getElementById('color-picker')?.addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (swatch) {
      document.querySelectorAll('#color-picker .color-swatch').forEach(s => s.classList.remove('is-selected'));
      swatch.classList.add('is-selected');
    }
  });

  // Triple-tap for parent mode
  document.body.addEventListener('click', (e) => {
    // Don't trigger on buttons or interactive elements
    if (e.target.closest('button, input, textarea, .task-card, .activity-item, .profile-item, .modal, .color-swatch')) {
      return;
    }

    tripleTapCount++;
    clearTimeout(tripleTapTimer);

    if (tripleTapCount >= 3) {
      tripleTapCount = 0;
      showScreen('parent');
    } else {
      tripleTapTimer = setTimeout(() => {
        tripleTapCount = 0;
      }, 500);
    }
  });

  // Swipe for profile switching
  let touchStartX = 0;
  let touchEndX = 0;

  document.body.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.body.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const threshold = 100;
    const diff = touchEndX - touchStartX;

    if (Math.abs(diff) < threshold) return;
    if (currentScreen === 'parent') return; // No swipe in parent mode
    if (appState.getProfileCount() <= 1) return; // Need multiple profiles

    if (diff > 0) {
      appState.prevProfile();
    } else {
      appState.nextProfile();
    }

    showScreen(determineScreen());
  }

  // Modal backdrop clicks
  document.querySelectorAll('.modal__backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', closeModals);
  });

  document.querySelectorAll('.confirm-dialog__backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', () => {
      document.getElementById('reset-confirm')?.classList.add('is-hidden');
    });
  });
}

// =========================================
// RE-ENTRY HANDLING
// =========================================

function handleReentry(timeAway) {
  if (currentScreen !== 'tasks') return;

  const currentCount = getCompletedCount();

  // If progress was made, show encouragement
  if (currentCount > lastCompletedCount) {
    const settings = getSettings();
    const message = `${settings.characterName || 'Buddy'} saw you do it!`;
    showReentryToast(message);
  } else if (timeAway > 60000) { // More than 1 minute away
    showReentryToast('Welcome back!');
  }

  lastCompletedCount = currentCount;

  // Update companion speech
  const speech = document.getElementById('companion-speech');
  if (speech) {
    speech.textContent = getEncouragement('reentry');
    document.querySelector('.task-companion')?.classList.add('is-speaking');
    setTimeout(() => {
      document.querySelector('.task-companion')?.classList.remove('is-speaking');
    }, 3000);
  }
}

// =========================================
// INITIALIZATION
// =========================================

function init() {
  console.log('ADHD Task Helper initializing...');

  // Setup event listeners
  setupEventListeners();

  // Subscribe to state changes
  subscribe((state, event) => {
    if (event.type === 'reentry') {
      handleReentry(event.timeAway);
    }
  });

  // Show initial screen
  showScreen(determineScreen());

  console.log('ADHD Task Helper ready!');
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
