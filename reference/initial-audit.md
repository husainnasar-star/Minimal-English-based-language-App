# Language app: product, pedagogy, design, and implementation audit

Prepared 25 October 2026 from the supplied `Language app/src` folder.

## 1. The central assessment

The strongest idea in this app is **turning a conversation into something the learner gradually earns the ability to understand and reconstruct**. Vocabulary practice has a visible destination: a line in a dialogue. The natural-language, mirror-language, and English views make the transition between familiar meaning and unfamiliar structure explicit.

That gives the app an identifiable teaching philosophy. It treats English as reusable chunks used by people in situations, with grammar drawn into attention along the way. Its most distinctive combination is:

**Familiar meaning → visible English structure → guided construction → personal use → conversation with decreasing support.**

The biggest weakness is the distance between this teaching design and what the supplied content and implementation currently support. Several important stages are empty, incompatible, or too permissive to establish mastery. Fixing that distance would improve the product more than adding another feature.

This is an assessment of this supplied version, not a verdict on another deployed version of your app.

## 2. What was inspected—and what remains unverified

I inspected the application orchestrator, navigation, curriculum loader, state and scoring systems, screen renderers, six vocabulary-stage modules, dialogue activities, teacher/classroom functions, localization, design styles, and the structure of all 14 content packs. I parsed every content pack to count and check its activities.

The supplied folder contains source only. It has no HTML entry point, package manifest, launch script, audio/image assets, or required root `ui_config.js`. Both the curriculum loader and completion screen import that missing configuration file. Consequently, this copy cannot be launched as supplied. I did not manufacture a replacement application shell or claim to have tested the visible app.

Visual judgments below concern the styling and interface structures in the source. Actual spacing, contrast, mobile layout, animation quality, audio quality, and classroom usability require a runnable build and direct observation. Pedagogical interpretations are design judgments, not evidence of measured learning gains. Comments referring to a “Master Document,” design rules, and prior audits were treated as evidence of intent; the underlying master document was not supplied.

## 3. Purpose and intended audience

The app is designed to teach beginner English, with Uzbek as its clearest instructional foundation. It supports both independent study and teacher-led lessons. The interface also offers English, Arabic, Russian, Indonesian, and Chinese language choices, though available choices do not establish full content coverage or language-specific teaching equivalence.

Its practical purposes are to help learners:

- Understand and reuse phrases for identity, routines, preferences, past events, locations, possession, shopping, experiences, and plans.
- See how English structure differs from familiar Uzbek expression.
- Move from seeing a model to assembling and typing English.
- Return to the same language in a conversation.
- Review errors and earlier material while tracking progress.

The course calls itself A1. That label is an intended positioning; this audit does not certify CEFR coverage, ordering, or proficiency outcomes.

## 4. Content actually present

| Unit | Content-pack title | Lessons | Cards |
|---|---|---:|---:|
| U00 | Greetings & Basics | 1 | 6 |
| U01 | Identity & Introductions | 3 | 16 |
| U01_PLUS | Possession with HAVE/HAS | 3 | 18 |
| U02 | Daily Routines | 4 | 24 |
| U03 | Likes & Preferences | 4 | 24 |
| U04 | Past States | 5 | 30 |
| U05 | Regular Past Actions | 2 | 12 |
| U06 | Irregular Past Forms | 2 | 12 |
| U07 | Complex Past Narratives | 2 | 12 |
| U08 | Rooms & Locations | 3 | 18 |
| U09 | Clothing & Possession | 3 | 18 |
| U10 | Shopping & Quantities | 3 | 18 |
| U11 | Life Experiences | 1 | 6 |
| U12 | Going-to Future | 1 | 6 |
| **Total** | **14 packs** | **37** | **220** |

There are 37 dialogue objects and 305 dialogue lines. Every card contains six slide records, giving 1,320 slide records. Slide count describes content structure, not the number of functioning or substantively different learning activities.

## 5. Feature inventory

Status distinctions matter: some functions are implemented and populated; others are implemented but depend on missing data or external globals.

| Area | Functions and behaviors found | Qualification |
|---|---|---|
| Entry and preferences | First-use language selector; language preference storage; document direction and Arabic RTL handling | Complete language coverage needs checking |
| Home | Welcome/dashboard structure; XP, level, streak, vocabulary metric; unit and lesson pathway; locked and completed lesson states | Vocabulary mastery percentage uses a fixed assumed total of 300 |
| Navigation | Unit detection/loading; lesson switching; tile registry; progress indicator; back controls; prerequisite gates; transition animation | Initialization explicitly selects the first lesson of the active unit |
| Orientation | Objectives, grammar/function framing, mission-stage badges, instruction banners | Some objective fields are absent in the content and use fallbacks |
| Warm-up | Up to two gap-choice items from the immediately preceding lesson | Requires populated target metadata; stays within the active curriculum |
| Quick recall | Up to three typed gap answers from two lessons earlier; answer feedback; optional continuation | Fixed lesson offset, not a date-based adaptive scheduler |
| Bridge cards | Recall → contrast challenge → rule anchor → finish; hint button and delayed hint | No bridge data in supplied packs; completion routing has a stale global dependency |
| Grammar tools | Function framing, examples, timeline visuals, MCQs, sentence building, free typing, summary, exit confirmation | No grammar-tool data in supplied packs |
| Vocabulary overview | Dialogue-first display; expandable dialogue sections; card grid; progress; completed chips; card-to-dialogue replacement | Multiple overlapping completion stores and rendering paths |
| Presentation | Native-language prompt, English model, hybrid answer, syntax scaffold, audio hook | All 220 card presentation audio fields are empty |
| Concept check | Renderer branches for function sorting, jumble, traps, and scratch/reveal exercises | All 220 supplied checks declare unsupported `mcq` type |
| Discovery | Highlighted patterns; question/options format; grammar explanation/reveal format | Reveal-based completion is not proof of understanding |
| Drill | Anchor/reference example; short-sentence MCQs; longer-sentence word banks; distractors and feedback | All 220 supplied drills have only an anchor and no practice items |
| Production | Build target English from word bubbles; trap/decoy words; accepted answers; fuzzy matching; error hints; model reveal | Two ordinary failed attempts can still mark the stage complete |
| Personalization | Typed personal response; focus-pattern and accepted-pattern matching; fallback checks | Checks can accept text without establishing grammatical or semantic correctness |
| Vocabulary sequencing | Six-stage gates; backwards navigation; completion; per-line card queues | Currently threatened by content/renderer mismatch |
| Micro-review | “3-and-Breathe” review after three newly completed cards; recent three chunks; milestone sounds | Shows both languages with a continue button; passive review |
| Dialogue reading | Chat bubbles, speaker labels, situational context, vocabulary highlights | Content includes contextual lines beyond target chunks |
| Language support | Per-line/global natural Uzbek, mirror, English views; chunk displays; local mastery state | A fallback translation is not necessarily a structural mirror |
| Dialogue listening | Per-line playback; playback state; recorded-audio lookup and speech-synthesis fallbacks; listening/reading modes | Audio assets and browser voice behavior not verified |
| Comprehension | Authored or auto-generated checks; scored answers; correct-answer reveal; continuation gate | Gate checks that questions were answered, not necessarily answered correctly |
| Contrastive discovery | Paired contrasting turns; interactive discovery popup; rule attention | Mandatory intent in comments is stronger than the final navigation gate |
| Support fading | Full, faded, and blind script views; persistence; unlock coach marks | Needs learner control and clear restore-support behavior |
| Line mastery | Type or arrange a line; similarity check; earned badge; remove Uzbek support | Arrange-tab implementation has a concrete visibility-state bug |
| Speed practice | 800ms cue disappearance, 2-second answer deadline, timed word choice, feedback/mistake logging | Measures constrained response speed, not verified spoken fluency |
| Listening challenge | Play a line, choose the heard sentence from alternatives | Optional but adds to maximum score |
| Repractice | Post-dialogue cloze/gap activities | Quality depends on metadata and distractors |
| Lesson finish | Score, tile breakdown, history/best comparison, praise, confetti, milestones, practice-day dots | Completion and XP happen before pass/review validation |
| Remediation | Mistake list, targeted retries, restart, 60% pass threshold, final type/arrange review | Current state design permits completion/pass contradictions |
| Bonus | Occasional extra vocabulary MCQ | Appears probabilistically; keep separate from comparable mastery results |
| Gamification | XP, levels, daily streak, badges, achievement notifications, milestone sounds | Rewards should be awarded once for a defined learning event |
| POS game | Timed classification into verb, subject/noun, adjective, time, place; six-card trigger hook | Many supplied items use `phrase`; category eligibility needs validation |
| Teacher mode | Free unit/lesson/tile navigation, gate bypass, teacher panel, console helpers | Broad state persistence is skipped, but other modules also write storage directly |
| Classroom controls | Slow/normal/fast pace preference, auto-advance preference, pair-work visibility, projector enlargement, instruction read-aloud | Verify that each stored control is consumed by relevant activities |
| Class management | Multiple classes; create, duplicate, delete, switch; student profiles; active student; notes, proficiency, attendance | Browser-local records, not a verified remote classroom service |
| Class analytics | Roster statistics, student progress/scores, XP/streak/level fields, progress copying, CSV/data export functions | Student selection does not by itself prove isolated learning sessions |
| Interaction/accessibility | Touch feedback, reusable buttons, modals, keyboard stage navigation, focus trapping/restoration, some ARIA and icons | Coverage is uneven; several word choices are clickable non-button elements |
| Infrastructure | Local persistence, subscriptions, curriculum adaptation, schema validation, semantic tags, chunk progression, example variation | Some are infrastructure or optional hooks rather than confirmed learner-facing paths |

## 6. The learning flow

The declared lesson sequence is:

**Home → Intro/warm-up → Quick Recall → Bridge Card if present → Grammar Tool if present → Vocabulary → Dialogue → Done/review/remediation → Next lesson.**

Bridge and grammar screens skip when their data is absent. The supplied packs contain neither unit-level bridge nor grammar-tool objects. Their renderers exist, but these screens are not populated by this content version.

Inside each vocabulary card:

**Presentation → Concept Check → Discovery → Drill → Production → Personalization → Card completion → Dialogue line/context.**

After every three newly completed cards, the app inserts a brief review of recent chunks. In dialogue practice, the learner can inspect meaning, listen, change support levels, attempt line reproduction, answer comprehension questions, try pressure practice, and repractice gaps. Some of these are optional despite contributing to scoring or being described as mandatory in comments.

There is also an integration-lesson route with English dialogue, Uzbek dialogue, and completion screens. It is a separate supported path, not evidence that these supplied packs populate integration lessons.

## 7. The pedagogical logic

### Meaning before explanation

The learner starts from something understandable in the native language. A question or situation provides a reason to process English. This is a coherent design choice for beginners who otherwise face both unfamiliar meaning and unfamiliar form at once.

The implementation should preserve the purpose of the utterance: “introduce yourself” is more useful framing than a grammar label alone. Several supplied lesson function fields are empty, so this principle is clearer in the architecture than in every lesson’s content.

### Chunks as usable units

Targets include “My name is,” “I am a student,” “I wake up,” and “I’m going to study.” These are building blocks the learner can use in a conversation. Chunk-preserving exercises can keep meaningful groups together instead of reducing every task to isolated words.

The next step is to make each chunk productive: change a name, subject, time, place, object, or polarity. Repeating one fixed sentence does not demonstrate that the learner can transfer the pattern.

### Contrastive support through the mirror

Natural Uzbek conveys meaning. The mirror view exposes something about English structure while retaining familiar language. Full English then removes that mediation. For example, the U01 material contrasts natural “Men talabaman” with a hybrid “Men [am] bir talaba” and English “I am a student.”

This is the app’s most recognizable instructional device. Label the middle view explicitly as a learning scaffold so students do not internalize it as normal Uzbek. Audit each scaffold: some supplied examples are largely translations with an arrow to English, which do less structural teaching than a carefully aligned mirror.

### Recognition, noticing, construction, then personal use

The six stages intend a useful progression: see a model; understand its function; notice a pattern; practice it; reconstruct it; use it personally. The distinction between concept check, discovery, and drill is valuable only if the content actually asks different things at each stage.

At present, the stages risk becoming a six-step ritual around the same phrase. Empty drills, generic discovery prompts, and personalization that accepts copying weaken the progression.

### Retrieval and recycling

The intro retrieves the previous lesson; Quick Recall reaches two lessons back; micro-review returns to recent cards; completion revisits mistakes. This creates several opportunities to return to earlier language.

However, Quick Recall is an offset rule within the current unit, and the micro-review displays answers. The supplied source references an external `VocabSRS` object but does not include its scheduler. Describe this version as having review and SRS integration hooks, not as a demonstrated adaptive spaced-repetition system.

### Fading and pressure

Full/faded/blind views and removal of Uzbek after line mastery give learning a visible direction: less dependence on support. The timed challenge aims at faster access to forms.

Speed and support reduction should follow successful retrieval. A fixed two-second deadline can confound language ability with reading speed, motor speed, device conditions, or familiarity with the interface. Give learners a slower or untimed route and keep speed results distinct from understanding.

### Error-aware teaching

Production traps target predictable errors; feedback can identify articles, prepositions, plurals, and word order. This is more informative than a generic red cross. The most valuable version explains why the specific response failed and then asks the learner to repair it.

Similarity matching must protect the teaching target: “he” versus “she,” “is” versus “was,” and the presence of “not” can change meaning even in very similar strings.

## 8. The small decisions that make the app special

These are interpretations of observable decisions, not claims about your private intentions.

1. **The exercise becomes part of the conversation.** A completed card can disappear and be replaced by the dialogue bubble that uses it. Learning changes the world on screen.
2. **The middle language state is visible.** You acknowledge the learner’s transition between familiar meaning and English structure instead of hiding the difficulty.
3. **Support can fade line by line.** Strong and weak parts of a dialogue can look different, making progress more specific than a lesson checkmark.
4. **The dialogue has people, place, situation, and time.** The WSWW data supplies a setting, making lines more interpretable than detached sentence drills.
5. **Conversation includes repair.** Early dialogue contains “Sorry, I don’t understand” and a repeated response. Repetition has a conversational reason.
6. **Completed items shrink.** Compact chips and replacement bubbles reduce the visual weight of finished work.
7. **Every three cards creates a pause.** “3-and-Breathe” introduces rhythm. It needs an actual retrieval prompt to become more than a recap.
8. **Presentation asks a question before showing a model.** This can create a moment of anticipation rather than immediate passive reading.
9. **Contrastive turns highlight small changes.** Identity shifts, he/she, and his/her receive explicit attention, including differences that matter to Uzbek-speaking learners.
10. **A first word can be pre-placed in a jumble.** That gives a beginner an entry point into sentence construction.
11. **Answers are repairable by touch.** Tapping a placed word can return it to the bank without restarting the task.
12. **Typing and arranging are offered as alternatives.** This recognizes that keyboard burden and language knowledge are different concerns, although the checks must work consistently.
13. **Feature coach marks accompany later tools.** Mirror, vanishing script, and grammar highlighting have progressive-unlock infrastructure, reducing the need to explain everything at first use.
14. **Teacher use has its own affordances.** Projector display, pair-work prompts, pace controls, and free navigation show awareness of an actual classroom.
15. **Practice days receive a friendly visual record.** Seven-day dots can acknowledge participation without making every visit a competitive event.
16. **Sound feedback has different musical shapes.** Correct, incorrect, completion, and card milestones have distinct cues; their usefulness still depends on a mute option and classroom conditions.

## 9. Design assessment

The source describes an “Academy” visual system: indigo/violet, pale layered surfaces, rounded cards, ambient elevation, glass overlays, and a sidebar/workspace layout. Typography uses Plus Jakarta Sans, Lexend, and Baloo 2. There are unit-specific accent colors, dark-mode tokens, chat alignment, progress nodes, badges, and completion effects.

The strongest design quality is that visual state can communicate a learning state: locked, available, practiced, mastered, translated, faded, or independently reproduced. The card-to-dialogue transformation is especially meaningful because appearance follows learning progress.

The largest design risk is density. A learner may encounter a sidebar, progress track, instruction banner, activity-context overlay, mission briefing, six-stage modal, language toggles, script toggles, mastery overlays, points, badges, and a speed game. Each may have a purpose; together they may consume attention needed for English. Consolidate repeated orientation and show one primary action at a time.

Color meaning also needs consolidation. Tokens associate verbs with green; the POS game uses a red verb icon; mirror rendering can use red for verbs. Color should have stable meaning within a task and should always have a textual or structural counterpart.

The source offers accessibility provisions, including modal focus restoration and some keyboard controls. It also contains clickable div/span word chips and visibility logic inconsistencies. Perform keyboard, screen-reader, zoom, reduced-motion, contrast, touch-target, and RTL checks on the running build. Styling comments about psycholinguistics, exact spacing ratios, or processing limits do not establish educational or accessibility validation.

## 10. Weaknesses with concrete evidence

### Critical: the supplied concept checks are incompatible with the renderer

All 220 cards use `exercise.type: 'mcq'`. `renderExerciseStage` supports `jumble`, `function_sort`, `trap`, and `scratch`; it has no `mcq` branch. The adapter retains `mcq` and also wraps the outer exercise object where other paths expect sentence/options data.

Expected consequence in this source path: “no exercise” content at the concept stage, without the completion event needed to advance. This is a source-traced blocker, not a browser-observed failure. Correct the schema and adapter together; verify one card from every unit and validate all 220 records.

Evidence: `features/vocab-slide-adapters.js`, `features/vocab-stages/exercise.js`, and every data pack.

### High: the drill stage awards practice that never occurred

Every supplied drill contains one anchor example and zero non-anchor items. The drill renderer explicitly awards eight points and completes the stage when only an anchor exists. There are **zero actual non-anchor drill examples across all 220 cards**.

Add meaningful controlled variation, or skip the stage without points until it has valid activities. An anchor is a model, not a performance.

### High: completion occurs before the pass decision

The Done screen calls `completeLesson` and awards XP before enforcing the 60% threshold and final review. Prerequisite checks elsewhere use the completed-lessons set. A lesson can therefore be recorded as completed while its own completion screen says more practice is required.

Move successful completion into a single explicit commit after all required evidence is satisfied. Track “attempted,” “practiced,” and “passed” separately.

### High: rendering changes rewards and assessment totals

Maximum scores are added inside stage renderers. Reopening/re-rendering a stage can register its maximum again. Some correct-answer handlers can be re-entered after recreating an activity. The Done screen grants XP when rendered, without a local attempt-level award guard.

Use stable activity IDs and attempt IDs. Register the assessment plan once and award a result once. Repainting the screen must not change the learning record.

The Done screen also snapshots score/max and awards completion rewards before registering its final ten-point review. The displayed percentage, gate, history, and post-review score can describe different assessment states.

### High: line-mastery Arrange tab reads the wrong answer source

The dialogue line-mastery tabs show/hide panels using `db-hidden`, but the submission handler determines the active panel with `typePanel.style.display !== 'none'`. Class-based hiding leaves that inline property empty, so the handler continues reading the typing field when Arrange is selected.

Store the active mode explicitly or inspect the class consistently. Evidence: `tiles/dialogue-tile.js`, the G4 type/arrange handler.

### High: mastery can be awarded without independent success

Production marks its stage complete after two ordinary incorrect attempts and reveals the answer. Personalization can accept a phrase match anywhere in a response or fall back to minimal length/word checks. Discovery can complete on revealing an explanation.

The final review also passes after three incorrect attempts with partial credit, so its requirement to “prove retention” is weaker than its framing suggests.

These are acceptable assisted learning actions, but they should not be recorded as the same evidence as independent successful use. After assistance, ask for one fresh, supported retry and schedule a later independent check.

### Medium: the review metadata is too sparse

Only six of 305 raw dialogue lines have a non-empty `target` array. Warm-up and Quick Recall depend on targets, and many lessons therefore lack the metadata those generators need. The loader passes target data into dialogue turns rather than rebuilding it comprehensively.

Populate and validate targets or generate recall directly from stable card-to-line references. Validate that each expected warm-up and recall has usable items, not just that its screen exists.

### Medium: displayed course labels contradict the content

The dashboard calls U02 “Home & Family” while its content is “Daily Routines,” and U03 “Food & Drink” while its content is “Likes & Preferences.” U00, U01_PLUS, U11, and U12 do not have entries in that dashboard’s hardcoded unit-name table.

Read titles and descriptions from the curriculum. A learner should be able to trust the course map.

### Medium: resuming is less reliable than the persistence design suggests

State hydration restores navigation, but initialization then explicitly selects the first lesson of the active unit. Persistent progress is also spread across general app state, card-completion storage, dialogue mastery, unlocked bubbles, and class records.

Define one resume contract and reconcile these stores. Verify resume at each stage of a lesson, not merely after a whole lesson ends.

### Medium: class records are not clearly isolated learner sessions

`syncProgressToStudent` copies current global lesson/unit progress and uses maximums of global XP/level/streak. This is useful as a local tracking helper, but it can misattribute shared-session progress if student switching does not also restore an independent learner state.

Decide explicitly whether a device represents a learner, a teacher-led class, or a selected student attempt. Tie results to that identity before expanding analytics.

### Medium: audio and localization promises exceed what this copy demonstrates

All 220 card presentation audio fields are empty; dialogue audio IDs exist, but no media files are supplied. Speech synthesis is a fallback rather than verified recorded content.

Multiple interface locales exist, yet content falls back to Uzbek, many labels remain hardcoded, mirror logic is Uzbek-specific, and some fields named `explanation_uz` contain English explanations. Audit interface translations, teaching content, audio, and contrastive scaffolds separately for each supported language.

### Medium: optional activities affect an apparently compulsory score

Quick Recall can be skipped, and the listening challenge is optional, yet they register maximum possible points. If omitted points contribute to the 60% gate, a learner may be penalized for skipping an activity the interface permits them to skip.

Separate core pass requirements from optional practice and bonus XP.

### Lower-level but visible issues

- Vocabulary gating extracts unit IDs with a regex that does not preserve `_PLUS`; a U01_PLUS lesson can therefore look up U01 card data in that path. Use the canonical active unit ID.
- The Bridge Card finish handler reads `window.currentAppData` rather than the active curriculum; it can skip a grammar tool when one is added later.
- The Intro home-button branch is unreachable after an earlier return for index zero.
- Point animations seek `tileContainer` while navigation uses `tile-container`.
- The dashboard’s fixed 300-card denominator makes its “mastery” metric an estimate and may read a different completion store from the card renderer.
- The smoke test mocks an older lessonpack URL while the detector requests vocabulary-pack JavaScript. The tests exist, but this copy lacks the package/configuration needed to run them.
- POS game labels combine grammatical roles, word classes, and semantic categories. A preposition is not always a place expression, and a phrase may not fit any category. Teach a clearly named classification task and filter items accordingly.

## 11. The absolute strength—and its condition

**The absolute strength is the link between understanding a chunk, seeing its structure, producing it, and gaining access to a meaningful conversation.**

The mirror is the signature teaching device. The card-to-dialogue transformation is the signature interaction. Together, they make progress concrete: “I can now use this piece of English with someone.”

This strength depends on high-quality alignments and real transfer. If a learner copies a fixed phrase six times and receives a mastery badge, the interface tells a stronger story than the evidence supports. Preserve the interaction; strengthen what earns it.

## 12. What to improve first

| Priority | Work | What would count as success |
|---|---|---|
| 1 | Restore a runnable project and fix the concept-check schema/adapter | A real first-time student completes cards from every unit without bypasses; all 220 checks validate |
| 2 | Make results independent of rendering | Reopen, back navigation, refresh, and repeated clicks cannot alter earned points or inflate maximums |
| 3 | Commit passed completion once | Failed or unfinished review leaves the lesson unpassed; successful completion awards XP once and unlocks the next lesson |
| 4 | Replace anchor-only drills | Each target has a small number of useful variations requiring an actual response |
| 5 | Repair line-mastery modes and answer checking | Both Type and Arrange pass valid answers, reject target-changing errors, and report assisted versus independent success |
| 6 | Fill review and curriculum metadata | Every lesson has accurate objectives, labels, target links, and an intentional review path |
| 7 | Simplify the first-use journey | One primary action is obvious; repeated briefings and controls do not interrupt the core task |
| 8 | Add delayed transfer checks | Learner succeeds with a new subject/object/situation after a delay, without copying the original model |
| 9 | Clarify learner identity and saving | Selected-student records stay separate; reload resumes the correct lesson and stage |
| 10 | Verify media, accessibility, and locales | Audited audio coverage, keyboard/touch parity, legible layouts, RTL behavior, and complete language-specific content |

For a concise lesson, aim for a clear purpose, a small set of chunks, meaningful controlled variation, a short contextual exchange, and one independent exit task. Keep deeper explanations and extra challenges available when useful. Do not require six equally long stages for every chunk simply because the renderer has six slots.

## 13. How to determine whether the teaching works

The code cannot establish retention or real-world fluency. Observe beginners using the working app and measure:

- Can they identify the next action without teacher rescue?
- Can they explain the difference between natural Uzbek and the mirror?
- Can they produce a new sentence with the same pattern after the model disappears?
- Can they use it in a short partner exchange without the word bank?
- Can they retrieve it in a later session?
- Which errors persist after feedback, and which disappear?
- Does pressure practice improve later retrieval, or mainly increase timeouts?

Track first-attempt accuracy, assistance used, delayed retrieval, and transfer separately from XP, streaks, and screen completion. This would let the app’s metrics reflect the thoughtful teaching design already visible in its strongest interactions.
