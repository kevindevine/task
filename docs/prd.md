# ADHD Task Helper Tool Product Requirements Document (PRD)

**Version:** 1.2  
**Date:** January 28, 2026  
**Status:** In Use – Reflects Current Deployed Implementation  
**Author:** PM John

---

## Goals and Background Context

### Goals

- Validate that gamified task completion can overcome ADHD executive function challenges (time blindness, mid-task distraction, working memory deficits) in real-world morning routine contexts
- Enable 8-year-old child with ADHD to independently complete multi-step gymnastics preparation routine with 50%+ reduction in parental verbal reminders. The deployed app supports multiple kids (profiles) and multiple activities per kid, so one installation can serve several children and several routines (e.g. Saturday gymnastics, school morning, bed time).
- Prove "check-leave-return" interaction pattern works effectively for ADHD users who cannot maintain continuous device engagement during physical task execution
- Establish sustainable parent workflow requiring <15 minutes weekly maintenance to prevent tool abandonment
- Create web-based MVP within 1-2 weeks that validates core mechanics before native app investment
- Achieve 80%+ task completion rate (4+ of 6 tasks) for 3+ consecutive weeks, demonstrating sustained effectiveness beyond initial novelty
- Gather data-driven insights to inform decision on native app development or feature expansion
- Build foundation for scalability to higher-stakes contexts (school mornings) and potential productization for broader ADHD family market

### Background Context

Children with ADHD face neurological challenges with executive function—particularly time blindness, working memory deficits, and sustained attention—making multi-step routines extremely difficult despite adequate time and verbal reminders. The problem isn't resistance or lack of understanding; it's that ADHD brains struggle to maintain focus through task completion and cannot internally perceive time passing. Traditional solutions (checklists, timers, verbal reminders) fail because they either create anxiety (countdown pressure), require continuous attention (incompatible with physical task execution), or cannot persist through the mid-task distraction that is the actual failure point.

This PRD addresses a specific use case—an 8-year-old girl preparing for Saturday gymnastics within a 2-hour window—but represents a broader pattern affecting ADHD families daily. The proposed solution leverages gamification mechanics (inspired by the highly effective "advent calendar" model) combined with personalized character companions (inspired by successful interactive storytelling apps like TuCuento), flexible task ordering, and progressive reward reveals to provide the external motivation structure that ADHD brains need. Character companions transform task completion from "doing chores for a system" into "going on adventures with a friend," providing emotional accountability and relational motivation that ADHD children respond to powerfully. By designing for the "check-leave-return" pattern rather than assuming continuous engagement, this tool accommodates real-world behavior where children must physically move between locations (bathroom, bedroom, kitchen) to complete tasks—with the character companion serving as a consistent visual and emotional anchor upon return. Success with this low-stakes MVP validates the approach before applying it to higher-stakes contexts like school mornings, where being late has consequences. The web-based MVP strategy enables rapid validation (1-2 weeks development, 3-4 weeks testing) before committing to expensive native app development, while the focus on sustainable parent workflow ensures the tool remains usable beyond initial enthusiasm.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| January 19, 2026 | 0.1 | Initial PRD creation from approved Project Brief | PM John |
| January 19, 2026 | 1.0 | PRD completed with requirements, epics, stories, checklist validation, and handoff prompts - Approved for Architecture phase | PM John |
| January 23, 2026 | 1.1 | Enhanced with character companion system inspired by TuCuento competitive analysis - Added FR18-FR23, Story 1.1b, updated Stories 1.2-1.8, 2.1, 2.4 with character integration, updated UX Vision and localStorage schema | Business Analyst Mary |
| January 28, 2026 | 1.2 | Updated to reflect current deployed implementation: multiple kids (profiles), multiple activities per kid, profile switching (dots + swipe), activity selector, parent “Manage Kids” settings (triple-tap), as-built localStorage schema, and mobile-responsive task list. Added Current Implementation Summary and FR24–FR28. | — |

---

## Current Implementation Summary (As-Built)

The deployed app (e.g. `src/app.html` served via Netlify) implements the following, which this PRD now reflects.

**Multi-kid (profiles)**  
- Up to 5 profiles ("kids"), each with a display name and a background color.  
- Profile indicator at top shows current kid's name and one dot per profile; dots indicate which kid is active. Indicator is hidden when there is only one profile.  
- Swipe left/right on the main app area switches between kids.  
- Each profile has its own set of activities and its own "current" activity; task state is per profile and per activity.

**Multiple activities per kid**  
- Each kid can have multiple activities (e.g. "Saturday Gymnastics", "School Morning", "Bedtime").  
- **One activity:** Start screen shows "Ready to Go!" plus the activity name and a single "Let's Go!" button.  
- **Two or more activities:** Start screen shows "Choose Activity" and a list of activities with completion status (e.g. "2/6 tasks done"). Tapping an activity sets it as current and starts the task flow.  
- Task screen header shows "Kid Name – Activity Name" and a per-activity progress bar.

**Task flow (unchanged in spirit)**  
- Task list shows all tasks; completion in any order; "Done!" per task; brief celebration and optional reward screen when all are done.  
- Completed tasks can be un-done by double-tapping the task (for parent/kid correction).  
- Reset control (e.g. floating button) resets completion for the current activity (with confirmation).

**Parent configuration ("Manage Kids")**  
- **Entry:** Triple-tap on the app background (not on buttons/inputs) opens the settings screen.  
- **Manage Kids:** List of kids with name, color swatch, and activity count; tap to edit, or add a new kid (capped at 5).  
- **Edit profile:** Change kid name, choose background color from a palette, and manage that kid's activities (add / edit / duplicate / delete).  
- **Edit activity:** Set activity name, optional reward message, and task list. Tasks can be added, removed, reordered (e.g. drag handle), and edited (icon + name).  
- No code or config-file editing is required for these changes; all persisted in localStorage.

**Responsive and visual behavior**  
- Task cards use a responsive grid: one column (full-width, stacked) on narrow viewports (e.g. ≤640px), three columns on wider ones.  
- Body gradient background uses `background-attachment: fixed` and `min-height: 100vh` so it fills the viewport without a visible cutoff at the bottom.  
- Layout and tap targets remain suitable for touch on phones and tablets.

**Out of scope in current build**  
- Character companion (FR18–FR23) and themed adventure framing are not implemented.  
- Two-choice / reduced-task viewing mode is not implemented.  
- Parent-facing "viewing mode" and "visual intensity" toggles are not present.  
- Reward is text-only (message); reward images and reward bank are not in this build.

---

## Requirements

### Functional

**FR1:** The system shall display a visual task list for the current activity (e.g., "Saturday Gymnastics") showing 5-6 individual tasks with clear titles, optional icons, and completion state indicators

**FR1b:** The system shall provide a viewing mode option that displays 2-3 tasks at a time (two-choice pattern) to reduce cognitive overwhelm while maintaining visibility of total progress, allowing testing of which approach works better for the user

**FR2:** The system shall allow tasks to be completed in any sequence (flexible ordering) - no task dependencies or required sequential completion

**FR3:** The system shall provide a clear, prominent interaction method (button/tap target) for marking each task as complete, optimized for 8-year-old motor skills (large tap targets, obvious affordance)

**FR4:** The system shall display a real-time progress indicator showing how many tasks remain and proximity to completion using motivating language (e.g., "Only 2 tasks left!" rather than countdown pressure)

**FR5:** The system shall provide immediately satisfying micro-reward feedback upon each task completion using multi-sensory cues (visual animation + sound + haptic where available) that feel celebratory and reinforce the completion behavior

**FR6:** The system shall implement a progressive reward reveal mechanic where each completed task unlocks part of a larger mystery reward, building anticipation throughout the routine

**FR6a:** The progressive reward reveal shall show visual evidence of unlocking progress (e.g., puzzle pieces appearing, progress bar filling, image sections uncovering) without revealing the final reward content until completion

**FR7:** The system shall reveal the complete mystery reward upon final task completion with celebratory feedback that transitions child back to "free play" mode

**FR8:** The system shall persist task completion state using browser localStorage so progress is maintained if child closes/reopens browser during routine

**FR9:** The system shall provide an engaging start screen that builds anticipation (e.g., "Ready for today's adventure?" with playful visual) and provides clear call-to-action to begin without creating pressure or anxiety, serving as an activation ritual that makes opening the app a positive moment

**FR10:** The system shall allow parent/administrator to configure the reward content that gets revealed (images, messages, or reward descriptions) with weekly rotation capability

**FR11:** The system shall provide clear re-entry feedback showing what was just completed and celebrating the return (e.g., "You did it! What's next?") to support transition back into task mode after child leaves device to complete physical tasks

**FR12:** The system shall maintain obvious visual state so child immediately sees progress status upon return without needing to remember what was done

**FR13:** The system shall adopt a success-only approach with no punishment mechanics - incomplete routines simply end without negative feedback, avoiding the "failure experience" that ADHD children already encounter frequently

**FR14:** The system shall gracefully handle interruptions (phone calls, app backgrounding, device switching) by preserving all progress state and allowing seamless continuation from any point without requiring restart or losing completed task credit

**FR15:** The system shall provide optional gentle time awareness through a non-anxious visual indicator (e.g., "Morning time" → "Getting close to leave time") that child can check voluntarily without countdown pressure

**FR16:** The system shall include a completion celebration screen that marks the successful end of routine and transitions child back to free play mode with pride reinforcement (e.g., "You're a Gymnastics Prep Expert!")

**FR17:** The system shall use child-appropriate language, iconography, and visual metaphors throughout the interface that resonate with 8-year-old cognitive and emotional development

**FR18:** The system shall provide a character companion feature allowing child to select from 6 animal options (cat, dog, rabbit, koala, penguin, lion) with personalized name that persists across all sessions

**FR19:** The system shall display the character companion consistently across all screens (Start, Task List, Reward Reveal) providing emotional continuity and relational accountability throughout the routine

**FR20:** The system shall present progress feedback, encouragement messages, and celebrations in the character's voice to create emotional connection and personalized motivation (e.g., "[Character name] says: You're amazing!")

**FR21:** The system shall allow parent/administrator to configure character selection, character name, and optional themed backgrounds (gym/arena, forest, beach) that frame the routine as an adventure

**FR22:** The system shall implement character visual states (2-3 emotional states: neutral, encouraging, celebrating) that respond to task completion and progress milestones using simple static illustrations with CSS transforms to maintain performance

**FR23:** The system shall frame activities with adventure-themed context (e.g., "Training Day with Champion [Character]") that transforms routine tasks into narrative experiences without adding complexity to core task completion

**FR24:** The system shall support multiple kid profiles (e.g. up to 5), each with a display name, optional background color, and an independent set of activities and task completion state

**FR25:** The system shall allow switching the active profile via a visible indicator (e.g. name + dots) and via horizontal swipe when more than one profile exists; the profile indicator may be hidden when only one profile is defined

**FR26:** The system shall support multiple activities per profile; when a profile has one activity, the start flow may offer a single "Let's Go!" action; when a profile has two or more activities, the system shall present an activity selector (e.g. "Choose Activity") showing activity names and completion status before starting the task flow

**FR27:** The system shall provide a parent-only configuration mode (e.g. triple-tap to enter) for managing profiles and activities: add/edit/delete kids, set kid name and background color, and per kid add/edit/duplicate/delete activities and edit activity name, optional reward message, and task list (add, remove, reorder, edit task name and icon), without requiring code or config-file edits; changes shall persist in localStorage

**FR28:** The system shall display the current context clearly in task and reward flows (e.g. "Kid Name – Activity Name" in headers) and shall use a responsive task layout (e.g. full-width stacked cards on narrow viewports, multi-column on wider ones) and a gradient background that fills the viewport without a visible bottom cutoff

### Non Functional

**NFR1:** The system shall load the initial activity screen in under 2 seconds on typical home WiFi to prevent frustration-driven abandonment

**NFR2:** The system shall respond to task completion interactions within 200ms maximum to provide immediate dopamine feedback critical for ADHD engagement

**NFR3:** The system shall render all animations at 60fps minimum on iPad Safari browser to maintain smooth, engaging experience (janky performance breaks immersion)

**NFR4:** The system shall function offline after initial page load (PWA capability) to prevent connectivity disruptions from breaking child's flow state

**NFR5:** The system shall be fully functional on iPad Safari (iOS 14+) as primary target platform, with touch-optimized interface and responsive design for both portrait and landscape orientations

**NFR6:** The system shall use zero-budget, free-tier hosting and services (Netlify, Vercel, or GitHub Pages) to meet project budget constraints

**NFR7:** The system shall require no user accounts, backend infrastructure, or data transmission - all data persists locally via localStorage for privacy and simplicity

**NFR8:** The system shall be maintainable by a solo developer with design background and basic web development skills (no complex frameworks or architectures required for MVP)

**NFR9:** The system shall allow parent configuration/reward updates to complete in under 5 minutes to ensure sustainable long-term maintenance (target: <15 minutes weekly total)

**NFR10:** The system shall provide a configurable visual intensity setting allowing parent to test both high-stimulation (bright colors, frequent animations, sound) and low-stimulation (muted palette, minimal animation, optional sound) versions to identify optimal sensory profile for the child

**NFR11:** The system shall include toggles for sound effects and haptic feedback to accommodate sensory sensitivities common in ADHD users

---

## User Interface Design Goals

### Overall UX Vision

The ADHD Task Helper Tool should feel like a **playful game companion** rather than a productivity nag. The deployed implementation supports **multiple kids (profiles)** and **multiple activities per kid**: each child has a display name and optional background color, can have several routines (e.g. "Saturday Gymnastics", "School Morning"), and the start flow adapts—single "Let's Go!" when there is one activity, or an activity chooser when there are several. A future addition of a personalized character companion (inspired by apps like TuCuento) could transform the experience further from "completing tasks for a system" to "going on an adventure with a friend." The interface must balance two seemingly contradictory needs: being **calming enough not to overwhelm** an ADHD brain already prone to sensory overload, while being **engaging enough to sustain motivation** when competing with breakfast, play, and other immediate pleasures. 

The visual design should evoke **anticipation and delight** - similar to the advent calendar experience that successfully sustained 24 consecutive days of engagement. Think: opening a gift box, revealing a secret, unlocking a treasure alongside a supportive buddy. The character companion provides emotional continuity and relational accountability - children with ADHD respond powerfully to "I don't want to let my friend down" motivation that pure system feedback cannot provide. Every interaction should trigger a micro-moment of satisfaction that reinforces "this is worth doing."

The check-leave-return pattern means the interface must be **instantly comprehensible at a glance** when the child returns after completing a physical task. The character companion serves as a visual anchor - seeing their chosen animal friend immediately orients them back into the experience. No modal dialogs, no multi-step confirmations, no "where was I?" moments. Upon return, she should immediately see: her character companion welcoming her back, what she just accomplished, what's left to do, and how close she is to the reward reveal.

**Design Priority:** Emotional safety over feature completeness. This tool succeeds if it makes her feel capable, proud, and in control - with her character companion celebrating her successes even if she only completes 4 of 6 tasks. It fails if it creates stress, shame, or becomes another source of "I'm not good enough" experiences.

### Key Interaction Paradigms

**Tap-Celebrate-Leave Model:** The core interaction is a large, obvious "I did it!" button for each task. Tap triggers immediate celebration (animation, sound, visual change), then interface settles into showing updated progress. Child leaves device, completes next task, returns to repeat. No swipes, no long-presses, no hidden gestures - just tap and celebrate.

**Progressive Disclosure:** Rather than presenting all information at once (overwhelming), the interface reveals what's needed when it's needed. Start screen shows today's activity and big "Start" button. Task screen shows 2-3 current tasks with progress indicator. Completion screen shows reward and celebration. Each screen has exactly one job.

**Optional Two-Choice Pattern:** Based on ADHD research suggesting choice paralysis with too many options, the interface should allow testing of showing only 2 tasks at a time: "Which do you want to do first?" After completing one, two more appear (or final task if near end). This maintains autonomy while reducing cognitive load. Parent can toggle between "see all" and "two-choice" modes to discover what works better.

**Ambient Time Awareness:** Time is present but not pressuring. A gentle visual indicator (perhaps color shift from "morning blue" to "almost time yellow" or a progress sun moving across sky) provides passive time sense without countdown anxiety. Child can glance to get rough sense of urgency, but numbers/timers never tick down loudly.

**Success-Only Feedback Loop:** Interface never scolds, never highlights what's incomplete, never shows red warning states. It only celebrates what HAS been done. "3 tasks complete! Amazing!" not "3 tasks remaining." Language is achievement-focused: "You're so close!" not "Hurry up!"

### Core Screens and Views

*As-built behavior:* When multiple profiles exist, a profile indicator (name + dots) appears at the top and swipe changes the active kid. Start and task screens show "Kid Name – Activity Name" where relevant. Parent mode is reached by triple-tap and presents "Manage Kids" (profiles and activities). Character companion and themed framing are not yet implemented.

**1. Start/Activation Screen**
- Purpose: Make opening the app feel like starting an adventure with a friend, not acknowledging a chore
- **As-built:** One activity → "Ready to Go!" plus activity name and "Let's Go!"; multiple activities → "Choose Activity" list with completion status (e.g. "2/6 tasks done") per activity. Optional profile indicator at top when more than one kid.
- Key elements (target/future): Character companion illustration with personalized name, activity name ("Saturday Gymnastics!"), adventure theme subtitle ("Training Day with Champion [Character]"), character-driven greeting ("[Character name] says: Ready for today's adventure?"), mystery teaser ("Something special is waiting..."), optional themed background, big obvious "Let's Go!" button
- Emotional goal: Anticipation, excitement, and emotional connection

**2. Task List / Progress View** (Primary screen - most time spent here)
- Purpose: Show what needs doing, track progress, provide completion interactions with character support
- **As-built:** Header shows "Kid Name – Activity Name", progress bar, and "X of Y complete". Task grid is responsive (e.g. one column on narrow viewports, three on wider). Double-tap on a completed task can uncomplete it. Reset control resets current activity completion (with confirmation).
- Key elements (target/future): Character companion visible as consistent anchor, optional themed background, 2-6 task cards (configurable viewing mode), large completion buttons, character-driven progress indicator ("[Character name]: 2 done, 4 to go!"), partial reward reveal progress with character reacting, optional time indicator
- Emotional goal: Clarity, control, accomplishment with each tap, relational accountability

**3. Task Completion Micro-Celebration** (Momentary state)
- Purpose: Immediate dopamine hit upon completing task with character validation
- Key elements: Character celebration animation (bounce, excited pose), animation around character (confetti, stars, sparkles), satisfying sound, visual progress update, character-driven encouraging message ("[Character name]: Nice work!")
- Emotional goal: Pride, reinforcement, emotional validation from companion

**4. Reward Reveal Screen** (Final payoff)
- Purpose: Deliver the mystery reward and mark successful routine completion as a team victory
- Key elements: Character in celebratory state (jumping, dancing), full reward display (image, message, treat description), celebration animation around character, "[Character name] is SO proud!" messaging, team framing ("We did it together!"), "All Done" button to exit
- Emotional goal: Triumph, satisfaction, relational pride, transition back to free play

**5. Re-entry State** (Task List screen after returning from physical task)
- Purpose: Welcome child back with character greeting and show updated state clearly
- Key elements: Character animation (wave, bounce), character-driven welcome ("[Character name] missed you!"), brief acknowledgment of what was done ("[Character name] saw you brush your hair!"), visual highlight of just-completed task, character-driven indication of what's next ("[Character name]: What's next?")
- Emotional goal: Seamless continuation, emotional reconnection, no disorientation

**6. Parent Configuration View** (Separate mode - child doesn't see)
- Purpose: Allow parent to set up kids, activities, tasks, and rewards without editing code
- **As-built:** Entered by triple-tap on background. "Manage Kids" lists profiles (name, color swatch, activity count); tap to edit or add kid (max 5). Edit profile: kid name, background color, and that kid's activities (add/edit/duplicate/delete). Edit activity: name, optional reward message, task list with add/remove/reorder and per-task name and icon. All persisted in localStorage. No character or viewing-mode toggles in this build.
- Key elements (target/future): Character selection (6 animals with preview), character naming field, themed background selector (3 options with previews), adventure theme text field, reward upload/configuration, viewing mode toggle, sensory settings
- Emotional goal: Sustainable maintenance, creative customization, low parent burden

### Accessibility

**Target:** Basic usability for 8-year-old with ADHD (MVP focus), not full WCAG compliance

**Must-have considerations:**
- Large tap targets (minimum 60x60px, ideally 80x80px) for developing motor skills
- High contrast text/backgrounds for easy readability
- Simple sans-serif fonts at generous sizes (18px+ for body, 24px+ for task names)
- Colorblind-safe palette (don't rely solely on red/green to communicate state)
- Sound toggle (some ADHD kids are audio-sensitive)
- Haptic toggle (if overload risk identified during testing)

**Nice-to-have (post-MVP):**
- Text size adjustment
- Animation speed control
- Voice-over support for screen readers

### Branding

**Visual Style:** Playful but not chaotic. Think modern kids' apps (Duolingo, Khan Academy Kids) rather than overstimulating games (candy-colored flashing chaos). 

**Color Palette Direction:**
- Primary: Calming blues/teals for background (reduces anxiety)
- Accent: Warm yellow/orange for celebration moments (energy and positivity without red's urgency)
- Success: Green for completed tasks (universal positive association)
- Avoid: Reds (creates urgency/anxiety), dark/gloomy colors, neon/harsh combinations

**Typography:** Rounded, friendly sans-serif (examples: Nunito, Quicksand, Fredoka One for headings). Avoid sharp/angular fonts that feel stern or formal.

**Illustration Style:** Simple, friendly icons/illustrations. Not realistic photos (too busy), not abstract minimalism (too cold). Think: cheerful line art with gentle colors, iconography an 8-year-old immediately understands (hairbrush = obvious brush shape, not abstract symbol).

**Character Companion Design:** Character illustrations follow the same simple, friendly aesthetic. Think TuCuento's approachable animal characters or Duolingo's owl—recognizable animals with gentle personality, not overly detailed or realistic. Each of 6 animals (cat, dog, rabbit, koala, penguin, lion) needs 2-3 emotional states (neutral, encouraging, celebrating) as static illustrations. Characters should feel like supportive buddies, not mascots or infantilized cartoons. Design for emotional connection while maintaining visual simplicity that supports 60fps performance (CSS transforms only, no complex animations).

**Themed Backgrounds:** Optional environmental backgrounds (gym/arena, forest, beach) use subtle, simplified illustrations that provide adventure context without competing visually with tasks or character. Think watercolor-style or soft gradient backgrounds with minimal detail—mood-setting, not distracting.

**Tone of Voice:** Encouraging friend, not authority figure. With character companions, all feedback comes "from" the character in their voice: "[Character name] says: You've got this!" not "You must complete these tasks." Character celebrates success loudly alongside child, creating team dynamic ("We did it!"). Ignore incomplete tasks softly. Use age-appropriate vocabulary - no baby talk, but no complex words either. Character personality should feel warm, supportive, and genuinely proud of child's efforts.

### Target Device and Platforms

**Primary:** Web Responsive, iPad-optimized (iOS Safari browser)

**Screen Sizes:**
- iPad 10.2" (primary test device - 2160 x 1620px)
- iPad Pro sizes (future consideration)
- Support both portrait (more likely for holding) and landscape (propped up on counter)

**Not supporting (MVP):**
- iPhone (screen too small for clear task visibility)
- Desktop/laptop (not the use context)
- Android tablets (can work if web-based, but not primary test target)

**Technical Platform:** Progressive Web App (PWA)
- Works in browser without app store
- Can be "installed" to home screen for app-like feel
- Offline capability after first load
- No native app deployment complexity

**Future Consideration:** Native iOS app if MVP proves web performance insufficient or if app store distribution becomes valuable for broader audience.

---

## Technical Assumptions

### Repository Structure

**Monorepo**

For the MVP, a single repository containing all web application code is most appropriate. The project consists of a simple web application with HTML/CSS/JavaScript - no need for separate frontend/backend repositories or complex multi-package management.

**Rationale:** 
- Single developer working solo doesn't need the overhead of managing multiple repositories
- Web-only MVP has no separate services to coordinate
- Simplifies deployment (single build, single deploy target)
- Easy to version and track changes in one place
- If we scale to native app later, can restructure to monorepo with shared logic packages

**Structure:**
```
/fia
  /docs         (PRD, briefs, architecture)
  /src          (application code)
    /styles     (CSS)
    /scripts    (JavaScript)
    /assets     (images, icons, sounds)
      /characters  (6 animals x 2-3 states each)
      /backgrounds (gym, forest, beach themed backgrounds)
      /rewards     (reward images uploaded by parent)
      /icons       (task icons)
      /sounds      (celebration sound effects)
  /config       (activity/task configuration files)
  index.html    (main entry point)
  package.json  (if using any build tools - optional for MVP)
```

### Service Architecture

**Single-Page Application (Client-side Only)**

The MVP is a client-side single-page application (SPA) with no backend services. All logic runs in the browser, all data persists in localStorage, and all content is static HTML/CSS/JavaScript served from a CDN.

**Architecture Components:**
- **Frontend:** Vanilla JavaScript with modular structure (or lightweight framework like Vue.js if developer prefers)
- **State Management:** Simple JavaScript object or localStorage directly - no Redux/Vuex complexity needed
- **Routing:** Client-side routing between screens (Start → Task List → Reward Reveal), or simple show/hide screen logic
- **Data Layer:** localStorage API for persisting task completion state, activity configuration, and user settings
- **No Backend:** No APIs, no server-side logic, no database queries - everything is client-side

**Rationale:**
- Meets all MVP requirements without server complexity
- Zero hosting costs (static site hosting is free)
- No security concerns (no user data transmission, no authentication)
- Fastest development path for solo developer with limited backend experience
- Easier to deploy and maintain

**Future Evolution:** If productizing for multiple families, would add lightweight backend (Netlify Functions, Vercel serverless, or Supabase) for user accounts, cloud sync, and parent dashboard features.

### Testing Requirements

**Manual Testing Only (MVP)**

For the MVP validation phase, comprehensive automated testing is not required. The solo developer will perform manual testing on the target iPad device with the actual user (8-year-old daughter) providing real-world validation.

**MVP Testing Approach:**
- **Manual Functional Testing:** Developer tests all user flows on iPad Safari before each Saturday test
- **User Acceptance Testing:** Real-world testing with daughter during actual gymnastics preparation routine
- **Performance Validation:** Manual observation of load times, animation smoothness, interaction responsiveness
- **Cross-Browser Spot Check:** Quick test in Chrome/Firefox to ensure no major Safari-specific issues
- **Accessibility Validation:** Manual testing of tap targets, contrast, and font sizes with actual user
- **Edge Case Testing:** Manual testing of interruption scenarios (app backgrounding, device wake, etc.)

**What's NOT Required for MVP:**
- Unit tests (no complex business logic to test)
- Integration tests (no API integrations)
- End-to-end automated tests (single user, controlled environment)
- Continuous integration testing pipelines
- Test coverage metrics or reporting

**Future Testing (Post-MVP):**
- If scaling to multiple users, add basic unit tests for core logic (reward progression, state management)
- If productizing, add automated E2E tests for critical user flows (complete routine, reward reveal)
- Consider manual testing convenience methods (reset state, load sample data, trigger specific scenarios)

**Rationale:**
- Real user testing provides more valuable feedback than automated tests for MVP
- Time spent writing tests delays validation and learning
- Simple application logic has low regression risk
- Budget and timeline constraints don't support test infrastructure setup
- Can add testing layer later if application proves valuable

### Additional Technical Assumptions and Requests

**Technology Stack Preferences:**

**Frontend Framework:**
- **Primary Recommendation:** Vanilla HTML/CSS/JavaScript with ES6 modules
  - Fastest to start, no build tools required, no framework learning curve
  - Direct manipulation of DOM, localStorage APIs
  - Easy to understand and modify for developer with design background
- **Alternative:** Vue.js (if component structure desired)
  - Lightweight framework with gentle learning curve
  - Component-based architecture helps organize screens (Start, TaskList, Reward)
  - Reactive data binding simplifies state management
  - Developer has some familiarity from past projects

**CSS Approach:**
- **Primary:** Custom CSS with CSS Grid and Flexbox for layouts
  - Full design control, no framework constraints
  - Lightweight (no unused framework CSS)
  - Developer has strong CSS skills from design background
- **Alternative:** Tailwind CSS utility classes (if rapid iteration preferred)
  - Faster to prototype layouts
  - Consistent spacing/sizing system
  - Slightly larger CSS file but still lightweight

**Build Tools:**
- **MVP:** None required - serve static files directly
  - No webpack, no bundling, no compilation step
  - Edit → Refresh → See changes immediately
  - Deploy raw files to hosting platform
- **Optional:** Simple build step (Vite or Parcel) if using Vue or wanting modern JS features
  - Fast dev server with hot reload
  - Minimal configuration needed
  - Can add later if complexity increases

**Hosting & Deployment:**

**Static Hosting Platform:** Netlify (recommended) or Vercel or GitHub Pages
- **Free tier:** Unlimited bandwidth, HTTPS included, global CDN
- **Deployment:** Git push → automatic deploy (or drag-drop folder)
- **Custom domain:** Optional (can use provided subdomain for MVP)
- **Netlify advantage:** Easiest form handling if adding parent contact form later

**Continuous Deployment:**
- Connect repository to hosting platform
- Every commit to main branch auto-deploys
- Preview deployments for testing before merging (Netlify/Vercel feature)

**Performance Optimization:**

**Asset Optimization:**
- Compress images (use modern formats like WebP for reward images)
- Minify CSS/JS for production deployment (hosting platforms can do this automatically)
- Lazy-load reward images (don't load until revealed)
- Keep total page weight under 1MB for fast initial load

**Caching Strategy:**
- Static assets cached with long expiration (images, CSS, JS)
- HTML with short expiration to allow quick updates
- Service Worker for offline support (PWA manifest + service worker)

**Progressive Web App (PWA):**
- Add manifest.json for "Add to Home Screen" capability
- Service worker for offline functionality after first visit
- App icons for home screen appearance
- Makes web app feel more like native app without app store

**Data Management:**

**localStorage Schema (as-built, multi-kid / multi-activity):**

State is stored under a single key (e.g. `task-helper-state`). The app supports migration from older schemas (e.g. pre-profiles, or single-activity-per-profile) into this structure.

```javascript
{
  "version": 3,
  "currentProfileIndex": 0,
  "profiles": [
    {
      "id": "profile1",
      "kidName": "Kid 1",
      "backgroundColor": "#7BB3F0",
      "currentActivityId": "activity1",
      "activities": [
        {
          "id": "activity1",
          "name": "Saturday Gymnastics",
          "tasks": [
            { "id": "task1", "name": "Brush hair", "icon": "🪮", "completed": false },
            { "id": "task2", "name": "Eat breakfast", "icon": "🍽️", "completed": false }
            // ... more tasks
          ],
          "reward": {
            "type": "message",
            "content": "Amazing job! Ice cream after gymnastics! 🍦"
          }
        }
        // ... more activities per profile
      ]
    }
    // ... more profiles (e.g. up to 5)
  ],
  "settings": {
    "soundEnabled": true
  }
}
```

- **version:** Used for migrations (e.g. from pre-profiles or single-activity to multi-activity).
- **currentProfileIndex:** Zero-based index of the active kid.
- **profiles:** Array of kid profiles. Each has `id`, `kidName`, `backgroundColor`, `currentActivityId`, and `activities`.
- **activities:** Per-profile array. Each activity has `id`, `name`, `tasks`, and `reward`. Task completion is stored on each task’s `completed` flag.
- **reward:** In the current build, `type` is `"message"` and `content` is the text shown on the reward screen. Image rewards and reward bank are not implemented.

**Configuration Management:**
- Parent edits all of the above via the in-app "Manage Kids" settings (triple-tap). No config files or code edits are required.
- Activity and task definitions live only in localStorage.

**Browser Requirements:**

**Minimum Support:**
- Safari iOS 14+ (iPad primary target)
- Chrome 90+ (desktop testing/parent configuration)
- Firefox 88+ (secondary testing)

**Features Required:**
- ES6 JavaScript support (arrow functions, classes, modules)
- CSS Grid and Flexbox
- localStorage API
- Service Worker API (for PWA offline support)
- Web Audio API (for sound effects)
- Vibration API (for haptic feedback - if available)

**Accessibility Technologies:**
- Semantic HTML5 elements
- ARIA labels where needed for screen readers (future)
- Focus management for keyboard navigation (low priority for touch interface)

**Development Environment:**

**Required Tools:**
- Code editor (VS Code recommended - free, excellent web dev support)
- Git for version control
- Modern browser with dev tools (Chrome DevTools or Safari Developer Tools)
- iPad for testing (already owned)

**Optional Tools:**
- Figma/Sketch for design mockups (developer already uses)
- Browser sync or live server extension for local development
- GitHub account for repository hosting and deployment integration

**Third-Party Dependencies:**

**MVP - Zero Dependencies Preferred:**
- No npm packages required for vanilla JS approach
- No external libraries (jQuery, Lodash, etc.)
- No analytics or tracking (privacy-first, family tool)
- No authentication services (no user accounts)

**Optional Enhancements:**
- Howler.js (if needing robust audio playback across browsers)
- Lightweight animation library (Anime.js or GSAP) if CSS animations insufficient
- None required - evaluate based on actual development needs

**Security & Privacy:**

**MVP Security Posture:**
- No user authentication required (single-device, single-family use)
- No data transmission (everything local)
- No cookies beyond session management
- No external API calls (no data leakage)
- Parent-controlled content only (no user-generated content, no XSS risk)

**Privacy Guarantees:**
- Zero data collection
- No analytics or tracking scripts
- No third-party integrations
- All data stays on device (localStorage)
- Child-safe by design (no external content, no internet connectivity required after load)

**Future Security Considerations (if productizing):**
- COPPA compliance for children under 13
- Encrypted data storage if moving to cloud sync
- Secure authentication for parent accounts
- Content moderation if allowing custom reward images
- GDPR compliance if serving EU users

**Migration Path Considerations:**

If web MVP succeeds and native app development is pursued:

**Shared Logic Extraction:**
- Core state management (task completion, progress tracking) can be extracted to shared JavaScript module
- Reward progression logic is platform-agnostic
- Activity configuration schema (JSON) works across platforms

**API Addition Strategy:**
- If adding backend, design REST API that web and native apps both consume
- Start with simple endpoints (GET /activities, POST /complete-task)
- Use same data models across platforms

**Native App Tech Stack (Future):**
- Swift/SwiftUI for iOS (if parent learns or hires developer)
- React Native (if wanting to reuse some JavaScript logic)
- Flutter (if wanting cross-platform iOS/Android with single codebase)

---

## Epic List

**Epic 1: MVP Core - Gamified Task Completion System**

Goal: Deliver a fully functional web application that enables an 8-year-old with ADHD to complete the Saturday gymnastics routine using gamified task completion with reward reveals, ready for first real-world test.

**Epic 2: Sustainability & Configuration**

Goal: Add parent configuration interface and customization settings to enable long-term maintenance, testing variations, and sustainable weekly use beyond initial validation.

---

## Epic 1: MVP Core - Gamified Task Completion System

**Expanded Goal:** Deliver a deployable, functional web application that validates the core hypothesis: gamified task completion with progressive reward reveals can overcome ADHD executive function challenges in real-world morning routines. This epic establishes project infrastructure, implements the complete check-leave-return user flow (Start → Task List → Reward Reveal), and creates an ADHD-optimized interface ready for first Saturday test with actual user. Success means deploying a working application that the 8-year-old can independently interact with to complete her gymnastics preparation routine.

### Story 1.1: Project Foundation & Deployment Pipeline

As a **developer**,
I want to establish project repository, hosting infrastructure, and continuous deployment,
so that I can build iteratively and deploy changes quickly for testing.

#### Acceptance Criteria

1. Git repository created with appropriate structure (`/src`, `/docs`, `/assets` folders)
2. Hosting account configured (Netlify, Vercel, or GitHub Pages) with automatic deployment on push to main branch
3. Basic `index.html` with "Hello World" content successfully deploys and is accessible via public URL
4. README.md file documents project purpose, setup instructions, and deployment process
5. `.gitignore` file configured to exclude unnecessary files (node_modules, .DS_Store, etc.)
6. Initial commit includes basic HTML5 boilerplate structure with proper metadata (viewport, charset, title)
7. Deployment time from commit to live URL is under 2 minutes to enable rapid iteration
8. HTTPS is enabled by default through hosting platform

---

### Story 1.1b: Character Selection & Personalization (First Use)

As a **child user**,
I want to choose my own animal companion and give it a name,
so that I feel ownership and emotional connection to my adventure buddy.

#### Acceptance Criteria

1. On first app use (no character data in localStorage), character selection screen appears before Start Screen
2. Selection screen displays 6 animal options in a visually appealing grid: cat, dog, rabbit, koala, penguin, lion
3. Each animal option shows a preview illustration that represents its visual style throughout the app
4. Tap target for each animal is large (minimum 80x80px) and clearly indicates selection state
5. After selecting animal, simple text input field appears for naming the character (pre-filled with friendly default like "Buddy" if child prefers not to name)
6. Character name input has character limit (12 characters max) to prevent layout breaking
7. Large "Let's Start!" button proceeds to Activity Start Screen once animal and name are selected
8. Character selection data persists to localStorage immediately upon selection
9. Visual design is welcoming and exciting - frames this as "choosing your adventure buddy" not a configuration chore
10. Parent can access character selection later via Parent Configuration to change character/name if desired
11. Character selection process takes less than 1 minute for child to complete
12. If child abandons selection (closes app), selection screen reappears on next visit (selection is required before proceeding)

---

### Story 1.2: Activity Start Screen with Character Companion

As a **child user**,
I want to see a welcoming, exciting start screen with my chosen character companion when I open the app,
so that beginning my routine feels like starting an adventure with a friend rather than acknowledging a chore.

#### Acceptance Criteria

1. Start screen displays activity name ("Saturday Gymnastics!") in large, friendly typography
2. Character companion illustration appears prominently with the child's chosen animal (cat, dog, rabbit, koala, penguin, or lion) and personalized name
3. Character-driven greeting message appears (e.g., "[Character name] says: Ready for today's adventure?")
4. Mystery teaser text builds anticipation (e.g., "Something special is waiting for you...")
5. Themed adventure subtitle frames the routine (e.g., "Training Day with Champion [Character]")
6. Large, obvious "Let's Go!" or "Start" button is prominently displayed with clear affordance
7. Visual design uses calming color palette (blues/teals) with warm accent colors, with optional themed background (gym/arena, forest, beach)
8. Screen layout is centered and works in both iPad portrait and landscape orientations
9. Tapping the start button transitions to Task List screen
10. No navigation complexity - single clear action to proceed
11. Initial page load completes in under 2 seconds on typical WiFi
12. Character selection (if first use) happens before Start Screen or uses default character with option to customize later

---

### Story 1.3: Task List Display with Character Companion

As a **child user**,
I want to see all the tasks I need to complete for gymnastics preparation with my character companion present,
so that I know what needs to be done and feel supported by my adventure buddy.

#### Acceptance Criteria

1. Task List screen displays 5-6 gymnastics preparation tasks (e.g., "Brush hair", "Get dressed", "Eat breakfast", "Fill water bottle", "Put on shoes", "Pack gymnastics bag")
2. Character companion appears in a consistent location (top of screen or corner) as visual anchor throughout routine
3. Optional themed background (gym/arena, forest, or beach scene) provides adventure context without overwhelming tasks
4. Each task is displayed with clear title text in child-readable font size (24px+)
5. Each task includes a simple, recognizable icon representing the activity
6. Tasks are presented in visually distinct cards or list items with adequate spacing
7. Task display order matches configuration but does not imply required sequence (flexible ordering)
8. Layout is responsive for iPad screen in portrait and landscape orientations
9. All tasks visible without scrolling on standard iPad 10.2" screen
10. Visual hierarchy makes task titles the most prominent element
11. Tasks are initially in "not complete" state (no checkmarks or completion indicators yet)
12. Static data is hardcoded in JavaScript for MVP (no configuration interface yet)
13. Character illustration remains simple (2-3 visual states maximum) to maintain 60fps performance target

---

### Story 1.4: Task Completion Interaction & State Management

As a **child user**,
I want to tap a button to mark a task as complete after I've done it,
so that I can track my progress and move toward the reward.

#### Acceptance Criteria

1. Each task card displays a large, obvious "Done!" or "✓" button (minimum 80x80px tap target)
2. Tapping completion button immediately changes task visual state (e.g., background color change, checkmark appears, strikethrough text)
3. Completed tasks remain visible but clearly distinguished from incomplete tasks
4. Task completion state persists in browser localStorage with task ID and completion status
5. If user closes browser and reopens, completed tasks remain marked complete
6. Tasks can be completed in any order (no enforcement of sequence)
7. Only incomplete tasks have active completion buttons (completed tasks' buttons are disabled or hidden)
8. Completion interaction responds within 200ms to meet ADHD immediate feedback requirement
9. localStorage data structure is well-formed JSON that can be easily inspected and manipulated
10. Completing a task does not navigate away from Task List screen (user stays on same screen)

---

### Story 1.5: Progress Indicator & Character-Driven Motivating Feedback

As a **child user**,
I want to see how many tasks I've completed with encouragement from my character companion,
so that I feel motivated by my progress and emotionally supported throughout the routine.

#### Acceptance Criteria

1. Progress indicator displays on Task List screen showing completed vs. total tasks (e.g., "3 out of 6 done!")
2. Character companion provides motivating feedback in their voice (e.g., "[Character name] says: You're so close!" when near completion)
3. Character visual state changes subtly to reflect progress (e.g., neutral → encouraging → excited as tasks complete)
4. Visual progress representation (progress bar, completion counter, or similar) updates immediately when task completed
5. Progress indicator avoids negative framing - shows accomplishment not remaining burden
6. When only 1-2 tasks remain, special encouraging message appears from character (e.g., "[Character name] is so proud! Only 2 left!")
7. Progress indicator is prominently positioned (top of Task List screen or similar high-visibility location)
8. Visual design uses positive colors (greens, warm yellows) not urgent/anxious colors (reds)
9. Progress percentage or fraction is visually clear even at a glance (supports check-leave-return pattern)
10. No countdown timer or time-based pressure indicators present
11. Progress state persists in localStorage and displays correctly after browser refresh
12. Character reactions feel personal and relational, creating emotional accountability ("I'm doing this WITH my friend" not "for a system")

---

### Story 1.6: Progressive Reward Reveal with Character Discovery

As a **child user**,
I want each completed task to unlock part of a mystery reward that my character companion is discovering with me,
so that I have immediate satisfaction, building anticipation, and feel like we're on an adventure together.

#### Acceptance Criteria

1. Reward reveal container is visible on Task List screen showing partial progress toward mystery, with character companion appearing near or interacting with it
2. Each task completion triggers visual evidence of reward unlocking (e.g., puzzle piece appears, progress bar fills, image section uncovers) with character reacting excitedly
3. Character provides discovery-themed feedback with each unlock (e.g., "[Character name] found something!", "We're getting closer!")
4. Reward content (final image or message) remains hidden/obscured until all tasks complete
5. Unlocking visual includes brief animation or transition (0.3-0.5 seconds) for satisfying feedback
6. Progressive reveal mechanism clearly shows proximity to full reveal (user can see they're getting closer)
7. Unlock animation includes sound effect (if sound enabled) to enhance dopamine feedback
8. Visual design maintains mystery element - can see THAT something is being revealed but not WHAT it is
9. Reward type (image, message, or treat description) is configurable via data structure
10. Reveal progress persists in localStorage - if browser closed and reopened, unlock progress matches task completion
11. Reward reveal area uses visual design that builds anticipation (treasure chest, gift box, mystery frame, etc.) with character positioned as co-discoverer
12. Character animation states (2-3 maximum) keep performance at 60fps target while adding personality

---

### Story 1.7: Final Reward Reveal & Character Celebration

As a **child user**,
I want to see the complete mystery reward with my character companion celebrating alongside me,
so that I feel triumphant, rewarded, and emotionally validated for completing my routine.

#### Acceptance Criteria

1. When final task is completed, automatic transition to Reward Reveal screen occurs
2. Full reward content displays prominently (image, congratulatory message, or treat description)
3. Character companion appears in celebratory state (jumping, dancing, or excited pose) as central part of celebration
4. Celebratory animation plays (confetti, stars, sparkles around character, or similar joyful visual effect)
5. Celebratory sound effect plays (if sound enabled) to mark achievement
6. Character-driven encouraging message displays (e.g., "[Character name] is SO proud! You're a Gymnastics Prep Expert!")
7. Character and child are framed as a team ("We did it together!")
8. "All Done!" or "Finish" button allows user to exit/complete the session
9. Celebration screen marks clear end of routine, transitioning user back to free play mindset
10. Visual design uses triumphant colors and joyful imagery appropriate for 8-year-old
11. Reward content is clear and satisfying (high-resolution image, readable text, etc.)
12. Completion state is saved to localStorage with timestamp for potential streak tracking later
13. Tapping "All Done" button resets task completion state for next session while preserving character selection
14. Character celebration feels personal and relational - child accomplished something meaningful WITH their companion

---

### Story 1.8: Visual Design & ADHD-Optimized Styling with Character System

As a **child user with ADHD**,
I want the interface to be visually comfortable and engaging with a friendly character companion,
so that I can focus on tasks without sensory overload while feeling emotionally connected.

#### Acceptance Criteria

1. Color palette uses calming primary colors (blues, teals) for backgrounds and structure
2. Accent colors (yellows, oranges, greens) are warm and encouraging without urgency (no reds)
3. Typography uses rounded, friendly sans-serif font (e.g., Nunito, Quicksand) at generous sizes (18px+ body, 24px+ headings)
4. Tap targets are large (minimum 80x80px) with adequate spacing (16px+) to prevent mis-taps
5. Visual hierarchy is clear - most important elements (task names, action buttons) are most prominent
6. Interface uses simple, recognizable icons that 8-year-old immediately understands
7. Character illustrations use simple, friendly style - think cheerful line art with gentle colors, not realistic or overly detailed
8. Character design includes 6 animal options (cat, dog, rabbit, koala, penguin, lion) with 2-3 emotional states each (neutral, encouraging, celebrating)
9. Character illustrations are static images with CSS transforms for animation (no complex sprite sheets or video) to maintain performance
10. Optional themed backgrounds (3 options: gym/arena, forest, beach) are subtle and don't compete visually with tasks or character
11. No busy backgrounds, complex textures, or distracting patterns - clean and focused
12. Contrast ratios meet minimum readability standards (4.5:1 for text)
13. Animations are smooth and purposeful, not chaotic or overstimulating
14. Overall aesthetic is playful but not childishly cartoonish - age-appropriate for 8-year-old
15. Character presence adds emotional warmth without adding visual clutter
16. Visual design passes review with parent (designer) for ADHD appropriateness and character appeal

---

### Story 1.9: iPad Responsiveness & Touch Optimization

As a **child user on iPad**,
I want the app to work smoothly whether I'm holding the iPad or it's propped on a counter,
so that I can comfortably interact with it in different situations.

#### Acceptance Criteria

1. Layout adapts gracefully between iPad portrait orientation (1620px height) and landscape (2160px width)
2. All interactive elements remain accessible and properly sized in both orientations
3. No horizontal scrolling required in either orientation
4. Touch interactions feel responsive with no noticeable lag between tap and visual response
5. Tap areas are generously sized with no small, difficult-to-hit buttons
6. Works correctly on iPad 10.2" (primary device) and larger iPad Pro sizes
7. Tested specifically on Safari iOS 14+ with actual device, not just browser emulation
8. No zoom or pinch-to-zoom issues - interface is appropriately sized by default
9. Animations render smoothly at 60fps on actual iPad hardware
10. App loads and performs well on iPad connected to typical home WiFi
11. Touch events (tap, not hover) are the primary interaction model throughout

---

## Epic 2: Sustainability & Configuration

**Expanded Goal:** Transform the validated MVP into a sustainable, configurable tool that can be easily maintained and adapted for long-term use. This epic adds parent-facing features (configuration interface, settings management) and refinements (offline support, performance optimization) that enable weekly reward rotation, testing of different interaction modes, and reliable daily use without developer intervention. Success means parent can independently manage activities, tasks, and rewards while testing what works best for their daughter over multiple weeks.

### Story 2.1: Parent Configuration Interface with Character & Theme Customization

As a **parent administrator**,
I want a simple interface to edit activities, tasks, rewards, character selection, and themes without editing code,
so that I can easily update content weekly and test different approaches to keep my daughter engaged.

#### Acceptance Criteria

1. Separate "Parent Mode" or admin screen accessible via specific URL path (e.g., `/admin`) or hidden button sequence
2. Configuration interface allows editing of activity name (e.g., "Saturday Gymnastics")
3. Character selection interface allows choosing from 6 animal options (cat, dog, rabbit, koala, penguin, lion) with preview images
4. Character naming field allows parent to set or update the character's name (e.g., "Sparkle", "Buddy")
5. Theme/background selection allows choosing from 3 preset environments (gym/arena, forest, beach) with preview thumbnails
6. Adventure theme text field allows parent to customize the activity subtitle (e.g., "Training Day with Champion [Character]")
7. Interface provides task list management: add task, remove task, reorder tasks, edit task names
8. Each task allows editing of associated icon (selection from predefined icon library or custom image upload)
9. Reward configuration interface allows setting reward type (image, message, or treat description) and content
10. Reward image can be uploaded and stored in appropriate assets folder
11. Simple "Save" button persists all changes to localStorage or configuration file
12. Changes take effect immediately - next session uses updated configuration
13. Interface includes validation to prevent empty tasks, missing rewards, broken image links, or missing character selection
14. Parent configuration interface uses simple forms and inputs - no technical knowledge required
15. Optional "Reset to Default" button restores original gymnastics configuration for testing
16. Configuration interface is NOT accessible from child-facing screens (intentionally obscured/protected)
17. Character and theme customization takes less than 2 minutes to complete

---

### Story 2.2: Settings & Customization Options

As a **parent administrator**,
I want to configure interface settings and sensory options,
so that I can test what works best for my daughter's specific ADHD profile.

#### Acceptance Criteria

1. Settings interface accessible from Parent Mode allows toggling viewing modes ("Show all tasks" vs. "Two-choice pattern")
2. Sound effects toggle (on/off) available with immediate effect on next task completion
3. Haptic feedback toggle (on/off) available if device supports vibration API
4. Visual intensity setting allows testing "High stimulation" (bright colors, frequent animations) vs. "Low stimulation" (muted palette, minimal animation)
5. Settings are persisted in localStorage and apply across all sessions
6. Settings changes take effect immediately without requiring app restart
7. Preview functionality allows parent to see how settings affect interface before deploying to child
8. Optional: Time awareness indicator toggle (show/hide ambient time visual)
9. Default settings are pre-configured based on research recommendations (all features enabled initially)
10. Settings interface includes brief explanation of each option to guide parent decision-making

---

### Story 2.3: Reward Rotation System

As a **parent administrator**,
I want an easy way to manage and rotate rewards weekly,
so that novelty remains high and my daughter stays motivated beyond the first few uses.

#### Acceptance Criteria

1. Reward bank interface allows parent to pre-load multiple rewards (10-20) with names, content, and type
2. System can randomly select a reward from the bank for each session (if randomization enabled)
3. Manual reward selection option allows parent to choose specific reward for upcoming session
4. Reward history tracking shows which rewards have been used recently to avoid immediate repetition
5. Quick "Change Reward" button in Parent Mode allows swapping reward for next session in under 1 minute
6. Reward upload process is simple - drag/drop image or paste message text
7. Reward preview shows parent what child will see when revealed
8. Weekly rotation workflow takes less than 5 minutes total (NFR9 requirement)
9. System suggests unused rewards from bank to streamline parent workflow
10. Reward bank persists in localStorage with all uploaded content accessible offline

---

### Story 2.4: Character-Driven Re-entry Experience Enhancement

As a **child user**,
I want my character companion to welcome me back and remind me of my progress,
so that I immediately know what I accomplished and what to do next without confusion.

#### Acceptance Criteria

1. When app regains focus (after backgrounding or device wake), brief character-driven "Welcome back!" message appears (e.g., "[Character name] missed you!")
2. Character animation briefly shows excitement at child's return (simple bounce or wave)
3. Just-completed task is visually highlighted or has brief animation acknowledging the accomplishment
4. Character provides affirmation of what was accomplished (e.g., "[Character name] saw you brush your hair! Amazing!")
5. Updated progress is immediately visible (e.g., "3 done! 3 to go!") delivered in character's voice
6. If all tasks complete, transition to Reward Reveal screen happens automatically on re-entry
7. Re-entry feedback includes character-driven encouraging message (e.g., "[Character name] says: Nice work! What's next?")
8. Visual state clearly shows what was just done and what remains (supports working memory challenges)
9. No modal dialogs or popups that require dismissal - feedback is part of main interface
10. Re-entry animation is brief (0.5 seconds max) to avoid delaying continuation
11. If child was away for extended period (15+ minutes), character provides gentle reminder of activity (e.g., "[Character name]: Still getting ready for gymnastics!")
12. Re-entry experience maintains flow and emotional connection - feels like reuniting with a supportive friend, not interruption or penalty for leaving

---

### Story 2.5: PWA Offline Support

As a **child user**,
I want the app to work even if the internet connection drops,
so that WiFi issues don't interrupt my routine.

#### Acceptance Criteria

1. Service worker registered that caches all application assets (HTML, CSS, JavaScript, images, sounds)
2. After first visit, app loads and functions completely offline (no internet required)
3. PWA manifest.json file configured with app metadata (name, icons, theme colors)
4. "Add to Home Screen" capability enabled on iPad Safari
5. When added to home screen, app icon displays custom icon (not generic browser icon)
6. Opening from home screen icon launches in standalone mode (feels like native app)
7. Offline status does not prevent task completion, progress tracking, or reward reveal
8. localStorage data persistence works independently of network connectivity
9. If new version of app is deployed, service worker updates automatically on next online connection
10. Offline functionality is tested by enabling airplane mode on iPad and verifying full feature set works

---

### Story 2.6: Performance Optimization & Polish

As a **child user**,
I want the app to feel fast, smooth, and polished,
so that interactions are satisfying and I'm not distracted by slow loading or janky animations.

#### Acceptance Criteria

1. Initial page load time is under 2 seconds on typical home WiFi (NFR1 verified)
2. Task completion interactions respond within 200ms (NFR2 verified)
3. All animations render at consistent 60fps on iPad Safari (NFR3 verified)
4. Images are optimized (compressed, appropriately sized) to minimize load time
5. CSS and JavaScript are minified for production deployment
6. Asset loading is optimized (critical CSS inline, non-critical resources lazy-loaded)
7. Reward images load quickly when revealed (pre-fetched or optimized for fast display)
8. No visible layout shifts or content jumping during page load
9. Smooth transitions between screens (Start → Task List → Reward Reveal) with no jarring cuts
10. Overall experience feels polished and professional, not rough prototype
11. Performance tested on actual iPad hardware, not just desktop browser emulation
12. Visual refinements applied based on first user test feedback (typography, spacing, color adjustments)

---

## Checklist Results Report

### Executive Summary

**Overall PRD Completeness:** 96%  
**MVP Scope Appropriateness:** ✅ **Just Right** - Lean validation focused, sustainable beyond initial test  
**Readiness for Architecture Phase:** ✅ **READY FOR ARCHITECT**  
**Most Critical Concern:** Monitoring/observability not addressed (acceptable for MVP)

This PRD is exceptionally well-structured for an ADHD-focused MVP. It demonstrates deep understanding of the problem space through incorporated research (brainstorming session, ADHD neuroscience), provides clear technical constraints that enable rapid development, and sizes the MVP appropriately for validation without over-engineering.

### Category Validation Results

| Category                         | Status  | Score | Critical Issues |
| -------------------------------- | ------- | ----- | --------------- |
| 1. Problem Definition & Context  | PASS    | 100%  | None |
| 2. MVP Scope Definition          | PASS    | 95%   | None |
| 3. User Experience Requirements  | PASS    | 100%  | None |
| 4. Functional Requirements       | PASS    | 98%   | None |
| 5. Non-Functional Requirements   | PASS    | 95%   | Minor: localStorage backup risk noted but acceptable |
| 6. Epic & Story Structure        | PASS    | 100%  | None |
| 7. Technical Guidance            | PASS    | 95%   | None |
| 8. Cross-Functional Requirements | PARTIAL | 85%   | Monitoring not addressed (acceptable for MVP) |
| 9. Clarity & Communication       | PASS    | 90%   | Missing visual diagrams (low priority) |

### Key Findings

**Strengths:**
- Problem definition is evidence-based with quantified impact (2-hour window, 8-10 reminders needed)
- MVP scope is appropriately minimal - Epic 1 validates hypothesis, Epic 2 adds sustainability
- Requirements are comprehensive, testable, and written from user perspective
- Story sizing is appropriate for AI agent execution (2-4 hours per story)
- Technical constraints are explicit and realistic (zero budget, solo developer, 1-2 week timeline)
- ADHD-specific design considerations demonstrate deep user understanding

**Areas for Enhancement (Non-Blocking):**
- Visual user flow diagram would enhance clarity (30 min effort)
- localStorage backup strategy could be documented (15 min effort)
- Operational monitoring explicitly noted as Phase 2 consideration (5 min effort)

**Technical Risks Identified:**
1. Progressive reward reveal implementation complexity (architect should prototype early)
2. 60fps animation performance on iPad Safari (test early in development)
3. Service worker complexity for PWA offline support (evaluate feasibility vs timeline)

### Final Verdict

## ✅ **READY FOR ARCHITECT**

This PRD successfully balances specificity for implementation with flexibility for technical decision-making. The architect has sufficient information to make informed decisions while maintaining appropriate flexibility. No blocking gaps identified - all issues are minor enhancements appropriate for post-MVP or future phases.

*PM Checklist validation completed by PM John on January 19, 2026*

---

## Next Steps

### UX Expert Prompt

Hey UX Expert! 👋

I've completed the PRD for the ADHD Task Helper Tool - a gamified web app to help an 8-year-old with ADHD complete her Saturday gymnastics routine independently. We're validating whether the "advent calendar" reward reveal mechanic can overcome ADHD executive function challenges.

**What I need from you:**

Create visual designs and UX specifications based on this PRD (@docs/prd.md) and the Project Brief (@docs/brief.md). Focus on:

1. **Visual User Flow Diagram** - Map the Start → Task List → Reward Reveal flow including re-entry states and the check-leave-return pattern

2. **Reward Reveal Mechanic Design** - Explore 2-3 visual concepts for the progressive reveal (puzzle pieces? progress bar? image uncovering? mystery box?). Must show THAT progress is happening without revealing WHAT the reward is.

3. **ADHD-Optimized Interface Design** - Create high-fidelity mockups for:
   - Start/Activation Screen
   - Task List/Progress View (primary screen)
   - Reward Reveal/Celebration Screen
   
   Balance "calming but engaging" - think Duolingo's friendly UX meets Khan Academy Kids' accessibility, NOT overstimulating game chaos.

4. **Design System Basics** - Define:
   - Color palette (calming blues/teals + warm accent yellows/oranges)
   - Typography (rounded sans-serif, 18px+ body, 24px+ headings)
   - Iconography style (simple, recognizable for 8-year-old)
   - Animation principles (smooth 60fps, celebratory not chaotic)

5. **Responsive Layouts** - iPad portrait and landscape orientations (2160x1620px)

**Critical constraints:**
- Target user is 8-year-old child with ADHD (time blindness, sensory sensitivities, dopamine-driven motivation)
- Success-only approach (no red/urgent colors, no punishment mechanics)
- Large tap targets (80x80px minimum) for motor skills
- Must work on iPad Safari iOS 14+
- Solo developer will implement, so keep complexity reasonable

**Key insight from research:** The check-leave-return pattern means interface must be instantly comprehensible at a glance when child returns. No "where was I?" confusion.

**Deliverable:** Visual design specifications document or Figma file showing all screens, interactions, and design system elements.

Ready to create something that makes an ADHD brain go "Ooh, I want to see what happens next!"? Let's do this! 🎨

---

### Architect Prompt

Hey Architect! 🏗️

I've finalized the PRD for the ADHD Task Helper Tool - a web-based MVP that gamifies task completion for an 8-year-old with ADHD. We're validating the approach on a tight timeline (1-2 weeks build, 3-4 weeks testing).

**What I need from you:**

Create the technical architecture based on this PRD (@docs/prd.md) and Brief (@docs/brief.md). We need pragmatic decisions that enable a solo developer with design background to ship quickly while maintaining quality.

**Key architectural decisions to make:**

1. **Progressive Reward Reveal Implementation** - This is the core gamification mechanic. How do we technically implement a visual that:
   - Shows progress with each task completion (6 tasks total)
   - Maintains mystery (can see THAT unlocking is happening but not WHAT reward is)
   - Performs smoothly at 60fps on iPad Safari
   
   Evaluate: CSS clip-path animation? Canvas-based reveal? SVG mask progression? Recommend specific approach.

2. **State Management Pattern** - Vanilla JS is preferred (no framework for MVP). How should we:
   - Structure state (simple object? localStorage wrapper class?)
   - Handle task completion updates
   - Persist and restore state across browser sessions
   - Keep code modular without build tools (ES6 modules sufficient?)

3. **Animation Approach** - Need 60fps on iPad Safari. Recommend:
   - CSS animations vs requestAnimationFrame vs lightweight library (Anime.js/GSAP)?
   - How to achieve smooth transitions and celebratory feedback
   - Performance testing approach to validate 60fps target

4. **PWA Offline Support Feasibility** - Story 2.5 requires offline capability via service worker. Given timeline and solo developer constraints:
   - Is service worker worth the complexity for MVP?
   - Alternative: rely on browser caching only?
   - Your recommendation with rationale

5. **Project Structure & Scaffolding** - Define:
   - File/folder organization for vanilla JS app
   - HTML structure and component boundaries
   - CSS organization approach (single file? modular? utility-first?)
   - localStorage schema and access patterns
   - Development workflow without build tools

**Critical technical constraints:**
- Zero budget (free hosting only - Netlify/Vercel/GitHub Pages)
- Solo developer, design background, basic web dev skills
- 1-2 week timeline to shippable MVP
- Must work on iPad Safari iOS 14+
- No backend, no user accounts (localStorage only)
- Performance: <2s load, <200ms interaction response, 60fps animations

**Technical risks to address:**
- Can we achieve 60fps web animations on older iPads?
- What if localStorage gets cleared mid-routine?
- How complex is progressive reveal implementation?

**Deliverable:** Architecture document with:
- Technology stack recommendations (with rationale)
- Project structure and file organization
- State management pattern and code examples
- Progressive reveal implementation approach
- Performance testing strategy
- Development workflow and deployment process
- Risk mitigation for identified technical concerns

Think "pragmatic MVP architecture" not "enterprise-scale system." We need to ship quickly, validate the hypothesis, then decide if it's worth scaling.

Let me know if you need clarification on any requirements! 🚀

---

