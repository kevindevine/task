# Project Brief: ADHD Task Helper Tool

**Version:** 1.0  
**Date:** January 19, 2026  
**Author:** Business Analyst Mary  
**Status:** Draft for PM Review

---

## Executive Summary

The ADHD Task Helper is a gamified web application designed to help an 8-year-old girl with ADHD complete multi-step routines independently. Starting with Saturday gymnastics preparation, the tool addresses time blindness, mid-task distraction, and self-interruption through a motivating "advent calendar" mechanic that rewards task completion with progressive unlocks.

**Primary Problem:** Children with ADHD struggle with executive function challenges—particularly time blindness and mid-task completion—making multi-step routines difficult despite adequate time windows and verbal reminders.

**Target Market:** Initially, one 8-year-old user (MVP validation), with potential to scale to ADHD families needing assistive technology for routine completion.

**Key Value Proposition:** Unlike verbal reminders that can't persist through task completion, this tool provides sustained motivation through desirability-driven gamification, accommodating the unique "check-leave-return" pattern of ADHD task behavior while preserving child autonomy through flexible task ordering.

---

## Problem Statement

### Current State & Pain Points

Kevin's 8-year-old daughter has ADHD and struggles to complete multi-step morning routines despite having adequate time (2-hour window from 8am-9:45am for Saturday gymnastics). The challenge manifests in three specific ways:

1. **Time Blindness**: She enjoys breakfast and play activities, losing track of time passing. This isn't resistance—it's a neurological inability to perceive time internally.

2. **Mid-Task Abandonment**: Verbal reminders successfully initiate tasks (brushing hair, getting dressed), but she self-interrupts or forgets she was in the middle of completing them. The failure point is task completion, not task initiation.

3. **Working Memory Challenges**: She returns from completing one task but forgets what comes next, or gets distracted between hearing a reminder and acting on it.

### Impact of the Problem

- **For the child**: Last-minute rushing creates stress and anxiety around activities she enjoys (gymnastics). Repeated experience of "failure" (not being ready on time) damages self-efficacy.

- **For the parent**: Constant verbal reminders require ongoing presence and attention, creating parent fatigue. The system breaks down as soon as the parent stops actively managing every transition.

- **Quantified impact**: A 2-hour window becomes a last-minute rush, with the child often not ready by departure time despite adequate time availability.

### Why Existing Solutions Fall Short

- **Verbal reminders**: Cannot persist through task completion; require constant parental presence; don't address mid-task distraction
- **Traditional checklists**: Assume continuous attention; don't provide motivation; don't accommodate the "check-leave-return" pattern
- **Timer/alarm systems**: Create anxiety rather than motivation; highlight failure ("you're running out of time") rather than progress
- **Reward charts**: Delayed gratification doesn't work for ADHD brains needing immediate dopamine response

### Urgency & Importance

While Saturday gymnastics is currently the testing ground (low-stakes), the real urgency lies in school morning preparation. Success with this tool could scale to higher-stakes contexts where being late has consequences. Additionally, this addresses a broader gap in assistive technology—most ADHD tools target adults or assume continuous device engagement, leaving a gap for children with interrupted attention patterns.

---

## Proposed Solution

### Core Concept & Approach

The ADHD Task Helper is a web-based gamified task completion tool that leverages the "advent calendar" mechanic to sustain motivation through multi-step routines. The system works with—not against—ADHD attention patterns by designing for a "check-leave-return" interaction model where the device serves as a checkpoint rather than requiring continuous engagement.

### How It Works

1. Child opens the app to see today's activity (e.g., "Saturday Gymnastics")
2. A visual task list shows 5-6 flexible-order tasks (brush hair, get dressed, eat breakfast, fill water bottle, etc.)
3. Child selects any task in any order, leaves the device, completes the task
4. Returns to mark completion, receiving immediate micro-reward (animation, sound, visual progress)
5. Each completed task reveals part of a larger reward (progressive unlock mechanic)
6. Final task completion delivers full reward reveal (mystery element maintained throughout)

### Key Differentiators from Existing Solutions

- **Accommodates Interrupted Attention**: Unlike apps assuming continuous engagement, this tool is designed for the check-leave-return pattern typical of ADHD task behavior
- **Flexible Task Ordering**: Child maintains autonomy by choosing task sequence, reducing friction and honoring ADHD need for agency
- **Immediate + Progressive Rewards**: Combines micro-rewards per task (dopamine hits) with mystery end reward (anticipation building)
- **Desirability Over Compliance**: Motivation comes from wanting the reward, not from "should" or parental pressure
- **Sustainable Parent Workflow**: Easy setup and reward rotation system prevents parent burden that causes tool abandonment

### Why This Solution Will Succeed Where Others Haven't

1. **Addresses Dopamine Deficit**: ADHD brains have structural differences in dopamine pathways. This tool compensates with immediate reward feedback rather than relying on delayed gratification or willpower.

2. **Externalizes Executive Function**: The app provides the working memory (task list persists), planning support (progress indicator), and completion tracking that ADHD brains struggle to maintain internally.

3. **Renewable Motivation**: Variable reward system prevents habituation—the mystery element keeps novelty high even as routine becomes familiar.

4. **Built for Real-World Context**: Recognizes that tasks happen in different locations (bathroom, bedroom, kitchen) and that device can't follow child through physical space.

### High-Level Product Vision

Starting with a focused web MVP validating core mechanics (visual task list, progress indicator, reward reveal), the tool can evolve into a comprehensive ADHD routine management system. Future vision includes activity templates for common scenarios (school morning, party prep, bedtime), parent customization interfaces, and potential to serve thousands of ADHD families as a packaged product.

---

## Target Users

### Primary User Segment: 8-Year-Old Child with ADHD

**Demographic Profile:**
- Age: 8 years old
- Gender: Female
- Location: Ireland
- Condition: ADHD diagnosis
- Setting: Home environment, structured activities (gymnastics, school)
- Device access: iPad available for app use

**Current Behaviors & Workflows:**
- Enjoys present-moment activities (breakfast, play) and becomes deeply engaged
- Responds to verbal reminders by initiating tasks but struggles to complete them
- Self-interrupts mid-task or forgets what she was doing
- Demonstrates high engagement with rewarding experiences (advent calendar toys sustained 24 days of motivation)
- Prefers autonomy and choice in how she approaches tasks
- Physical movement between task locations (bathroom, bedroom, kitchen) means leaving device behind

**Specific Needs & Pain Points:**
- **Time Blindness**: Cannot internally perceive time passing; 2-hour window feels the same as 20 minutes
- **Working Memory Support**: Forgets task sequence or that she was mid-task
- **Motivation to Complete**: Initiates tasks but needs external motivation to finish them
- **Non-Anxious Time Awareness**: Needs to know when time is running short without countdown pressure creating panic
- **Immediate Rewards**: ADHD brain structure requires immediate dopamine feedback, not delayed gratification
- **Sustained Novelty**: Habituation happens quickly; static rewards lose effectiveness after first use

**Goals They're Trying to Achieve:**
- Complete morning routines independently without parent reminders
- Get ready for activities she enjoys (gymnastics) without last-minute stress
- Feel capable and successful rather than experiencing repeated "failure"
- Have fun with the process rather than experiencing it as nagging
- Maintain autonomy over how and when tasks are completed

### Secondary User Segment: Parent/Caregiver

**Demographic Profile:**
- Parent of ADHD child(ren)
- Designer by trade with technical skills to build MVP
- Time-constrained (needs sustainable solutions, not high-maintenance systems)
- Motivated to reduce parenting friction while supporting child development

**Current Behaviors & Workflows:**
- Provides verbal reminders throughout morning routine
- Constant presence required to maintain child's progress
- Experiences fatigue from repetitive reminder/management cycle
- Wants child to develop independence but lacks effective tools

**Specific Needs & Pain Points:**
- **Sustainable Setup**: Tool must be easy to configure and maintain or it won't be used long-term
- **Reward Rotation**: Needs simple way to keep rewards fresh without constant effort
- **Minimal Intervention**: Tool should reduce parental involvement, not require more
- **Validation Before Investment**: Needs to prove concept works before committing to expensive native app development
- **Scalability**: If successful with gymnastics, needs to work for school mornings and other contexts

**Goals They're Trying to Achieve:**
- Reduce morning routine stress for both child and parent
- Foster child's executive function development and independence
- Find assistive technology that compensates for ADHD challenges
- Validate whether gamification approach works before scaling
- Potentially help other ADHD families if tool proves effective

---

## Goals & Success Metrics

### Business Objectives

- **Validate core concept within 3 weeks**: Successful completion of gymnastics preparation for 2-3 consecutive Saturdays with reduced parental intervention (target: 50% fewer verbal reminders)

- **Prove gamification effectiveness**: Demonstrate that reward-based motivation can overcome ADHD distraction during multi-step routines (measured by task completion rate without abandonment)

- **Achieve sustainable parent workflow**: Tool setup and reward rotation takes <15 minutes weekly, making it maintainable long-term

- **Establish scalability potential**: If gymnastics MVP succeeds, validate tool works for school morning routine (higher stakes, tighter time window) within 6 weeks

- **Make data-driven native app decision**: Gather sufficient usage data from web MVP to determine whether native iOS investment is warranted (target: 80%+ engagement rate over 4 weeks)

### User Success Metrics

- **Child Independence**: Daughter completes 4+ of 6 tasks without verbal reminders (baseline: 1-2 tasks)

- **On-Time Readiness**: Ready for gymnastics departure with 10+ minutes buffer (baseline: last-minute rush or late)

- **Sustained Engagement**: Child voluntarily opens app and marks tasks complete for 3+ consecutive weeks (measures intrinsic motivation)

- **Positive Emotional Experience**: Child reports enjoying the tool and feeling proud of completion (qualitative assessment via parent observation and child interview)

- **Task Completion Rate**: 5+ of 6 tasks completed per session, regardless of order (measures effectiveness of flexible ordering)

- **Return-to-Complete Behavior**: Child returns to device to mark tasks complete 80%+ of the time (validates check-leave-return pattern design)

### Key Performance Indicators (KPIs)

- **Task Completion Rate**: Percentage of tasks completed per routine session | Target: 80%+ by week 3

- **Parent Reminder Reduction**: Number of verbal reminders needed per routine | Target: 3 or fewer (from baseline of 8-10)

- **Time to Ready**: Minutes from routine start to departure-ready state | Target: 60 minutes or less (within 2-hour window)

- **Engagement Persistence**: Number of consecutive weeks child uses tool before resistance/abandonment | Target: 4+ weeks (identifies extinction point)

- **Reward Effectiveness Duration**: How long before specific reward loses motivational power | Target: 1 week+ per reward type (informs rotation frequency)

- **Self-Initiated Usage**: Percentage of times child opens app without prompt | Target: 60%+ by week 4 (indicates true adoption)

---

## MVP Scope

### Core Features (Must Have)

- **Visual Task List with Flexible Ordering:** Display 5-6 tasks for the current activity (gymnastics preparation) that can be completed in any sequence. Each task shows clear title, optional icon, and completion state. Design accommodates the "check-leave-return" pattern where child views list, leaves device, completes task elsewhere, then returns to mark complete.

- **Progress Indicator:** Real-time visual representation of how many tasks remain and how close child is to completion. Uses motivating language ("Only 2 tasks left!") rather than countdown pressure. Could be progress bar, completion counter, or visual metaphor—key is making proximity-to-finish immediately obvious.

- **Reward Reveal Mechanic:** Progressive unlock system inspired by advent calendar. Each task completion triggers micro-reward (animation, sound, visual feedback), and final task reveals mystery reward. Mystery element sustains anticipation throughout routine. Rewards rotate weekly to prevent habituation.

- **Activity System:** Basic structure to define an activity (e.g., "Saturday Gymnastics") with associated task list. MVP focuses on single activity; system designed to accommodate multiple activities in future.

- **Task Completion Interaction:** Large, obvious buttons/tap targets for marking tasks complete. Immediate satisfying feedback (visual change, animation, sound) reinforces completion behavior. Interface designed for 8-year-old motor skills and attention span.

### Out of Scope for MVP

- Native iOS app (web-based only for MVP validation)
- Multiple activity templates (only gymnastics initially)
- Parent customization interface (can hardcode or use JSON config for MVP)
- Time tracking or countdown timers (addresses time blindness without anxiety)
- Multi-child support or profiles
- Activity history or streak tracking
- Print/export functionality
- Adaptive reward system or AI-driven features
- User accounts, cloud sync, or data persistence beyond localStorage
- Accessibility features beyond basic usability (can add post-validation)
- Sophisticated animations or transitions (simple, fast feedback only)

### MVP Success Criteria

The MVP is successful if:

1. **Child engages voluntarily** for at least 3 consecutive Saturday mornings without requiring parental prompts to open the app

2. **Task completion increases** from baseline 1-2 independent completions to 4+ tasks completed per routine

3. **Parental reminders decrease** by at least 50% (from 8-10 verbal reminders to 4-5 or fewer)

4. **Child reports positive experience** through observation and direct feedback—expresses enjoyment, doesn't show resistance or stress

5. **Technical stability holds** with web technology—no significant performance issues, works reliably on iPad browser, loads quickly enough not to disrupt flow

6. **Clear decision point reached** by week 4: either tool demonstrates sustained effectiveness (continue iterating) or identifies specific failure modes (pivot approach or abandon)

If these criteria are met, the MVP validates that gamification with flexible ordering and reward reveals can overcome ADHD distraction patterns, justifying further investment in native app development or feature expansion.

---

## Post-MVP Vision

### Phase 2 Features

Once gymnastics MVP validates core concept (3-4 weeks), immediate next priorities include:

- **School Morning Routine**: Apply proven mechanics to higher-stakes context with tighter time window. May require different task count (8-10 steps) and consideration of sequential dependencies (dressed before leaving). Success here proves tool works beyond single use case.

- **Parent Configuration Interface**: Simple web form allowing parent to create/edit activities, define task lists, and manage reward bank without editing code. Critical for sustainable long-term use and testing multiple activities.

- **Reward Rotation System**: Automated or semi-automated reward management—parent pre-loads 10-20 rewards, system randomly selects to maintain novelty. Prevents weekly manual configuration burden that leads to tool abandonment.

- **Activity Template Library**: Pre-built templates for common scenarios (party preparation, bedtime routine, homework session) that parent can customize. Reduces setup friction for expanding beyond gymnastics and school.

- **Enhanced Visual Feedback**: Richer animations, sound effects library (with on/off toggle for sensory sensitivities), haptic feedback on iPad, character-based "body doubling" presence. Increases engagement without changing core mechanics.

- **Streak Tracking**: Visual representation of consecutive successful completions (e.g., "4 Saturdays in a row!"). Leverages ADHD brain's affinity for pattern maintenance and provides intrinsic motivation beyond external rewards.

### Long-Term Vision (1-2 Years)

**Personal Use Evolution:**
- Multi-activity system supporting all family routines (mornings, evenings, weekend activities, special events)
- Younger sibling integration if/when she needs similar support
- Adaptive system that learns which rewards work best and when support is most needed
- Transition toward intrinsic motivation as executive function develops—gradually reducing external reward dependency

**Product Potential:**
- Native iOS app with polished UX, offline support, and device sync
- SaaS offering for ADHD families with subscription model (privacy-first, child-safe design)
- Pre-built routine library crowdsourced from parent community
- Multiple child profiles for families with several ADHD children
- Parent analytics dashboard showing patterns, improvements, and insights
- Integration with educational/therapeutic resources (OT recommendations, ADHD coaching)

### Expansion Opportunities

- **Adjacent Markets**: Tools for ADHD adults, autism spectrum routines, elderly cognitive support, brain injury rehabilitation

- **Therapeutic Integration**: Partner with occupational therapists, ADHD coaches, or special education professionals who could recommend/customize tool for clients

- **Educational Context**: Adapt for classroom use—teachers helping ADHD students manage multi-step assignments or transitions

- **Research Collaboration**: Partner with ADHD researchers to study effectiveness, contributing to evidence base for gamified assistive technology

- **Platform Expansion**: Beyond task completion—homework breakdown, social skill practice, emotional regulation support

---

## Technical Considerations

*Note: These represent initial technical thinking to inform MVP development. Final architecture decisions will be made by development team/architect based on actual constraints and best practices.*

### Platform Requirements

- **Target Platforms:** Web-based application, iPad-optimized (iOS Safari browser primary target)
- **Browser/OS Support:** 
  - Safari iOS 14+ (iPad primary device)
  - Modern browsers (Chrome, Firefox, Edge) for secondary access
  - Responsive design for tablet portrait and landscape orientations
  - Touch-optimized interface (large tap targets for 8-year-old motor skills)
- **Performance Requirements:**
  - Page load < 2 seconds on typical home WiFi
  - Task completion interactions respond < 200ms (immediate feedback critical for ADHD engagement)
  - Animations smooth at 60fps (janky performance breaks immersion)
  - Works offline after initial load (PWA capability) to prevent connectivity disruptions

### Technology Preferences

- **Frontend:** 
  - **Option 1 (Recommended for MVP):** Vanilla HTML/CSS/JavaScript with localStorage—fastest path for someone with design skills, no build tooling complexity, works immediately
  - **Option 2:** No-code tools (Glide, Bubble, Softr)—evaluate if coding feels too complex, but may limit customization
  - **Option 3 (Post-MVP):** Vue.js or React—if scaling to complex features, component architecture helps maintainability
  - **CSS Framework:** Tailwind CSS or simple custom CSS (avoid heavy frameworks like Bootstrap for performance)

- **Backend:** 
  - **MVP:** None required—localStorage for single-device persistence
  - **Phase 2:** Consider lightweight backend (Netlify Functions, Vercel, Supabase) when multi-activity or parent interface needs data management
  - **Long-term:** Node.js/Express or serverless architecture if scaling to multi-user product

- **Database:** 
  - **MVP:** Browser localStorage (task states, current activity, completion history)
  - **Phase 2:** Consider Airtable (easy parent editing) or Firebase (real-time sync)
  - **Long-term:** PostgreSQL or similar if productizing with user accounts

- **Hosting/Infrastructure:** 
  - **MVP:** Static hosting (Netlify, Vercel, GitHub Pages)—free tier, automatic HTTPS, instant deploys
  - **Phase 2+:** Same platforms support serverless functions if backend needed
  - **CDN:** Provided by hosting platform for fast asset delivery

### Architecture Considerations

- **Repository Structure:**
  - Single repository for MVP (web app only)
  - Monorepo structure if expanding to native app later (shared logic, separate UI layers)
  - Version control via Git (GitHub or GitLab)

- **Service Architecture:**
  - **MVP:** Single-page application (SPA) with client-side routing
  - Three primary views: Activity start screen, Task list/progress view, Reward reveal screen
  - Component-based structure even with vanilla JS (separate modules for task list, progress bar, reward system)
  - State management in simple JS object or localStorage (no Redux/Vuex needed for MVP)

- **Integration Requirements:**
  - No third-party integrations required for MVP
  - Potential future: Analytics (privacy-respecting, child-safe), cloud storage, parent dashboard

- **Security/Compliance:**
  - **MVP (single device, family use):** Minimal security concerns—no user accounts, no data transmission
  - **Data Privacy:** All data stays on device (localStorage), no tracking, no cookies beyond session management
  - **Future Product Considerations:** COPPA compliance (children under 13), GDPR if serving EU families, data encryption, secure authentication
  - **Content Safety:** If reward system includes images, parent-controlled only (no user-generated content in MVP)

### Technical Risks & Mitigation

- **Risk:** localStorage data loss if browser cache cleared
  - *Mitigation:* Minimal risk for MVP (single activity testing), add export/backup in Phase 2

- **Risk:** Web app performance insufficient for engaging experience
  - *Mitigation:* Validate with simple prototype before full build, optimize animations, progressive enhancement

- **Risk:** Parent technical barrier prevents setup/customization
  - *Mitigation:* Initial hardcoded configuration acceptable for MVP, prioritize simple configuration UI for Phase 2

- **Risk:** iPad browser limitations (no notifications, limited offline)
  - *Mitigation:* Design doesn't rely on push notifications, PWA offline support covers connectivity gaps

---

## Constraints & Assumptions

### Constraints

- **Budget:** 
  - Zero budget for MVP development—requires free tools, hosting, and resources
  - No budget for professional development services or design assets
  - Potential small budget for reward items (treats, small toys) during testing phase
  - Native app development ($5K-$15K estimate) only considered after MVP validation

- **Timeline:** 
  - "Soon" urgency—tool needed for upcoming Saturday gymnastics sessions
  - MVP target: 1-2 weeks from concept to testable version
  - Validation period: 3-4 weeks of real-world testing
  - Total timeline to decision point: 6 weeks maximum
  - Competing priority: Parent has limited development time (evenings/weekends)

- **Resources:** 
  - Solo developer/designer (parent) with design background, basic web development skills
  - No development team, no QA resources, no technical support
  - Single test user (8-year-old daughter) for MVP validation
  - One test device (iPad) in household context
  - Limited technical depth—simple solutions preferred over complex architectures

- **Technical:** 
  - Must work on iPad Safari browser (family's existing device)
  - Cannot require app store approval process (too slow for MVP timeline)
  - No backend infrastructure knowledge or hosting budget
  - Performance limited by web technology on tablet browser
  - Must accommodate intermittent WiFi connectivity (home network reliability)

### Key Assumptions

**User Behavior Assumptions:**
- Child will voluntarily engage with gamified tool if rewards are desirable enough
- Mystery/progressive reward mechanic will sustain motivation beyond initial novelty (at least 3-4 weeks)
- Flexible task ordering will reduce friction and increase autonomous completion
- Child can independently interact with iPad web app without constant parental assistance
- "Check-leave-return" pattern will work in real-world physical task execution

**Technical Assumptions:**
- Web technology can deliver engaging-enough experience for 8-year-old user
- localStorage persistence is sufficient for MVP data needs
- Simple animations and interactions won't require native app polish
- iPad Safari performance is adequate for responsive, smooth interface
- Free hosting platforms (Netlify/Vercel) provide reliable uptime

**Problem/Solution Assumptions:**
- Gamification addresses root cause (dopamine-driven motivation) rather than symptoms
- External motivation system doesn't create problematic long-term reward dependency
- Success with gymnastics will translate to school mornings (different context, similar challenges)
- Tool effectiveness depends primarily on reward desirability, not interface sophistication
- Parents can manually configure rewards frequently enough to maintain novelty

**Market/Scale Assumptions:**
- Other ADHD families face similar challenges and would benefit from this approach
- Tool designed for one child contains generalizable patterns applicable to broader ADHD population
- MVP learnings from single user are sufficient to inform productization decisions
- Privacy-first, no-account approach is viable for family product (not just personal tool)

**Timeline Assumptions:**
- 3-4 weeks is sufficient validation period to assess effectiveness
- Habituation/extinction point will become apparent within 4-6 weeks of testing
- Decision about native app investment can be made confidently after single-season validation
- Iterating on web MVP is faster/cheaper than building native app with wrong assumptions

---

## Risks & Open Questions

### Key Risks

- **Novelty Extinction (HIGH IMPACT, HIGH LIKELIHOOD):** Reward system loses effectiveness after initial excitement wears off (Week 3-4 typical ADHD habituation point). Child becomes habituated to rewards and tool becomes "just another checklist." *Impact:* Tool abandonment, back to verbal reminders. *Mitigation:* Build reward rotation from start, test multiple reward types early, plan for weekly novelty refresh, monitor engagement closely to catch early warning signs.

- **Reward Dependency Creation (MEDIUM IMPACT, MEDIUM LIKELIHOOD):** Child becomes dependent on external rewards for task completion, never developing intrinsic motivation or executive function skills. Tool works short-term but hinders long-term development. *Impact:* Creates unsustainable system requiring escalating rewards. *Mitigation:* Research transition strategies from extrinsic to intrinsic motivation, consult with ADHD specialists, plan gradual reward fading approach, balance tool use with executive function coaching.

- **Technical Performance Inadequacy (MEDIUM IMPACT, LOW LIKELIHOOD):** Web app performance on iPad Safari insufficient to create engaging experience. Slow loads, janky animations, or interaction delays break immersion and reduce motivation. *Impact:* Child disengagement due to poor UX rather than concept failure. *Mitigation:* Build simple prototype first to test performance, optimize animations, use progressive enhancement, keep scope minimal for MVP.

- **Parent Configuration Burden (HIGH IMPACT, MEDIUM LIKELIHOOD):** Manual reward setup and rotation becomes too time-consuming for parent to maintain. Tool works initially but becomes unsustainable as weekly reward changes require significant effort. *Impact:* Tool abandonment due to parent fatigue, not child disengagement. *Mitigation:* Prioritize simple configuration in Phase 2, pre-create reward bank, test low-effort rotation methods during MVP.

- **Context-Specific Success (MEDIUM IMPACT, MEDIUM LIKELIHOOD):** Tool works for gymnastics (low-stakes, fun activity) but fails for school mornings (higher stress, tighter deadline, less desirable endpoint). Success doesn't generalize to more important contexts. *Impact:* Limited utility, requires different solution for critical use cases. *Mitigation:* Test school morning context within 6 weeks of gymnastics validation, identify context-specific variables, design for stress/deadline scenarios.

- **Single-User Design Bias (LOW IMPACT, MEDIUM LIKELIHOOD):** Tool designed specifically for one child's preferences/needs doesn't work for other ADHD children. Productization requires complete redesign rather than generalization. *Impact:* Limits scalability if tool is too personalized. *Mitigation:* Document what's specific to test user vs. general ADHD patterns, research existing ADHD tools, test with second user (younger sibling) when appropriate.

### Open Questions

**About Rewards & Motivation:**
- What makes a reward desirable enough to overcome distraction for an entire 90-minute morning routine?
- How frequently must rewards rotate to maintain novelty—daily, weekly, activity-based?
- Should rewards be primarily digital (unlockable images/animations), physical (treats/toys), or hybrid?
- At what point should external reward system transition toward intrinsic motivation building?
- Can variable reward scheduling (unpredictable) increase sustainability vs. predictable rewards?
- What happens when "best" rewards have all been used and novelty is exhausted?

**About Time & Awareness:**
- How do we balance time awareness (addressing time blindness) with avoiding anxiety (countdown pressure)?
- Should time be represented at all, or should progress (tasks remaining) be the only indicator?
- Does making time visible help or harm ADHD executive function development?
- What's the right pacing between tasks—should system suggest timing or leave fully flexible?

**About Design & Interaction:**
- Should all tasks be visible simultaneously, or should system show 2-3 at a time to reduce overwhelm?
- Does completing tasks in any order create problems (e.g., "get dressed" before "shower")?
- How should system handle task abandonment—gentle reminder, no feedback, or parent alert?
- What's the right balance between visual stimulation (engaging) and simplicity (not overwhelming)?
- Should there be a "body doubling" character/mascot, or does that add distraction?

**About Failure States:**
- How should system handle running out of time without all tasks complete—no reward, partial reward, or no acknowledgment?
- What if child marks tasks complete without actually doing them—trust system, verification, or parent spot-check?
- Should system track "failures" (incomplete routines) or only celebrate successes?

**About Scalability & Long-Term:**
- If tool succeeds, what's the path to helping other ADHD families—open source, paid app, or keep private?
- How do you design for ADHD sustainability beyond the novelty period—is that even possible?
- Should younger sibling eventually use same tool, separate instance, or different approach?
- What role should parents play long-term—active configuration, passive observation, or phased withdrawal?

### Areas Needing Further Research

- **ADHD Reward Psychology:** Research optimal reward schedules for ADHD brains, transition strategies from extrinsic to intrinsic motivation, variable reward effectiveness studies, dopamine-driven motivation architecture

- **Executive Function Development:** Study whether assistive technology helps or hinders natural executive function development, research scaffolding vs. dependency creation, investigate age-appropriate independence expectations

- **Existing ADHD Tools Analysis:** Deep dive into Tiimo, Brili, Goblin Tools, Habitica—what works, what fails, why users abandon, how they handle novelty exhaustion

- **Gamification Best Practices:** Research effective gamification for children with ADHD specifically (not general gamification), study progression systems that sustain engagement, investigate reward fatigue mitigation

- **Time Blindness Solutions:** Explore non-anxious time representation methods, research Time Timer and visual timer effectiveness, study ADHD-friendly time awareness tools

- **Child Development & Ethics:** Consult ADHD specialists about reward system appropriateness, research ethical considerations of behavior modification tools for children, investigate long-term outcomes of gamified task systems

---

## Appendices

### A. Research Summary

**Brainstorming Session Analysis (January 19, 2026)**

A structured brainstorming session was conducted using multiple ideation techniques to explore the ADHD task helper concept. Full session results documented in `docs/brainstorming-session-results.md`.

**Key Findings:**

*Root Cause Analysis (Five Whys):*
- Primary challenge is neurological (time blindness, working memory deficits) not behavioral
- Mid-task completion is the failure point—child initiates tasks but self-interrupts
- Verbal reminders cannot persist through task completion, creating gap that tool must fill
- Low-stakes testing (gymnastics) validates approach before high-stakes application (school)

*User Perspective (Role Playing):*
- "Advent calendar" mechanic identified as highly effective sustained motivation model (24 consecutive days)
- "Check-leave-return" pattern discovered as fundamental design constraint
- Physical separation from device during task execution requires different design assumptions than typical apps
- "How close am I to done?" is more motivating than "What do I do next?"

*Practical Constraints (Resource Analysis):*
- Paper prototype testing revealed sustainability challenge—digital solution needed for weekly reward rotation
- Web-first strategy enables faster validation (1-2 weeks) vs. native app development (2-3 months)
- Parent setup burden identified as critical success factor—tool must be maintainable long-term

*First Principles Analysis:*
- Core problem: Cannot stay focused on completing tasks
- Solution requirement: Strong enough motivation to overcome distraction
- Motivation driver: Anticipation of something immediately desirable
- Open challenge: What makes rewards desirable enough to sustain beyond novelty period?

**ADHD-Specific Design Insights:**

Research into ADHD executive function and neuroscience revealed critical design principles:
- **Dopamine Architecture:** ADHD brains require immediate rewards (not delayed gratification) due to structural dopamine pathway differences
- **Executive Function Support:** Tool must externalize working memory (persistent task list), time management (visible progress), and completion tracking
- **Anxiety vs. Motivation Balance:** Countdown timers create performance anxiety that shuts down ADHD brains—progress indicators preferred over time pressure
- **Transition Support:** Moving from "fun activity" to "task mode" is neurological shift requiring activation ritual design
- **Sensory Considerations:** Customizable feedback needed due to ADHD sensory processing variability

**Research-Backed Patterns Identified:**
- Two-choice strategy (show 2 tasks at a time, not all 6) reduces overwhelm while preserving autonomy
- "Body doubling" effect (friendly character presence) provides accountability without parent involvement
- Streak mechanics leverage ADHD affinity for pattern maintenance
- Visual timer (fill-up progress bar, not countdown) provides ambient time awareness without stress

### B. References

**ADHD Resources:**
- "Smart but Scattered" by Peg Dawson - Executive function strategies for children
- "The Explosive Child" by Ross Greene - Collaborative problem-solving approaches
- "Driven to Distraction" by Edward Hallowell - Understanding ADHD neurology
- Executive function coaching research and methodologies
- ADHD gamification effectiveness studies

**Existing ADHD Tools for Analysis:**
- **Tiimo:** ADHD-specific planner with visual icons and routines
- **Brili:** Kid routine app with timer and reward systems
- **Habitica:** Gamification for habit building (adult-focused, good patterns)
- **Goblin Tools:** ADHD task breakdown and support tools
- **Time Timer:** Visual timer system commonly used for ADHD time management

**Technical Resources:**
- No-code platforms: Glide, Bubble, Softr (rapid prototyping options)
- Web technologies: HTML/CSS/JavaScript with localStorage for MVP
- Hosting: Netlify, Vercel, GitHub Pages (free static hosting)
- Design inspiration: Dribbble ("kids app UI"), Duolingo (reward mechanics), Pokemon GO (engagement patterns)

**Brainstorming Methods:**
- Five Whys (root cause analysis)
- Role Playing (user perspective exploration)
- Resource Constraints (practical MVP scoping)
- First Principles Thinking (core problem identification)
- BMAD-METHOD™ brainstorming framework

**Related Documentation:**
- Full brainstorming session results: `docs/brainstorming-session-results.md`
- ADHD-specific design considerations and research-backed recommendations included in brainstorming output

---

## Next Steps

### Immediate Actions

1. **Define Gymnastics Task List** (30 minutes, this week)
   - Document the 5-6 specific tasks for Saturday gymnastics preparation
   - Identify any sequential dependencies (if any exist)
   - Confirm task list with daughter to ensure completeness
   - Determine baseline completion behavior for metrics comparison

2. **Research and Select Tech Stack** (2-3 hours, this week)
   - Evaluate vanilla HTML/CSS/JS vs. no-code tools (Glide, Bubble)
   - Test simple prototype on iPad Safari to validate performance
   - Confirm localStorage capabilities meet MVP data needs
   - Select hosting platform (Netlify, Vercel, or GitHub Pages)
   - Set up development environment and repository

3. **Design User Experience Mockups** (4-6 hours, Week 1)
   - Sketch the check → leave → return flow (3 core screens)
   - Design reward reveal mechanic variations for testing
   - Mock up progress indicator options (progress bar, count, visual metaphor)
   - Test color palette options (calming but engaging)
   - Design task completion feedback (animation concepts, sound cues)
   - Create mobile-first iPad layouts (portrait and landscape)

4. **Build Web MVP** (6-8 hours, Week 2)
   - Implement three-screen flow: Start → Task List → Reward Reveal
   - Code flexible-order task list with completion interactions
   - Build progress indicator with motivating language
   - Implement reward reveal mechanic with mystery element
   - Add basic reward rotation capability (even if manual)
   - Test thoroughly on iPad Safari

5. **Prepare Test Environment** (1 hour, before first test)
   - Load initial rewards into system (images, messages, or treat assignments)
   - Brief daughter on tool purpose without over-explaining mechanics
   - Set up observation notes system (spreadsheet for tracking)
   - Define success criteria for first Saturday test
   - Plan backup approach if tool fails completely

6. **Execute First Test** (Saturday Week 3)
   - Observe daughter's interaction without interference
   - Track: voluntary engagement, task completion, reminder count, emotional response
   - Note what breaks down, what delights, what confuses
   - Interview daughter post-routine: what she liked, disliked, would change
   - Document findings immediately while fresh

7. **Iterate Based on Feedback** (Week 3-4)
   - Address critical UX issues discovered in first test
   - Adjust reward types/rotation based on effectiveness
   - Modify progress indicators if engagement patterns suggest changes
   - Test second and third Saturdays with iterative improvements

8. **Evaluate and Decide** (Week 4-6)
   - Assess whether MVP success criteria are met
   - Identify clear patterns in what works/doesn't work
   - Determine extinction point for novelty (if reached)
   - Decide: continue web iteration, invest in native app, or pivot approach
   - If successful, plan school morning context testing

### PM Handoff

This Project Brief provides the full context for the **ADHD Task Helper Tool**. The brainstorming session has thoroughly explored the problem space, identified ADHD-specific design requirements, and scoped a practical web-based MVP for validation.

**For Product Manager Review:**

Please review this brief thoroughly and consider:

1. **Problem Validation**: Does the problem statement resonate? Are there additional pain points or contexts we should explore?

2. **Solution Approach**: Is the gamified "advent calendar" mechanic the right starting point, or should we explore alternative motivation systems?

3. **MVP Scope**: Are the 5 core features sufficient to validate the concept, or are we missing critical elements? Is anything in-scope that should be deferred?

4. **Success Metrics**: Are the defined KPIs measurable and meaningful? What other metrics would help assess tool effectiveness?

5. **Risk Assessment**: Have we identified the most critical risks? Are mitigation strategies adequate?

6. **Next Phase Planning**: If MVP succeeds, is the Phase 2 roadmap (school mornings, parent interface, reward rotation) the right priority sequence?

**Recommended Next Steps for PM:**

- Work with me to refine any unclear or incomplete sections
- Validate technical approach with development resources if needed
- Suggest improvements to success criteria or testing methodology
- Help prioritize open questions that need answers before MVP build
- Clarify any constraints or assumptions that seem incorrect
- Prepare for PRD generation once brief is finalized

Once you're satisfied with this Project Brief, we can transition to **PRD Generation Mode** where we'll translate this foundational work into detailed product requirements, user stories, and implementation specifications.

**Questions for PM:**
- Should we validate gymnastics task list with user before proceeding to PRD?
- Do you need additional competitive analysis of existing ADHD tools?
- Should we consult with ADHD specialists before finalizing approach?
- Are there other stakeholders who should review this brief?

---

*Document prepared using BMAD-METHOD™ framework*  
*Based on structured brainstorming session conducted January 19, 2026*
