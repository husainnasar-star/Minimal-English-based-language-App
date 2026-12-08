# Engineering blueprint and migration contract

## Target assumption

React Native + TypeScript + Expo for mobile. Browser/classroom presentation may remain a React web workspace or use a carefully tested shared UI strategy; this package does not promise that one UI works unchanged across all platforms. Native app implementation is outside this extraction task.

## Layer boundaries

1. **Content:** versioned, immutable curriculum entities, media manifests, locales, and authoring validation.
2. **Learning domain:** task evaluation, evidence, prerequisites, review selection, lesson plans, completion transaction, rewards. Pure logic independent of UI.
3. **Persistence:** learner identities, attempts, drafts, evidence, preferences, classes. Transactional local repository; remote sync is a future adapter.
4. **Platform services:** audio/recording, lifecycle, permissions, notifications if later specified, file export.
5. **Presentation:** navigation, lesson player, reusable tasks, support controls, conversation, results, teacher workspace.

No `window` globals, DOM IDs, CSS classes, or visual render events should determine domain evidence. Rendering reads state; user/domain events write it.

## Package data contract

| File | Identity | Key relationships |
|---|---|---|
| units.json | id | Ordered lessonIds, dialogueIds; original mission/recycling metadata |
| lessons.json | id | unitId, cardIds, dialogueIds |
| cards.json | id | unitId, lessonId, activityIds, dialogueRef; raw original card |
| activities.json | id = cardId:stage | cardId, lessonId, stage, ordinal; normalized teaching fields and raw slide |
| dialogues.json | id | unitId, ordered lineIds, characters/context |
| dialogue-lines.json | id = dialogueId:line:index | dialogueId, zero-based index, text, targets, mirror, audioRef, raw line |

This is a staging schema, version `extracted-v1`, not a claim that all imported records are publication-ready. Strings retain original spelling, punctuation, markup, and escapes. All source fields are retained in raw units; selected entity objects also contain raw payloads. Do not trim or rewrite originals silently.

Normalization only unwraps concept-check `exercise.data`, maps its `mcq` kind to proposed `choice`, establishes stable activity/line IDs, and gathers commonly used fields. Every normalization is reversible by referring to raw payloads. Activities keep source and ordinal. Regex personalization patterns remain data for review, never automatically executed from untrusted content in a UI.

## Proposed content evolution

Version content packs and migration schemas separately from the app version. Replace mixed suffix/prefix/localized fields with explicit locale maps for new authoring. Store mirror segments as structured roles, with raw strings retained for provenance. Store grammar protection/accepted variants per task. Use stable option IDs and stable word-token IDs, including duplicate words. Distinguish teaching slides from scored tasks and distinguish replay passes from separately authored dialogues.

Published packs fail validation for unsupported activity kinds, no correct option, missing answer, invalid line link, duplicate IDs, unavailable compulsory media, or an unsatisfiable pass plan. Editorial warnings include anchor-only practice, weak personal prompts, untranslated explanations, and semantic mismatch. Invalid packs do not reach learners as a half-working lesson.

## Proposed persistence entities

`Learner`, `ContentPack`, `LessonPlan`, `LessonAttempt`, `ActivityAttempt`, `TargetEvidence`, `ReviewItem`, `RewardEvent`, `Preferences`, `Classroom`, `Student`, `AttendanceEntry`, `TeacherNote`.

Use unique reward keys such as learner + lessonAttempt + rewardType. Commit successful lesson state and reward ledger in one transaction. Unique activity results prevent rapid taps or rerenders from double counting. Store dates in UTC for events, but compute learner practice-day labels using an explicit local timezone policy. Source streak logic uses UTC date slices; preserve only as legacy behavior.

## Legacy migration

The source snapshot includes direct storage traces and the original storage helpers. Expected stores include gameState, completedLessons, completedUnits, vocabCardProgress, unlockedBubbles, dialogue_mastery_state, mastered keys, scoreHistory per lesson, app_native_language, classroom_state, classProfiles_v2 and activeClassId_v2, unlockedFeatures, practiceDays, and per-lesson POS flags. Trace files contain exact expressions and source lines, including dynamic keys.

No actual browser storage export was supplied. Therefore migration code cannot be tested against the user's real progress in this task. Proposed import accepts a versioned export, validates it, backs up the raw payload, preserves IDs, and marks legacy completion as `legacyPracticed`, not independently retained. Retain old scores as historical with their original scoring version. Do not compare inflated/variable legacy denominators to corrected assessments as if equivalent.

Legacy teacher mode suppresses some general saving but writes elsewhere still exist; do not reproduce that inconsistency. Preview must use a separate repository/session or explicitly non-persistent attempt mode.

## Media services

Audio API owns playback lifetime and exposes loading/playing/paused/failed state. One playback policy at a time. Activity screen disposal cancels listeners and playback. Timed practice consumes playback events, not arbitrary guesses about duration. Missing files may use labeled speech synthesis if approved and available; synthesized audio is not a verified recording. Recording, transcription, and pronunciation assessment are separate capabilities.

## Domain event proposals

`lesson.started`, `activity.opened`, `answer.submitted`, `answer.evaluated`, `hint.shown`, `model.revealed`, `instruction.completed`, `target.practiced`, `target.independent`, `line.unlocked`, `lesson.passed`, `reward.granted`, `review.scheduled`, `attempt.interrupted`.

Each durable event includes event ID, learner ID, attempt ID, content version, timestamp, and relevant entity IDs. No analytics provider or network collection is authorized by this document. Events can remain local.

## Reuse versus rewrite

**Reuse as data:** curriculum, dialogue links, bilingual targets, original slides, localization dictionaries, chunk/semantic tables, badge predicates as reviewed specifications, design values.

**Port after review:** contraction normalization, grammar/error matching rules, example generation, review selection, score policy. These helpers currently mix heuristics and old curriculum assumptions.

**Rewrite UI:** DOM creation, modal wiring, CSS layout, event listeners, window bridges, navigation injection, storage-coupled rendering, teacher panels. This is why a specification helps: it preserves intent without requiring a literal port of each function.

## Verification boundary

Extraction checks prove counts, raw equality, stable normalized relationships, locale export equality, and source snapshot hashes. They do not prove the original app runs, that its content is pedagogically correct, or that a future React Native implementation meets these requirements. Acceptance scenarios are in the build plan.
