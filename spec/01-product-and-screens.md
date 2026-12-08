# Product and screen specification

## Product definition

An English learning app centered on meaningful chunks, Uzbek structural scaffolding, and progressively accessible dialogues. Its signature loop is: understand a situation, learn a chunk, use the chunk, and see it become part of a conversation. Beginner learners and teachers are both supported. A1 is the source's positioning, not a certified proficiency claim.

The rebuild target is React Native with TypeScript and Expo based on the preceding discussion. This assumption does not authorize dropping browser/classroom use. Browser delivery, app naming, intended ages, and launch locale scope remain product decisions.

## Roles and capabilities

| Role | Capabilities | Boundary |
|---|---|---|
| Learner | Select language, follow curriculum, practice, use support, review errors, see progress | Own progress and settings only |
| Teacher | Preview any lesson, bypass sequencing for instruction, projector/pair-work controls, manage classes/rosters | Preview must not create learner mastery or rewards |
| Selected classroom student | A teacher attributes an activity attempt to an explicitly selected student | Separate from the teacher and other learners |

No authentication, payment, cloud account, chat tutor, pronunciation scoring, multiplayer, or push delivery service is established by the supplied app. Such features would require additional specifications.

## Feature disposition

**Preserve:** chunk-first content, natural/mirror/English views, conversation-linked vocabulary, contextual dialogue, support fading, line reproduction, error-aware feedback, personal expression, review, progress, teacher preview, class profiles, pair work.

**Repair:** concept format, practice content, scoring/XP, pass state, active input mode, unit labels/IDs, resume, learner identity, target metadata, content locale coverage, stable color semantics.

**Consolidate (proposal):** separate intro/context/briefing overlays into a lesson opening and contextual help; unify card modals and dialogue reproduction under a lesson player; keep optional challenges off the compulsory pass denominator.

**Retain as optional modules:** bridge cards, grammar tools, integration lessons, POS classification, pressure replay. Missing source content must not be filled with invented originals.

## Screen requirements

The following is the proposed mobile organization. Source traceability is shown in parentheses. A source feature can become an embedded activity rather than remain a separate screen.

### S01 Language and first use

Purpose: set the learner's instruction language and explain the teaching scaffold once. Show only locales with reviewed curriculum support as fully supported; show other languages as unavailable or explicitly partial. Persist locale and reading direction. Offer screen-reader labels and large touch targets. Source: `components/language-selector.js`, `utils/language.js`, `i18n/index.js`.

States: first use, returning learner, partial translation warning, selection saved. A translation failure falls back visibly and never renders a raw localization key.

### S02 Home and course path

Show Continue with exact saved lesson/activity, course units and accurate titles, available/completed lessons, review entry, and secondary XP/practice-day information. Use content-derived denominators. Locked lessons explain prerequisites on activation. Teacher preview is a separate action and identity. Source: `tiles/home-dashboard.js`, `core/ui-builders.js`.

States: no progress, resume available, unit complete, review due, content unavailable, teacher preview. Never reset the saved lesson just by opening Home.

### S03 Lesson opening

Show communicative purpose, a small set of target chunks, estimated scope if honestly available, and a clear Start/Resume. Include up to two previous-lesson retrieval items when valid. Do not require redundant intro and context modals. Source: `tiles/intro-tile.js`, `components/activity-context-card.js`.

States: first lesson with no prior review, warm-up available, warm-up attempted, lesson resumed. Proposed warm-up is low stakes and may be skipped without a pass penalty.

### S04 Earlier lesson recall

Retrieve up to three items from earlier content. Source behavior uses two lessons earlier within the unit. Proposed scheduler can later replace this selector without changing the activity UI. Each item has an explicit answer, accepted variants, feedback, and source reference. Source: `tiles/quick-recall-tile.js`.

States: no valid items → omit; awaiting answer; correct; incorrect with explanation; continue. Never create a blank gap or a question with no valid target.

### S05 Optional bridge

Recall familiar language, contrast a new pattern, anchor the rule. Hints may reveal gradually. Wrong responses remain assisted practice, not independent success. Only show for authored bridge content. Source: `tiles/bridge-card.js`. No bridge objects are supplied.

### S06 Optional grammar tool

Function-first explanation, examples/timeline, concept choices, sentence construction, free response, learning summary. Phase tracking and exit behavior must be explicit. Only show for authored content. Source: `tiles/grammar-tool-card.js`. No grammar-tool objects are supplied.

### S07 Conversation overview / vocabulary workspace

Show the conversation context and speaker turns. Target-linked lines open the relevant card sequence. Context-only lines remain readable. Show progress per line and let the learner reopen completed targets. An expandable vocabulary list is secondary. Completing all linked cards changes the line's visual status. Source: `tiles/vocab-tile.js`.

States: untouched line, multiple linked cards, learning in progress, practiced, independently reproduced, context-only. Proposed vocabulary unlocking means usable/practiced, not permanent mastery. Preserve speaker alignment and scroll the affected line into view without stealing accessibility focus.

### S08 Six-stage target player

Header: target context and progress. Body: one task. Footer: one primary action plus back/help. Stage order is presentation, concept check, discovery, drill, production, personalization. Missing optional teaching content can be omitted by a validated plan; missing mandatory assessment content blocks publishing, not the learner halfway through a lesson. Source: `features/vocab-card-renderer.js`, `features/vocab-stages/*`.

Every task needs idle, answered, assisted, retry, and completed states. Preserve typed/assembled input when changing presentation or returning. Stage completion requires the appropriate event, not time or render count alone.

### S09 Micro-review pause

After three newly practiced targets, briefly return to earlier chunks. Original behavior shows both languages. Proposed redesign asks one retrieval question before showing the recap. Keep it brief, skippable, and distinct from the pass task. Source: `renderMicroReview` in card renderer.

### S10 Dialogue practice

Show context, speaker turns, audio controls, per-line support toggle, and comprehension. Default controls stay minimal; a settings sheet holds reading/listening mode and fading options. On completion of core comprehension, offer line reproduction, listening challenge, pressure practice, or continue. Source: `tiles/dialogue-tile.js`, `components/dialogue-settings-panel.js`.

The microphone icon in source does not establish speech recognition. Proposed speaking/recording controls must truthfully distinguish record/replay, transcription, and pronunciation assessment.

### S11 Line reproduction

Prompt from meaning/context, choose Type or Arrange, submit, receive feedback, retry or request support. Explicitly store active mode. On independent success remove default native-language support for that line but keep a Restore support action. Source: G4 in `tiles/dialogue-tile.js`.

### S12 Pattern discovery

Show paired utterances, focus the changed form, ask the learner to identify/explain the distinction, then reveal a concise explanation. Color has text labels. Source: contrastive discovery popup in dialogue tile. Escape/back closes safely and restores focus.

### S13 Optional speed/listening challenges

Pressure activity: explain timer, allow speed choice/untimed alternative, play/show cue, hide after cue period, offer word choices, record correctness and latency, show recovery. Listening activity: listen, choose the heard line, reveal transcript after response. Source: G2 and Listen & Tap in dialogue tile.

Timers pause/cancel on backgrounding. Audio failure must permit replay or an alternate task. Speed points never substitute for core competence.

### S14 Repractice and review queue

Prioritize recent mistakes and due targets. Support cloze, recognition, reconstruction, and later independent retrieval. Reveal helpful feedback, tag assistance, and schedule another encounter. Source: dialogue repractice, mistake log, Quick Review. SRS scheduler is a new proposal; no complete source scheduler was supplied.

### S15 Lesson result

Before pass commitment: display attempt summary, assistance, remaining required task, and targeted retry. After pass commitment: show what the learner can do, next lesson, secondary score/XP, and review suggestion. Celebration is brief and respects mute/reduced motion. Source: `tiles/done-tile.js`.

States: needs practice, final check pending, passed, unit complete, content missing. Reopening result does not award anything. Fail/retry never loses previously earned independent evidence.

### S16 Preferences and help

Native language, audio/mute, reduced motion, text scaling, timing support, help on mirror view, local data/export/reset actions. Several preferences are proposed; do not claim their full original implementation. Reset describes exact scope and protects unrelated class records.

### S17 Teacher workspace

Explicit Preview mode; choose unit/lesson/activity, instruction visibility, forced language view, pair work, projector layout, pace, and auto-advance only where meaningful. Source: `core/teacher-mode.js`, `core/classroom-mode.js`. Preview writes no learner result. Stored controls need consumers, not just toggles.

### S18 Classes hub, roster, student detail, analytics

Create/rename/duplicate/delete/switch classes. Add/edit/remove students, choose active student, store notes/proficiency/attendance, display evidence-based progress, export records. Duplicate-class behavior must specify whether roster and progress are copied. Destructive deletion requires contextual confirmation. Source: `components/class-profile.js`.

Analytics distinguish group teaching, learner results, and manual teacher entries. Empty analytics say no results rather than zero ability. No global XP copying to another student.

## Global product states

All relevant screens account for loading, missing content, media missing, interrupted activity, permission denied, unsupported locale, offline availability, export failure, and corrupted local data. There is no invented backend error contract: local and later remote operations are separate.
