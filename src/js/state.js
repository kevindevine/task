/**
 * ADHD Task Helper - State Management
 * Handles localStorage persistence and app state
 */

const STORAGE_KEY = 'task-helper-state';
const STORAGE_VERSION = 3;

// Default state for new installations
const defaultState = {
  version: STORAGE_VERSION,
  currentProfileIndex: 0,
  profiles: [
    {
      id: 'profile-1',
      kidName: 'Kid 1',
      backgroundColor: '#7BB3F0',
      currentActivityId: 'activity-1',
      activities: [
        {
          id: 'activity-1',
          name: 'Saturday Gymnastics',
          tasks: [
            { id: 'task-1', name: 'Brush hair', icon: '💇', completed: false },
            { id: 'task-2', name: 'Eat breakfast', icon: '🥣', completed: false },
            { id: 'task-3', name: 'Get dressed', icon: '👕', completed: false },
            { id: 'task-4', name: 'Fill water bottle', icon: '💧', completed: false },
            { id: 'task-5', name: 'Put on shoes', icon: '👟', completed: false },
            { id: 'task-6', name: 'Pack gym bag', icon: '🎒', completed: false },
          ],
          reward: {
            type: 'message',
            content: 'Amazing job! Ice cream after gymnastics! 🍦'
          }
        }
      ]
    }
  ],
  settings: {
    soundEnabled: true,
    characterType: 'koala',
    characterName: 'Buddy'
  }
};

class AppState {
  constructor() {
    this.state = this._loadState();
    this.listeners = new Set();
    this._lastFocusTime = Date.now();
    this._setupVisibilityListener();
  }

  /**
   * Load state from localStorage or return default
   */
  _loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migration if needed
        if (parsed.version !== STORAGE_VERSION) {
          return this._migrateState(parsed);
        }
        return parsed;
      }
    } catch (error) {
      console.error('Failed to load state:', error);
    }
    return JSON.parse(JSON.stringify(defaultState));
  }

  /**
   * Migrate old state versions
   */
  _migrateState(oldState) {
    console.log('Migrating state from version', oldState.version, 'to', STORAGE_VERSION);
    // For now, just use default state if version mismatch
    // In production, would have proper migration logic
    const newState = JSON.parse(JSON.stringify(defaultState));
    // Preserve any compatible data
    if (oldState.settings) {
      newState.settings = { ...newState.settings, ...oldState.settings };
    }
    return newState;
  }

  /**
   * Save current state to localStorage
   */
  _saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this._notifyListeners();
    } catch (error) {
      console.error('Failed to save state:', error);
    }
  }

  /**
   * Setup visibility change listener for re-entry
   */
  _setupVisibilityListener() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        const timeAway = Date.now() - this._lastFocusTime;
        this._notifyListeners({ type: 'reentry', timeAway });
      } else {
        this._lastFocusTime = Date.now();
      }
    });
  }

  /**
   * Notify all listeners of state change
   */
  _notifyListeners(event = { type: 'change' }) {
    this.listeners.forEach(listener => listener(this.state, event));
  }

  /**
   * Subscribe to state changes
   */
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Get a deep copy of current state
   */
  getState() {
    return JSON.parse(JSON.stringify(this.state));
  }

  // =========================================
  // PROFILE METHODS
  // =========================================

  getCurrentProfile() {
    return this.state.profiles[this.state.currentProfileIndex];
  }

  getProfileCount() {
    return this.state.profiles.length;
  }

  setCurrentProfileIndex(index) {
    if (index >= 0 && index < this.state.profiles.length) {
      this.state.currentProfileIndex = index;
      this._saveState();
    }
  }

  nextProfile() {
    const next = (this.state.currentProfileIndex + 1) % this.state.profiles.length;
    this.setCurrentProfileIndex(next);
  }

  prevProfile() {
    const prev = (this.state.currentProfileIndex - 1 + this.state.profiles.length) % this.state.profiles.length;
    this.setCurrentProfileIndex(prev);
  }

  addProfile(name = 'New Kid', color = '#7BB3F0') {
    if (this.state.profiles.length >= 5) return null;

    const newProfile = {
      id: `profile-${Date.now()}`,
      kidName: name,
      backgroundColor: color,
      currentActivityId: null,
      activities: []
    };

    this.state.profiles.push(newProfile);
    this._saveState();
    return newProfile;
  }

  updateProfile(profileId, updates) {
    const profile = this.state.profiles.find(p => p.id === profileId);
    if (profile) {
      Object.assign(profile, updates);
      this._saveState();
    }
  }

  deleteProfile(profileId) {
    if (this.state.profiles.length <= 1) return false;

    const index = this.state.profiles.findIndex(p => p.id === profileId);
    if (index !== -1) {
      this.state.profiles.splice(index, 1);
      if (this.state.currentProfileIndex >= this.state.profiles.length) {
        this.state.currentProfileIndex = this.state.profiles.length - 1;
      }
      this._saveState();
      return true;
    }
    return false;
  }

  // =========================================
  // ACTIVITY METHODS
  // =========================================

  getCurrentActivity() {
    const profile = this.getCurrentProfile();
    if (!profile || !profile.activities.length) return null;
    return profile.activities.find(a => a.id === profile.currentActivityId) || profile.activities[0];
  }

  setCurrentActivityId(activityId) {
    const profile = this.getCurrentProfile();
    if (profile) {
      profile.currentActivityId = activityId;
      this._saveState();
    }
  }

  addActivity(profileId, name = 'New Activity') {
    const profile = this.state.profiles.find(p => p.id === profileId);
    if (!profile) return null;

    const newActivity = {
      id: `activity-${Date.now()}`,
      name,
      tasks: [
        { id: `task-${Date.now()}-1`, name: 'New Task', icon: '✨', completed: false }
      ],
      reward: {
        type: 'message',
        content: 'Great job!'
      }
    };

    profile.activities.push(newActivity);
    if (!profile.currentActivityId) {
      profile.currentActivityId = newActivity.id;
    }
    this._saveState();
    return newActivity;
  }

  updateActivity(activityId, updates) {
    const profile = this.getCurrentProfile();
    if (!profile) return;

    const activity = profile.activities.find(a => a.id === activityId);
    if (activity) {
      Object.assign(activity, updates);
      this._saveState();
    }
  }

  deleteActivity(activityId) {
    const profile = this.getCurrentProfile();
    if (!profile || profile.activities.length <= 1) return false;

    const index = profile.activities.findIndex(a => a.id === activityId);
    if (index !== -1) {
      profile.activities.splice(index, 1);
      if (profile.currentActivityId === activityId) {
        profile.currentActivityId = profile.activities[0]?.id || null;
      }
      this._saveState();
      return true;
    }
    return false;
  }

  /**
   * Duplicate an activity (same tasks and reward, new ids, name gets " (Copy)").
   * @param {string} activityId - ID of activity to duplicate
   * @param {string} [profileId] - If provided, duplicate within this profile; otherwise current profile
   */
  duplicateActivity(activityId, profileId) {
    const profile = profileId
      ? this.state.profiles.find(p => p.id === profileId)
      : this.getCurrentProfile();
    if (!profile) return null;

    const original = profile.activities.find(a => a.id === activityId);
    if (!original) return null;

    const duplicate = JSON.parse(JSON.stringify(original));
    duplicate.id = `activity-${Date.now()}`;
    duplicate.name = `${original.name} (Copy)`;
    duplicate.tasks.forEach((task, i) => {
      task.id = `task-${Date.now()}-${i}`;
      task.completed = false;
    });

    profile.activities.push(duplicate);
    this._saveState();
    return duplicate;
  }

  // =========================================
  // TASK METHODS
  // =========================================

  completeTask(taskId) {
    const activity = this.getCurrentActivity();
    if (!activity) return false;

    const task = activity.tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      task.completed = true;
      this._saveState();
      this._notifyListeners({ type: 'taskComplete', taskId });
      return true;
    }
    return false;
  }

  uncompleteTask(taskId) {
    const activity = this.getCurrentActivity();
    if (!activity) return false;

    const task = activity.tasks.find(t => t.id === taskId);
    if (task && task.completed) {
      task.completed = false;
      this._saveState();
      return true;
    }
    return false;
  }

  areAllTasksComplete() {
    const activity = this.getCurrentActivity();
    if (!activity || !activity.tasks.length) return false;
    return activity.tasks.every(t => t.completed);
  }

  getCompletedCount() {
    const activity = this.getCurrentActivity();
    if (!activity) return 0;
    return activity.tasks.filter(t => t.completed).length;
  }

  getTotalCount() {
    const activity = this.getCurrentActivity();
    if (!activity) return 0;
    return activity.tasks.length;
  }

  getProgressPercent() {
    const total = this.getTotalCount();
    if (total === 0) return 0;
    return Math.round((this.getCompletedCount() / total) * 100);
  }

  resetCurrentActivity() {
    const activity = this.getCurrentActivity();
    if (!activity) return;

    activity.tasks.forEach(t => t.completed = false);
    this._saveState();
  }

  // =========================================
  // SETTINGS METHODS
  // =========================================

  getSettings() {
    return { ...this.state.settings };
  }

  updateSettings(updates) {
    this.state.settings = { ...this.state.settings, ...updates };
    this._saveState();
  }

  // =========================================
  // UTILITY METHODS
  // =========================================

  generateId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Reset everything to default state
   */
  resetToDefault() {
    this.state = JSON.parse(JSON.stringify(defaultState));
    this._saveState();
  }
}

// Export singleton instance
export const appState = new AppState();

// Export convenience methods
export const getState = () => appState.getState();
export const subscribe = (listener) => appState.subscribe(listener);
export const getCurrentProfile = () => appState.getCurrentProfile();
export const getCurrentActivity = () => appState.getCurrentActivity();
export const completeTask = (taskId) => appState.completeTask(taskId);
export const uncompleteTask = (taskId) => appState.uncompleteTask(taskId);
export const areAllTasksComplete = () => appState.areAllTasksComplete();
export const getCompletedCount = () => appState.getCompletedCount();
export const getTotalCount = () => appState.getTotalCount();
export const getProgressPercent = () => appState.getProgressPercent();
export const resetCurrentActivity = () => appState.resetCurrentActivity();
export const getSettings = () => appState.getSettings();
export const updateSettings = (updates) => appState.updateSettings(updates);
