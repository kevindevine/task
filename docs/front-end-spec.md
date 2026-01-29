# ADHD Task Helper Tool UI/UX Specification

**Version:** 1.0  
**Date:** January 19, 2026  
**Status:** Complete - Ready for Design & Development  
**Author:** UX Expert Sally

---

## Introduction

This document defines the user experience goals, information architecture, user flows, and visual design specifications for the **ADHD Task Helper Tool**'s user interface. It serves as the foundation for visual design and frontend development, ensuring a cohesive and user-centered experience.

### Overall UX Goals & Principles

#### Target User Personas

**Primary User: ADHD Child (Age 8)**
- **Profile:** 8-year-old girl with ADHD diagnosis experiencing time blindness, mid-task distraction, working memory challenges
- **Context:** Uses iPad at home during Saturday morning gymnastics preparation (8am-9:45am window)
- **Behaviors:** Enjoys present-moment activities deeply, responds to verbal reminders but struggles with task completion, leaves device to complete physical tasks in different locations (bathroom, bedroom, kitchen)
- **Needs:** External motivation structure to persist through task completion, immediate dopamine feedback, working memory support (persistent visual state), non-anxious time awareness, autonomy in task ordering
- **Pain Points:** Cannot internally perceive time passing, forgets mid-task what was being done, self-interrupts frequently, experiences "failure" with traditional reminder systems
- **Motivations:** Wants to feel capable and successful, responds strongly to anticipation (advent calendar model), needs "want to" not "should" motivation

**Secondary User: Parent/Administrator**
- **Profile:** Designer by trade with basic technical skills, time-constrained parent
- **Context:** Sets up activities, rotates rewards weekly, observes child's usage patterns
- **Behaviors:** Provides verbal reminders currently (8-10 per routine), experiences parent fatigue from constant presence requirement
- **Needs:** Simple configuration interface (<5 min per use), sustainable weekly workflow (<15 min total), ability to test variations (view modes, sensory settings)
- **Pain Points:** Verbal reminders require constant presence and don't persist through task completion, reward novelty maintenance burden
- **Motivations:** Reduce morning stress for both child and parent, foster child's independence, validate whether approach works before scaling

#### Usability Goals

1. **Instant Comprehension:** Child immediately understands current state upon returning to device after leaving to complete physical task - no "where was I?" moments (supports check-leave-return pattern)

2. **Immediate Feedback:** Every task completion action receives satisfying response within 200ms - critical for ADHD dopamine feedback architecture

3. **Zero Failure States:** Interface never presents negative feedback, red urgency indicators, or "you failed" messaging - success-only approach protects emotional safety

4. **Minimal Cognitive Load:** Child can focus on tasks without interface confusion - large tap targets (80x80px minimum), simple iconography, one primary action per screen

5. **Sustained Engagement:** Mystery reward reveal mechanic sustains motivation for 3+ consecutive weeks despite ADHD novelty habituation patterns

6. **Parental Sustainability:** Parent can configure and maintain tool in <5 minutes per session, <15 minutes weekly - prevents tool abandonment

#### Design Principles

1. **Emotional Safety First** - Every design decision prioritizes making the child feel capable, proud, and in control. If a feature could create stress or shame, it doesn't belong. Success over perfection.

2. **Calming Yet Engaging Paradox** - Interface balances soothing (reduce ADHD sensory overload) with motivating (sustain engagement against immediate pleasures). Think Duolingo's friendly UX meets advent calendar anticipation.

3. **Glanceable Clarity** - Visual state must be instantly readable when child returns after leaving. Progressive disclosure shows only what's needed now, but current state is always obvious.

4. **Celebrate Constantly** - Interface only acknowledges what HAS been done, never what remains undone. Achievement language ("You're so close!"), positive colors (greens/yellows), micro-celebrations at every completion.

5. **Respect ADHD Neurology** - Design accommodates dopamine deficits (immediate rewards), working memory challenges (persistent visual state), time blindness (ambient time indicators, no countdown pressure), and transition difficulties (activation rituals, re-entry feedback).

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| January 19, 2026 | 0.1 | Initial UI/UX Specification creation from approved PRD v1.0 | UX Expert Sally |
| January 19, 2026 | 1.0 | Complete UI/UX Specification with all screens, components, style guide, and design system - Ready for Figma design and architecture handoff | UX Expert Sally |

---

## Information Architecture (IA)

### Site Map / Screen Inventory

```mermaid
graph TD
    Start[Start/Activation Screen] -->|Tap "Let's Go!"| TaskList[Task List/Progress View]
    TaskList -->|Complete Task| Celebration[Micro-Celebration State]
    Celebration -->|0.5s auto-return| TaskList
    TaskList -->|All Tasks Complete| Reward[Reward Reveal Screen]
    Reward -->|Tap "All Done"| Start
    
    TaskList -.->|App Backgrounded| TaskList
    TaskList -.->|Browser Closed & Reopened| TaskList
    
    ParentEntry[Parent Access Point] -->|Hidden gesture/URL| ParentMode[Parent Configuration Mode]
    ParentMode --> Settings[Settings Panel]
    ParentMode --> Config[Activity Configuration]
    ParentMode --> Rewards[Reward Management]
    Settings --> ParentMode
    Config --> ParentMode
    Rewards --> ParentMode
    ParentMode -->|Exit Admin| Start
    
    style Start fill:#e3f2fd
    style TaskList fill:#fff9c4
    style Celebration fill:#c8e6c9
    style Reward fill:#f8bbd0
    style ParentMode fill:#e0e0e0
    style Settings fill:#e0e0e0
    style Config fill:#e0e0e0
    style Rewards fill:#e0e0e0
```

**Screen Hierarchy:**

**Child-Facing Screens (Primary Flow):**
1. **Start/Activation Screen** - Entry point, sets anticipation
2. **Task List/Progress View** - Core working screen (80% of time)
3. **Micro-Celebration State** - Momentary feedback overlay
4. **Reward Reveal Screen** - Final payoff and completion

**Parent-Facing Screens (Admin Flow):**
1. **Parent Configuration Mode** - Admin dashboard
2. **Settings Panel** - View modes, sensory options
3. **Activity Configuration** - Task list management
4. **Reward Management** - Upload/rotate rewards

**Total Screen Count:** 8 screens (4 child + 4 parent)

### Navigation Structure

**Primary Navigation (Child Flow):**

The child interface uses **linear progression with state persistence** rather than traditional navigation:

- **No visible navigation menu** - Each screen has single primary action that advances flow
- **No back button** - Forward-only progression (Start → Tasks → Reward → Start loop)
- **State-based routing** - App automatically shows correct screen based on task completion state:
  - 0 tasks complete → Start Screen
  - 1-5 tasks complete → Task List View
  - 6 tasks complete → Reward Reveal Screen
  - After "All Done" tapped → Reset to Start Screen

**Re-entry Logic:**
When child returns to app (browser reopened, device wake, tab refocused):
- App reads localStorage state
- Shows Task List View with current progress
- Displays re-entry feedback ("Welcome back!")
- Highlights most recently completed task

**Rationale:** Traditional navigation (hamburger menus, tabs, breadcrumbs) adds cognitive load that ADHD users struggle with. Single-path progression with automatic state routing eliminates "where should I go?" decisions.

**Secondary Navigation (Parent Flow):**

Parent admin interface uses **simple tab navigation**:

- **Access Point:** Hidden gesture (triple-tap app header) or direct URL (`/admin`)
- **Navigation Pattern:** Simple tab bar or side menu with 3 options: Settings, Activities, Rewards
- **Exit Mechanism:** Obvious "Exit Admin Mode" button returns to child Start Screen
- **No child visibility:** Admin screens are completely separate - child never sees them

**Rationale:** Parent needs quick access to different configuration areas. Traditional tab navigation is familiar and efficient for this utilitarian interface.

**Breadcrumb Strategy:**

Not applicable. The app has only two levels (child linear flow, parent flat 3-tab structure). Breadcrumbs would add visual clutter without navigation benefit.

---

## User Flows

### Flow 1: Complete Saturday Gymnastics Routine (Primary Child Flow)

**User Goal:** Complete all gymnastics preparation tasks independently while staying motivated through the check-leave-return pattern, ultimately revealing the mystery reward.

**Entry Points:** 
- Child opens app/browser directly (fresh session)
- Child taps app icon on iPad home screen (if PWA installed)
- Parent hands child iPad with app loaded on Start Screen

**Success Criteria:**
- All 6 tasks marked complete
- Child completes routine with minimal/zero parent reminders
- Child feels proud and motivated (not stressed)
- Reward reveal successfully delivered
- State persists correctly through multiple app closures

#### Flow Diagram

```mermaid
graph TD
    Entry[Child Opens App] --> CheckState{Check localStorage}
    CheckState -->|No Progress| StartScreen[Start Screen: "Saturday Gymnastics!"]
    CheckState -->|Tasks In Progress| TaskList[Task List View]
    CheckState -->|All Complete| RewardScreen[Reward Reveal Screen]
    
    StartScreen --> ReadyPrompt["Ready for today's adventure?<br/>Something special is waiting..."]
    ReadyPrompt --> TapStart[Child Taps "Let's Go!" Button]
    TapStart --> TaskList
    
    TaskList --> ShowTasks[Display Task Cards<br/>with completion buttons]
    ShowTasks --> ShowProgress[Show Progress: "0 done, 6 to go!"]
    ShowProgress --> ShowRewardProgress[Show Partial Reward Reveal]
    
    ShowRewardProgress --> ChildLeaves[Child Leaves to Do Task]
    ChildLeaves --> PhysicalTask[Completes Physical Task<br/>bathroom/bedroom/kitchen]
    PhysicalTask --> ChildReturns[Child Returns to iPad]
    
    ChildReturns --> ReEntry[Re-entry Feedback:<br/>"Welcome back!"]
    ReEntry --> ChildTapsComplete[Child Taps "Done!" on Task]
    
    ChildTapsComplete --> Celebrate[🎉 Micro-Celebration]
    Celebrate --> ShowAnimation[Confetti Animation]
    ShowAnimation --> PlaySound[Satisfying Sound Effect]
    PlaySound --> UpdateVisuals[Update Progress Visuals]
    UpdateVisuals --> UnlockReward[Progressive Reward Unlock]
    
    UnlockReward --> CheckComplete{All Tasks<br/>Complete?}
    CheckComplete -->|No| TaskList
    CheckComplete -->|Yes| AutoTransition[Auto-transition to Reward]
    
    AutoTransition --> RewardScreen
    RewardScreen --> ShowFullReward[🏆 Full Reward Display]
    ShowFullReward --> BigCelebration[Celebration Animation]
    BigCelebration --> SuccessMessage["You did it!<br/>You're a Gymnastics Prep Expert!"]
    SuccessMessage --> AllDoneButton[Child Taps "All Done"]
    
    AllDoneButton --> ResetState[Reset Task State]
    ResetState --> SaveCompletion[Save Completion to History]
    SaveCompletion --> StartScreen
    
    style StartScreen fill:#e3f2fd
    style TaskList fill:#fff9c4
    style Celebrate fill:#c8e6c9
    style RewardScreen fill:#f8bbd0
    style PhysicalTask fill:#ffe0b2
```

#### Edge Cases & Error Handling

- **App backgrounded mid-celebration:** Animation completes, state saved, returns to Task List on re-entry
- **Browser closed before reward viewed:** localStorage persists "all complete" state, auto-routes to Reward Screen on next open
- **Task accidentally marked complete:** No undo - success-only approach means forward progress is always positive
- **Child leaves app open but inactive for 20+ minutes:** Optional ambient time indicator shifts color (morning blue → almost-time yellow) if enabled
- **Network connectivity lost:** App continues functioning offline (PWA), no disruption to user flow
- **Parent forgot to set reward:** Fallback generic message displays ("Amazing work! You're a star!") - parent sees warning in admin
- **Child marks all tasks complete in 30 seconds (clearly not actually done):** No validation - app trusts child, parent observes and addresses behaviorally

**Notes:** 
- The check-leave-return pattern means child will loop through "ChildLeaves → PhysicalTask → ChildReturns" 6 times per session
- Re-entry feedback is critical at this loop point to support working memory and celebrate return
- 200ms response time requirement applies to ChildTapsComplete → Celebrate transition

---

### Flow 2: Configure Activity & Rotate Reward (Parent Flow)

**User Goal:** Update task list or rotate reward for next session in under 5 minutes, maintaining novelty and testing configuration variations.

**Entry Points:**
- Parent triple-taps app header area (hidden gesture)
- Parent navigates to `/admin` URL directly
- Parent uses bookmarked admin link

**Success Criteria:**
- Configuration changes saved to localStorage
- Changes take effect immediately in next child session
- Parent completes workflow in <5 minutes
- Interface is intuitive enough not to require documentation

#### Flow Diagram

```mermaid
graph TD
    Entry[Parent Access Point] --> Auth{Verify Access}
    Auth -->|Triple-tap detected| AdminMode[Parent Configuration Mode]
    Auth -->|/admin URL| AdminMode
    
    AdminMode --> Dashboard[Admin Dashboard<br/>3 tabs visible]
    Dashboard --> SelectAction{Choose Action}
    
    SelectAction -->|Settings Tab| SettingsPanel[Settings Panel]
    SelectAction -->|Activities Tab| ActivityConfig[Activity Configuration]
    SelectAction -->|Rewards Tab| RewardManage[Reward Management]
    
    SettingsPanel --> ViewMode[Toggle View Mode:<br/>All Tasks vs Two-Choice]
    ViewMode --> SoundToggle[Toggle Sound Effects]
    SoundToggle --> HapticToggle[Toggle Haptic Feedback]
    HapticToggle --> VisualIntensity[Set Visual Intensity:<br/>High vs Low Stimulation]
    VisualIntensity --> SettingsSave[Save Settings]
    SettingsSave --> Dashboard
    
    ActivityConfig --> EditActivity[Edit Activity Name]
    EditActivity --> TaskListManage[Manage Task List]
    TaskListManage --> AddTask[Add/Remove/Reorder Tasks]
    AddTask --> EditIcons[Select Icons for Tasks]
    EditIcons --> ActivitySave[Save Activity Config]
    ActivitySave --> Dashboard
    
    RewardManage --> UploadOption{Reward Type}
    UploadOption -->|Image| ImageUpload[Upload Reward Image]
    UploadOption -->|Message| MessageText[Enter Message Text]
    UploadOption -->|Random| SelectRandom[Pick from Reward Bank]
    
    ImageUpload --> Preview[Preview Reward]
    MessageText --> Preview
    SelectRandom --> Preview
    
    Preview --> ConfirmReward[Confirm & Save Reward]
    ConfirmReward --> UpdateNext[Set for Next Session]
    UpdateNext --> Dashboard
    
    Dashboard --> ExitButton[Parent Taps "Exit Admin Mode"]
    ExitButton --> ConfirmExit{Unsaved Changes?}
    ConfirmExit -->|Yes| WarnSave[Warning: Save first?]
    ConfirmExit -->|No| ReturnChild[Return to Child Start Screen]
    
    WarnSave -->|Save| ForceSave[Save Changes]
    WarnSave -->|Discard| ReturnChild
    ForceSave --> ReturnChild
    
    style AdminMode fill:#e0e0e0
    style SettingsPanel fill:#e0e0e0
    style ActivityConfig fill:#e0e0e0
    style RewardManage fill:#e0e0e0
```

#### Edge Cases & Error Handling

- **Parent exits admin without saving:** Warning dialog prompts to save or discard changes
- **Reward image too large:** Automatic compression or size warning with recommendation
- **Empty task list created:** Validation prevents saving activity with <2 tasks
- **Duplicate task names:** Allowed - no validation (parent may want "Get dressed" twice)
- **Parent leaves admin open, child finds it:** Automatic timeout after 5 minutes inactivity returns to child Start Screen
- **Reward image fails to load:** Fallback to generic success message, parent sees error in admin
- **localStorage quota exceeded:** Warning message with recommendation to reduce reward bank size

**Notes:**
- Parent workflow must be sustainable (<5 min/session) or tool will be abandoned
- No authentication required (single-device, single-family context)
- Changes take effect on next child session start, not mid-session

---

### Flow 3: Re-entry After Completing Physical Task (Check-Leave-Return Pattern)

**User Goal:** Seamlessly return to app after completing a physical task, immediately understand current state, and continue with next task without confusion or lost momentum.

**Entry Points:**
- Child returns to iPad after brushing hair (task done in bathroom)
- Child wakes device after it auto-locked during task
- Child reopens browser tab after closing it
- Child returns after interruption (sibling grabbed iPad, phone call, etc.)

**Success Criteria:**
- Child immediately sees what was just accomplished
- Child knows what to do next without parent prompt
- No "where was I?" disorientation
- Progress is clearly visible
- Motivation remains high

#### Flow Diagram

```mermaid
graph TD
    Away[Child is Away<br/>Doing Physical Task] --> Returns{Child Returns<br/>to Device}
    
    Returns -->|Device Locked| Unlock[Child Unlocks iPad]
    Returns -->|App Backgrounded| FocusApp[Child Taps App]
    Returns -->|Browser Closed| ReopenBrowser[Child Opens Browser]
    
    Unlock --> LoadState[App Loads from localStorage]
    FocusApp --> LoadState
    ReopenBrowser --> LoadState
    
    LoadState --> CheckTime{Time Away}
    CheckTime -->|<2 minutes| QuickReentry[Brief Re-entry Animation]
    CheckTime -->|2-15 minutes| StandardReentry[Standard Re-entry Feedback]
    CheckTime -->|>15 minutes| LongReentry[Extended Re-entry with Context]
    
    QuickReentry --> ShowWelcome["Welcome back!"]
    StandardReentry --> ShowWelcome
    LongReentry --> ShowContext["You're doing great!<br/>3 tasks done, 3 to go!"]
    ShowContext --> ShowWelcome
    
    ShowWelcome --> HighlightLast[Highlight Just-Completed Task<br/>with subtle animation]
    HighlightLast --> ShowProgress[Display Updated Progress:<br/>"3 done, 3 to go!"]
    ShowProgress --> ShowRewardProgress[Show Progressive Reward Status]
    ShowRewardProgress --> ShowNextTasks[Display Remaining Tasks]
    
    ShowNextTasks --> ChildDecides{Child Action}
    ChildDecides -->|Taps Next Task| ContinueFlow[Continue to Task Completion Flow]
    ChildDecides -->|Just Looks| IdleState[Remains on Task List]
    ChildDecides -->|Leaves Again| AwayAgain[Child Leaves Device]
    
    IdleState -->|After 30s| OptionalReminder[Optional: Gentle "Ready for next task?"]
    OptionalReminder --> ChildDecides
    
    AwayAgain --> Away
    
    style Away fill:#ffe0b2
    style ShowWelcome fill:#c8e6c9
    style ShowProgress fill:#fff9c4
```

#### Edge Cases & Error Handling

- **Child returns but no task was completed:** No highlight animation, standard Task List display
- **Device battery died mid-task:** localStorage persists, full state recovery on recharge
- **Multiple interruptions (leaves/returns 3x in 5 min):** Re-entry feedback remains consistent, no "you keep leaving" message
- **Child returns to closed/crashed browser:** State fully restored from localStorage with extended context message
- **All tasks complete on re-entry:** Auto-transition to Reward Screen instead of Task List
- **Time indicator enabled and time expired:** Ambient indicator shows "time to go" state but no blocking/nagging

**Notes:**
- Re-entry experience is THE critical interaction for check-leave-return pattern success
- Highlighting just-completed task helps working memory ("I just did that!")
- Progress indicator using achievement language ("3 done!") maintains motivation
- No penalty or urgency messaging for time away - child controls pacing

---

## Wireframes & Mockups

### Design Files

**Primary Design Tool:** Figma (recommended for web-based collaboration and prototyping)

**Design File Structure:**
- **Page 1: Child Flow** - All 4 child-facing screens with responsive layouts
- **Page 2: Parent Flow** - All 4 parent admin screens
- **Page 3: Components** - Reusable UI components (buttons, task cards, progress indicators)
- **Page 4: Animations** - Frame-by-frame animation concepts for celebrations and transitions

**Prototype Requirements:**
- Interactive prototype showing complete child flow (Start → Task → Reward → Start)
- Re-entry state variations (quick return vs extended return)
- Celebration animation previews

---

### Key Screen Layouts

#### Screen 1: Start/Activation Screen

**Purpose:** Make opening the app feel like starting an adventure, building anticipation for the mystery reward while providing clear entry point to begin routine.

**Key Elements:**

- **Activity Icon:** 80x80px centered icon representing activity
- **Activity Name:** Large heading (32-36px), centered, friendly rounded font
- **Greeting Message:** Subheading (24px) with welcoming language  
- **Mystery Teaser:** Smaller text (20px) with sparkle emojis
- **Primary CTA Button:** Minimum 120px wide × 60px tall, centered, warm accent color
- **Optional Time Indicator:** Top-right corner if enabled, visual only (no numbers)
- **Hidden Parent Access:** Triple-tap detection area, no visual indication

**Interaction Notes:**

- Single tap on button transitions to Task List View (300ms fade)
- Button has satisfying press animation (scale down, spring back)
- No other interactive elements - single clear action

**Design File Reference:** `Figma: Child Flow → Frame 1 - Start Screen`

---

#### Screen 2: Task List / Progress View (Primary Screen)

**Purpose:** Display tasks needing completion, show progress, provide completion interactions, and show progressive reward reveal - all instantly comprehensible at a glance.

**Key Elements:**

**Progress Indicator (Top Bar):**
- Full-width banner, 60px height
- Achievement-focused language: "X done, Y to go! [encouragement]"
- Warm success color background, 20-22px font

**Progressive Reward Reveal Area:**
- 90% screen width, centered, 120-150px height
- Visual options: puzzle pieces, image uncovering, mystery box filling, progress bar
- Must show THAT progress happens without revealing WHAT reward is
- Smooth animation on each unlock (0.3-0.5s)

**Task Cards (All Tasks Mode):**
- 90% screen width, 80-100px height each, 16px spacing
- **Icon** (left): 48x48px
- **Task Name** (center-left): 24px font
- **Completion Button** (right): 100x60px "Done!" button for active tasks
- **Completed State:** Reduced opacity (60%), checkmark, muted colors
- **Active State:** Full opacity, bright colors, prominent button

**Two-Choice Mode Alternative:**
- Shows only 2 tasks at a time
- Larger cards (120-140px height)
- "Which one do you want to do?" prompt
- Entire card tappable
- Remaining count below cards

**Re-entry Feedback:**
- Semi-transparent overlay (1-2s)
- "Welcome back!" message
- Highlight just-completed task
- Auto-fades to normal view

**Optional Time Indicator:**
- Bottom-right corner, subtle, visual only
- Never red/urgent colors

**Interaction Notes:**

- Tapping "Done!" triggers micro-celebration overlay
- After 0.5s, returns to Task List with updated state
- Smooth scrolling if needed

**Design File Reference:** `Figma: Child Flow → Frame 2a - Task List (All Tasks)` and `Frame 2b - Task List (Two-Choice)`

---

#### Screen 3: Task Completion Micro-Celebration (Overlay State)

**Purpose:** Provide immediate dopamine hit with satisfying feedback, reinforce completion behavior, show progress unlock.

**Key Elements:**

**Celebration Animation:**
- **Visual:** 20-30 confetti/sparkle particles, colorful (greens/yellows/oranges), 0.5-0.8s duration, 60fps
- **Audio:** Short satisfying sound (0.2-0.3s musical chime)
- **Haptic:** Brief vibration if enabled

**Success Message:**
- Center screen, 80x80px card
- Large checkmark (48px)
- Rotating encouragements: "Nice work!", "You did it!", "Awesome!"
- 24px friendly font, success color background

**Progressive Reward Unlock:**
- Simultaneous with celebration
- Reward area animates (puzzle piece, mask unveil, sparkles, etc.)
- 0.3-0.5s smooth motion

**Updated Progress:**
- Fades in after celebration
- Shows new state with achievement language

**Auto-Transition:**
- After 0.5s, overlay fades out
- Returns to Task List automatically

**Performance:** Must achieve 60fps on iPad Safari

**Design File Reference:** `Figma: Child Flow → Frame 3 - Micro-Celebration (Animated Prototype)`

---

#### Screen 4: Reward Reveal Screen (Final Payoff)

**Purpose:** Deliver mystery reward with maximum celebration, mark successful completion, reinforce pride, transition to free play.

**Key Elements:**

**Big Celebration Animation:**
- 50-100 particles, multiple burst points, 2-3s continuous
- Longer audio fanfare (1-2s)
- Series of haptic pulses

**Victory Message:**
- Top center, "You did it!" or similar
- 32-36px bold, warm triumphant color, trophy emoji

**Achievement Title:**
- "You're a [Activity] Prep Expert!"
- 24px, reinforces identity and capability

**Reward Display Area:**
- Center screen, 80% width, variable height
- Content types:
  1. **Image:** Max 600x600px, maintains aspect ratio
  2. **Message:** 28px centered text
  3. **Description:** Icon + text combination

**Date Stamp:**
- Small font (16px), shows completion date, green checkmark

**Optional Streak Indicator:**
- Shows consecutive completions: "X in a row! 🔥"
- Builds intrinsic motivation

**Exit Button:**
- "All Done!" CTA, 120x60px, centered bottom
- Resets state and returns to Start Screen

**Interaction Notes:**

- Celebration plays immediately (2-3s), cannot skip
- After celebration, controls become interactive
- Tapping exit saves completion to history and resets

**Design File Reference:** `Figma: Child Flow → Frame 4 - Reward Reveal`

---

#### Screen 5: Parent Configuration Dashboard

**Purpose:** Provide simple, fast access to all configuration areas for parent to manage settings, activities, and rewards in <5 minutes.

**Key Elements:**

- **Header:** "Parent Configuration Mode" title, "Exit Admin" button (top-right)
- **Tab Navigation:** 3 tabs - Settings, Activities, Rewards
- **Quick Actions:** Most common tasks (Change Reward, Toggle Sound) as shortcuts
- **Last Session Info:** Shows last child completion date and streak
- **Warning Indicators:** Visual alerts if configuration issues (missing reward, empty tasks)

**Interaction Notes:**

- Utilitarian design (no playful elements)
- Clear, functional layouts
- Save buttons persist changes immediately
- Exit returns to child Start Screen

**Design File Reference:** `Figma: Parent Flow → Frame 5 - Admin Dashboard`

---

## Component Library / Design System

**Design System Approach:** Create a minimal custom design system specifically for this app's unique ADHD-optimized requirements. Using an existing framework (Material, Bootstrap) would introduce unnecessary complexity and components that don't fit ADHD user needs.

### Core Components

#### Component: Primary Button

**Purpose:** Main call-to-action for progressing through flows

**Variants:**
- Child CTA (large, playful): "Let's Go!", "Done!", "All Done"
- Parent CTA (standard, functional): "Save", "Cancel", "Exit Admin"

**States:**
- Default: Full color, clear label
- Hover: Slight scale increase (1.05x)
- Press: Scale down (0.95x), haptic feedback
- Disabled: Reduced opacity (40%), no interaction

**Usage Guidelines:**
- Child buttons minimum 100x60px (80x80px preferred for square buttons)
- Parent buttons minimum 80x40px
- Always centered or right-aligned
- Single primary action per screen

---

#### Component: Task Card

**Purpose:** Display individual task with completion state and interaction

**Variants:**
- Active Task: Full opacity, bright icon, "Done!" button visible
- Completed Task: 60% opacity, checkmark icon, button hidden/disabled
- Two-Choice Task: Entire card is large tappable area

**States:**
- Active: Bright, inviting, clear button
- Just Completed: Brief highlight animation (0.5s)
- Completed: Muted but visible

**Usage Guidelines:**
- Always 90% screen width
- 16px spacing between cards
- Icon left-aligned (48x48px)
- Task name center-left (24px font)
- Button right-aligned

---

#### Component: Progress Indicator

**Purpose:** Show task completion progress with motivating language

**Variants:**
- Bar style: Horizontal fill bar with percentage
- Counter style: "X done, Y to go!"
- Combined: Bar + encouraging text

**States:**
- Updates immediately on task completion
- Language changes based on proximity to finish:
  - Start: "Let's do this!"
  - Mid: "You're doing great! 3 done, 3 to go!"
  - Near end: "Almost there! Only 2 left!"
  - Last task: "One more! You've got this!"

**Usage Guidelines:**
- Always visible at top of Task List screen
- Achievement-focused language only (never negative)
- Warm success colors (green/yellow)

---

#### Component: Progressive Reward Reveal

**Purpose:** Show that unlocking is happening without revealing reward content

**Variants:**
- Puzzle Pieces: 6 pieces appear one at a time
- Image Unveil: Blur/mask reduces gradually
- Mystery Box: Sparkles/stars fill container
- Progress Bar: Treasure icon moves right with fill

**States:**
- Locked: Mystery visual (question marks, blurred)
- Partially Unlocked: Shows progress without content
- Fully Unlocked: Complete reveal (only on final screen)

**Usage Guidelines:**
- Maintains mystery until final screen
- Smooth animation on each unlock (0.3-0.5s)
- Must work on iPad Safari at 60fps

---

## Branding & Style Guide

### Visual Identity

**Brand Guidelines:** Custom for this app - no existing corporate brand to match

**Design Philosophy:** "Calming Yet Engaging" - Balance soothing aesthetics (reduce ADHD sensory overload) with motivating visuals (sustain engagement). Think: Duolingo's friendly approachability meets advent calendar anticipation.

**Visual Inspiration:**
- Duolingo: Friendly, encouraging, playful without chaos
- Khan Academy Kids: Age-appropriate, clear, accessible
- Headspace: Calm color palette, gentle animations
- Pokemon GO: Satisfying completion feedback, collection mechanic

---

### Color Palette

| Color Type | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| **Primary** | #4A90E2 | 74, 144, 226 | Backgrounds, main UI structure, calm foundation |
| **Primary Light** | #7BB3F0 | 123, 179, 240 | Hover states, lighter backgrounds |
| **Primary Dark** | #2E5C8A | 46, 92, 138 | Text on light backgrounds, borders |
| **Secondary** | #50C9CE | 80, 201, 206 | Accents, secondary buttons, highlights |
| **Accent Warm** | #FFB84D | 255, 184, 77 | Primary CTAs, celebration elements, energetic accents |
| **Accent Bright** | #FFA726 | 255, 167, 38 | Hover states for warm elements, time indicators |
| **Success** | #66BB6A | 102, 187, 106 | Progress bars, completed tasks, positive feedback |
| **Success Light** | #A5D6A7 | 165, 214, 167 | Success backgrounds, celebration screens |
| **Warning** | #FFF9C4 | 255, 249, 196 | Gentle time awareness indicators (never red/urgent) |
| **Error** | #EF9A9A | 239, 154, 154 | Parent admin warnings only (never shown to child) |
| **Neutral Gray 100** | #F5F5F5 | 245, 245, 245 | Light backgrounds |
| **Neutral Gray 300** | #E0E0E0 | 224, 224, 224 | Borders, dividers |
| **Neutral Gray 500** | #9E9E9E | 158, 158, 158 | Completed task text, muted elements |
| **Neutral Gray 700** | #616161 | 97, 97, 97 | Body text |
| **Neutral Gray 900** | #212121 | 33, 33, 33 | Headings, primary text |
| **White** | #FFFFFF | 255, 255, 255 | Backgrounds, button text |

**Color Usage Guidelines:**

**For Child Interface:**
- **Backgrounds:** Primary (#4A90E2) or White with Primary accents
- **CTAs:** Accent Warm (#FFB84D) - inviting and energetic
- **Progress:** Success (#66BB6A) - positive association
- **Completed Elements:** Neutral Gray 500 (#9E9E9E) - muted but visible
- **NEVER USE:** Pure red, dark warning colors, urgent/anxious tones

**For Parent Interface:**
- **Backgrounds:** Neutral Gray 100 (#F5F5F5) - utilitarian
- **CTAs:** Primary (#4A90E2) or Secondary (#50C9CE)
- **Warnings:** Error (#EF9A9A) with explanatory text

**Configurable Visual Intensity:**
- **High Stimulation Mode:** Use full saturation, brighter accents
- **Low Stimulation Mode:** Reduce saturation by 20%, softer accent colors

---

### Typography

#### Font Families

- **Primary:** Nunito (Google Fonts) - Rounded, friendly sans-serif perfect for child UI
  - Fallback: Quicksand, 'Segoe UI', -apple-system, system-ui
- **Secondary:** Inter (Google Fonts) - Clean sans-serif for parent admin
  - Fallback: 'SF Pro Text', -apple-system, sans-serif
- **Monospace:** Not used in this app

**Font Loading Strategy:**
- Preload Nunito (weights: 400, 600, 700)
- Subset to Latin characters only for performance
- Display swap to prevent text flash

#### Type Scale

| Element | Font | Size | Weight | Line Height | Usage |
|---------|------|------|--------|-------------|-------|
| **H1** | Nunito | 32-36px | 700 (Bold) | 1.2 | Screen titles, victory messages |
| **H2** | Nunito | 24-28px | 600 (SemiBold) | 1.3 | Subheadings, prompts |
| **H3** | Nunito | 20-22px | 600 (SemiBold) | 1.4 | Section headers, progress text |
| **Body** | Nunito | 18-20px | 400 (Regular) | 1.5 | Task names, body text |
| **Body Small** | Nunito | 16px | 400 (Regular) | 1.5 | Secondary text, date stamps |
| **Button Text** | Nunito | 20-24px | 600 (SemiBold) | 1 | All button labels |
| **Parent UI** | Inter | 14-16px | 400 (Regular) | 1.5 | Admin interface text |

**Typography Guidelines:**

**For Child Interface:**
- Generous sizing (18px minimum body text)
- High contrast for readability (WCAG AA minimum: 4.5:1)
- Line height 1.5 minimum for comfortable reading
- Sentence case for most text (not ALL CAPS - less stressful)
- Emoji usage encouraged for visual interest 🎉

**For Parent Interface:**
- Standard sizing (14-16px acceptable)
- Professional, functional typography
- No decorative elements needed

---

### Iconography

**Icon Library:** Custom simple icons + select Font Awesome icons

**Style:** Simple, flat, 2D line icons with optional solid fills

**Size Standards:**
- Task icons: 48x48px
- UI icons: 24x24px
- Large feature icons: 64-80px

**Icon Set Examples:**

**Task Icons (48x48px):**
- Brush/comb (hair brushing)
- Fork/spoon (eating)
- Shirt (getting dressed)
- Water drop (filling bottle)
- Shoe (putting on shoes)
- Backpack (packing bag)
- Toothbrush (brushing teeth)
- Clock (time awareness)

**UI Icons (24x24px):**
- Checkmark (completion)
- Star (celebration)
- Trophy (achievement)
- Settings gear (parent mode)
- Sound on/off
- Exit/close
- Arrow (navigation)

**Design Guidelines:**
- Rounded line endings (friendly, not sharp)
- 2-3px stroke weight
- Colorful fills (match color palette)
- Easily recognizable by 8-year-old
- Avoid abstract symbols - use literal representations

**Icon Sources:**
- Custom design in Figma (preferred for consistency)
- Font Awesome (select basic icons)
- Avoid: Complex illustrations, realistic photos, abstract symbols

---

### Spacing & Layout

**Grid System:** 8px base grid for consistency

**Spacing Scale:**
- **XS:** 4px - Tight spacing within components
- **SM:** 8px - Standard component internal spacing
- **MD:** 16px - Spacing between related elements
- **LG:** 24px - Spacing between sections
- **XL:** 32px - Screen margins, major section breaks
- **XXL:** 48px - Large whitespace, screen padding

**Layout Guidelines:**

**For Child Interface:**
- Screen padding: 24-32px (XL-XXL)
- Component spacing: 16px (MD)
- Content max-width: 90% of screen (centered)
- Generous whitespace - avoid cramped layouts

**For Parent Interface:**
- Screen padding: 16-24px (MD-LG)
- Denser layouts acceptable (more information per screen)
- Standard web UI spacing patterns

**Touch Targets:**
- Minimum: 44x44px (iOS guideline)
- Preferred for child: 60x60px
- Ideal for child CTAs: 80-100px wide × 60px tall
- Spacing between tappable elements: 8px minimum

**iPad-Specific Considerations:**
- Portrait (1620x2160px): Vertical centering with top/bottom padding
- Landscape (2160x1620px): May use 2-column layouts where appropriate
- Safe area insets respected (notch, home indicator on newer iPads)

---

### Animation & Motion Principles

**Motion Philosophy:** Smooth, purposeful animations that reinforce actions and delight without overwhelming. Every animation serves a purpose (feedback, transition, celebration).

**Performance Target:** 60fps on iPad Safari (mandatory)

**Timing & Easing:**
- **Quick interactions:** 150-300ms (button press, toggle)
- **Transitions:** 300-500ms (screen changes, card reveals)
- **Celebrations:** 500-2000ms (micro-celebration to big reveal)
- **Easing:** 
  - UI interactions: `cubic-bezier(0.4, 0.0, 0.2, 1)` - ease-in-out
  - Celebrations: `cubic-bezier(0.175, 0.885, 0.32, 1.275)` - bounce effect
  - Entrances: `cubic-bezier(0.0, 0.0, 0.2, 1)` - ease-out

**Motion Principles:**

1. **Immediate Feedback** - Every tap/interaction gets instant visual response (<200ms)
2. **Purposeful Movement** - No animation for decoration - each serves communication purpose
3. **Smooth Performance** - 60fps non-negotiable; reduce complexity if performance suffers
4. **Joyful Celebrations** - Reward completions with satisfying, delightful motion
5. **Respectful of Attention** - Animations settle quickly; no perpetual motion

**Key Animations:**

| Animation Name | Description | Duration | Easing | Purpose |
|---------------|-------------|----------|--------|---------|
| **Button Press** | Scale down to 0.95x, spring back | 150ms | Bounce | Tactile feedback |
| **Screen Transition** | Cross-fade | 300ms | Ease-in-out | Navigate between screens |
| **Task Complete** | Checkmark draws in, card fades to muted | 300ms | Ease-out | Visual confirmation |
| **Micro-Celebration** | Confetti burst from center | 500-800ms | Ease-out | Dopamine reward |
| **Progress Update** | Bar fills, counter animates | 400ms | Ease-in-out | Show advancement |
| **Reward Unlock** | Puzzle piece slide, mask unveil, etc. | 300-500ms | Ease-out | Build anticipation |
| **Big Celebration** | Multi-burst confetti, continuous | 2-3s | Custom | Final triumph |
| **Re-entry Highlight** | Completed task glows briefly | 1s | Fade | Memory support |
| **Card Entrance** | Slide up with fade | 400ms | Ease-out | Content appears |

**Animation Guidelines:**

**For Child Interface:**
- Liberal use of celebration animations (they're core to motivation)
- Satisfying micro-interactions (button press, toggle, tap)
- Smooth, graceful transitions (no jarring cuts)
- Particle effects for celebration (confetti, sparkles, stars)

**For Parent Interface:**
- Minimal animation (functional only)
- Standard UI transitions
- No decorative motion

**Reduced Motion Support:**
- Respect `prefers-reduced-motion` media query
- Disable particle effects
- Replace animations with instant state changes
- Maintain functionality without animation

---

## Accessibility Requirements

### Compliance Target

**Standard:** Basic WCAG 2.1 AA compliance for MVP, with ADHD-specific enhancements prioritized over full accessibility features.

**Rationale:** Single test user (8-year-old) with known needs allows us to optimize specifically for ADHD rather than broad accessibility. If productizing, would expand to full WCAG AA compliance.

---

### Key Requirements

**Visual:**
- **Color contrast ratios:** 4.5:1 minimum for body text, 3:1 for large text (24px+) and UI components
- **Focus indicators:** 3px solid border, high contrast color, visible on all interactive elements
- **Text sizing:** 18px minimum for child interface, pinch-to-zoom enabled (though layout should not require it)
- **No color-only communication:** State changes use icon + color + text (not just color)

**Interaction:**
- **Keyboard navigation:** Not priority for touch-first iPad interface, but tab order logical if used
- **Screen reader support:** Semantic HTML, ARIA labels on interactive elements (low priority for MVP)
- **Touch targets:** 60x60px minimum for child interface (exceeds WCAG 44x44px guideline)
- **No time limits:** Child can complete routine at own pace, no enforced timeouts

**Content:**
- **Alternative text:** All task icons and imagery have descriptive alt text
- **Heading structure:** Proper H1/H2/H3 hierarchy for screen readers
- **Form labels:** All parent admin inputs properly labeled

**ADHD-Specific Accessibility Enhancements:**
- **Configurable sensory options:** Sound on/off, haptic on/off, visual intensity high/low
- **Success-only feedback:** No negative/failure messaging (reduces stress)
- **Glanceable state:** Current progress instantly readable without reading text
- **Large tap targets:** Accommodates developing motor skills and impulsive tapping
- **No hidden gestures:** All interactions are obvious taps/buttons (no complex swipes)

---

### Testing Strategy

**MVP Testing:**
- Manual testing with actual 8-year-old user (primary validation)
- Parent testing of admin interface for ease of use
- Contrast checker for all text/background combinations
- Touch target size verification on actual iPad
- Screen reader spot check (VoiceOver on iOS) for major elements

**Future Testing (if productizing):**
- Full WCAG 2.1 AA audit
- Automated accessibility testing (axe, Lighthouse)
- Testing with diverse ADHD users (different ages, sensory profiles)
- Usability testing with assistive technology users

---

## Responsiveness Strategy

### Breakpoints

| Breakpoint | Min Width | Max Width | Target Devices | Adaptation Strategy |
|------------|-----------|-----------|----------------|-------------------|
| **Mobile** | - | 767px | iPhones (not primary target) | Single column, larger spacing |
| **Tablet** | 768px | 1024px | iPad 10.2", iPad Air | Optimized layouts, primary target |
| **Desktop** | 1025px | - | Laptop browsers (parent admin only) | Max-width container, centered |

**Note:** This app is **iPad-first** - mobile phone and desktop are secondary considerations.

---

### Adaptation Patterns

**Layout Changes:**
- **Tablet Portrait (1620x2160px):** Vertical layouts, single column, generous vertical spacing
- **Tablet Landscape (2160x1620px):** May use horizontal layouts for task cards or 2-column grids, but test carefully for clarity
- **Mobile Portrait:** Stack all elements vertically, reduce spacing slightly
- **Desktop:** Center content with max-width container (800-1000px), prevent overly wide layouts

**Navigation Changes:**
- Child interface: No changes (linear progression works at all sizes)
- Parent interface: May collapse to hamburger menu on mobile

**Content Priority:**
- **Must remain visible:** Task names, completion buttons, progress indicator, reward area
- **Can hide on smaller screens:** Optional time indicator, decorative elements
- **Never hide:** Core functionality remains accessible at all sizes

**Interaction Changes:**
- Touch-first interface works universally
- No hover states required (though pleasant on desktop for parent admin)
- Tap targets remain large even on desktop (no shrinking for mouse precision)

---

## Performance Considerations

### Performance Goals

- **Page Load:** <2 seconds on typical home WiFi (NFR1)
- **Interaction Response:** <200ms for task completion taps (NFR2)
- **Animation FPS:** 60fps minimum for all animations on iPad Safari (NFR3)

---

### Design Strategies

**Asset Optimization:**
- Compress all images (use modern formats: WebP with JPEG fallback)
- Reward images optimized before parent upload (max 600x600px, <200KB)
- Icons delivered as SVG (scalable, tiny file size)
- Font subsetting (Latin characters only, reduces load time)

**Animation Performance:**
- CSS transforms (translate, scale) over position properties (better GPU acceleration)
- Limit particle count in celebrations (test threshold for 60fps)
- Use `will-change` property for animated elements
- RequestAnimationFrame for complex JS animations

**Code Optimization:**
- Lazy load reward images (don't fetch until needed)
- Critical CSS inline in <head> (first paint optimization)
- Defer non-critical JavaScript
- LocalStorage access minimized (batch reads/writes)

**Layout Performance:**
- Avoid layout thrashing (batch DOM reads and writes)
- Fixed dimensions for images/media (prevent reflow)
- Simple layouts (avoid complex nested flexbox/grid)

**Monitoring:**
- Manual performance testing on actual iPad during development
- Lighthouse scores monitored (target 90+ performance score)
- User-perceived performance prioritized (feels fast > technically fast)

---

## Next Steps

### Immediate Actions

1. **Create Figma Design File** with structure:
   - Page 1: Child Flow screens (4 frames)
   - Page 2: Parent Flow screens (4 frames)
   - Page 3: Component library
   - Page 4: Animation concepts

2. **Design Progressive Reward Reveal Options** - Create 3-4 visual concepts:
   - Puzzle pieces revealing
   - Image mask/blur reduction
   - Mystery box filling
   - Progress bar with icon
   - Present to parent for selection

3. **Build Interactive Prototype** in Figma:
   - Full child flow (Start → Task → Reward loop)
   - Re-entry state variations
   - Celebration animations previewed

4. **Review with Parent/Designer** - Validate:
   - Visual appeal for 8-year-old
   - ADHD-appropriate sensory balance (calm yet engaging)
   - Feasibility for solo developer implementation

5. **Prepare for Architecture Handoff** - Document any:
   - Technical questions for architect
   - Animation feasibility concerns
   - Progressive reveal implementation questions

---

### Design Handoff Checklist

- [x] All user flows documented with Mermaid diagrams
- [x] Component inventory complete (buttons, cards, progress, reward)
- [x] Accessibility requirements defined (ADHD-optimized + WCAG basics)
- [x] Responsive strategy clear (iPad-first with breakpoints)
- [x] Brand guidelines incorporated (custom color palette, typography, icons)
- [x] Performance goals established (2s load, 200ms response, 60fps)
- [ ] Figma design file created with all screens
- [ ] Interactive prototype built for user testing
- [ ] Progressive reward reveal options designed
- [ ] Parent review completed

---

