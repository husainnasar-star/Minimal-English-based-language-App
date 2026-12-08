# Build plan, acceptance, and decisions

## Proposed implementation sequence

1. **Content foundation:** adopt versioned IDs and schema, load normalized packs, repair all concept choices, author real drills, validate target and mission references, audit translations. No visual redesign can compensate for invalid assessment content.
2. **Learning engine:** lesson plans, answer evaluation, evidence distinctions, stable attempt IDs, pass/XP transaction, local persistence and exact resume. Test this independently of screens.
3. **One complete lesson:** first-use language, Home, lesson opening, vocabulary/conversation, six task types, dialogue, exit task, result. Use a fully reviewed lesson as the reference implementation.
4. **Interaction redesign:** refine mirror displays, chip building, keyboard behavior, card-to-dialogue transition, sound/motion settings, and responsive layout. Verify with actual beginners and assistive technology.
5. **Curriculum rollout:** validate all 37 lessons and 14 packs against the working reference. Add missing assets. Check mixed language and long text.
6. **Review and optional practice:** error-driven queue, delayed review policy, fading, pressure, listening, POS only where eligible.
7. **Teacher/classroom:** preview isolation, attributed student attempts, roster/attendance/export, classroom layouts and controls.
8. **Release verification:** actual Android/iOS devices, interruptions, permissions, offline media, data migration, performance/accessibility. Distribution and store submission require their own concrete release work.

These are phases, not time estimates. Do not begin with a mass rewrite of the 618 indexed functions.

## Acceptance scenarios

| ID | Scenario | Required outcome |
|---|---|---|
| A01 | Fresh learner selects supported locale | Reviewed labels and correct direction; preference persists |
| A02 | Learner opens each of 14 packs | Actual unit title and ordered lessons; no hardcoded title mismatch |
| A03 | Every imported concept check is validated | 220 checks resolve options and answers; unsupported kinds block publishing |
| A04 | Open an anchor-only drill | No false points or practice evidence; authoring gate flags it |
| A05 | Submit a choice twice rapidly | One result and one reward opportunity |
| A06 | Revisit any task repeatedly | Maximum score and earned points remain stable |
| A07 | Reopen result repeatedly | No additional XP or badges from rendering |
| A08 | Learner is below pass threshold | Lesson stays unpassed; next prerequisite stays locked |
| A09 | Reveal after failed production | Assisted evidence; cannot satisfy independent exit check |
| A10 | Pass valid core/exit tasks | Completion, reward, and next unlock commit together exactly once |
| A11 | Skip optional recall/listening/speed | No compulsory score penalty |
| A12 | Switch Type/Arrange | Correct input source is evaluated; draft is preserved |
| A13 | Make a target-changing near match | Negation/pronoun/tense error is rejected despite high similarity |
| A14 | Use approved punctuation/contraction variant | Valid answer accepted without changing tested meaning |
| A15 | Submit nonsense containing target phrase | No unqualified mastery award |
| A16 | Complete target linked to dialogue | Correct line changes status; no unrelated line unlock |
| A17 | Line links multiple targets | Plan's complete-link rule respected; visible remaining work |
| A18 | Reopen mastered/practiced line | Support can be restored and practice remains available |
| A19 | Three-card review triggers | Once per defined milestone; no lost pending card/line queue |
| A20 | Missing recall targets | Omit low-stakes recall safely; content warning recorded |
| A21 | Missing bridge/grammar data | Optional activity omitted without dead ends |
| A22 | Unresolved mission pressure reference | Content review warning; no invented dialogue or crash |
| A23 | Kill app in each activity | Resume saved learner/lesson/activity/mode without score inflation |
| A24 | Background during timed task | Timer pauses/cancels; no unfair timeout result |
| A25 | Interrupt or fail audio | Replay/fallback path; task remains recoverable |
| A26 | Deny recording permission | Honest disabled state and supported alternate path |
| A27 | Teacher previews freely | No learner result, reward, streak, or unlock changes |
| A28 | Switch selected students | Attempts remain attributed to correct student; no global XP copying |
| A29 | Duplicate/delete class | Defined scope; destructive action clear; remaining records intact |
| A30 | Export records | Valid readable export with stable IDs and clear scope |
| A31 | Screen reader completes sentence builder | Can select/order/remove/check without drag gestures |
| A32 | Large system text / small phone keyboard | Prompts, input, and primary action remain usable |
| A33 | Arabic UI with English target | Correct reading direction and accessible order |
| A34 | Mute and reduce motion | Every custom sound/effect respects preference |
| A35 | Missing/corrupt pack or store | Recoverable error; no fabricated progress or silent destructive reset |
| A36 | Legacy progress imported | Backed-up original; historical score version kept; no false retained mastery |
| A37 | Date crosses midnight or timezone changes | Defined practice-day policy; no duplicate daily reward |
| A38 | Learner returns after delay | Due targets selected by approved policy; prior errors remain traceable |

## Decisions still open

| Decision | Working assumption | Why it matters |
|---|---|---|
| React target | React Native + TypeScript + Expo | User said “React” following mobile recommendation; browser React would change UI implementation |
| Browser/classroom delivery | Preserve requirements; deployment architecture undecided | Teacher use may need a larger-screen web workspace |
| First release locales | Uzbek-first, English reference; Arabic after review | Other three dictionaries are empty; native-language teaching requires more than translated buttons |
| Intended ages | Unspecified | Tone, reading load, class records, and parental flows depend on audience |
| Curriculum certification | Source beginner/A1 label only | Requires objective/coverage review before claims |
| Assessment threshold | Provisional original 60% plus independent exit evidence | Must define what passing means educationally |
| Timed activity defaults | Optional with untimed alternative | Avoid conflating input speed with competence |
| Review intervals | Not yet selected | No complete original SRS scheduler present |
| Feature unlocks | Original values retained as reference | Hiding useful scaffolds until later may conflict with beginner needs |
| Audio strategy | Recorded assets preferred when supplied; fallback explicitly labeled | Source media assets absent |
| Speech features | Recording/replay separate from recognition/scoring | Different services, quality, and privacy requirements |
| Learner identity | Local isolated learner/student IDs | No backend/account contract supplied |
| Cloud sync/accounts | Future service contract | Not established by extraction |
| Visual branding | Preserve indigo/mirror/dialogue identity; mobile layout proposed | No screenshots or asset originals to reproduce faithfully |
| Mission replay IDs | Preserve unresolved references | Need to distinguish replay configuration from missing authored dialogue |

These are recorded questions for design work, not blockers to preserving data or writing the specification. No proposed change is silently represented as your original requirement.

## Definition of implementation-ready

The extracted package is a complete record of supplied material. A release lesson becomes implementation-ready after its content contract validates, missing activities are authored, core assessment and support policies are agreed, actual assets are available, and its mobile interaction design has been checked. The entire curriculum need not be rewritten before building one faithful, repaired lesson.
