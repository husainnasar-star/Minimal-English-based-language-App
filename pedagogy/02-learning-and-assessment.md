# Pedagogical specification and rule ledger

## Preserve the teaching identity

1. Meaningful communicative purpose precedes terminology.
2. Teach reusable chunks with a person, place, or situation.
3. Natural Uzbek communicates meaning; the mirror is a structural scaffold; full English is the target display.
4. Recognition, noticing, controlled construction, independent retrieval, and personal expression are different evidence.
5. Target practice reconnects to the original dialogue.
6. Support fades after evidence, remains recoverable, and does not imply permanent mastery.
7. Earlier language returns in later contexts.
8. Teacher preview is free to navigate and must not create student achievements.

These are source-derived principles plus explicit interpretation. They are not experimentally validated claims. Scientific terminology in comments and exact CSS timing/spacing values are preserved as source intent, not certified learning science.

## Extracted constants and behaviors

| Rule | Source behavior | Rebuild disposition |
|---|---|---|
| Card stages | Presentation → concept check → discovery → drill → production → personalization | Preserve stages as task types; permit validated omission when not needed |
| Presentation | Completion timer after 3 seconds | Record viewed, not independent success |
| Concept check | 10 max points | Normalize supplied mcq to choice; validate one or more correct options |
| Discovery | Legacy choice path adds 5; grammar explanation path can finish on reveal | Distinguish noticed/revealed from correctly answered |
| Drill | 8 max; anchor-only awards 8 and completes | Remove no-task rewards; author practice items |
| Production | 15 max; assembled words; trap; 0.85 fuzzy tolerance via shared helper | Protect target grammar; reject meaning-changing near matches |
| Production recovery | After two ordinary errors show answer and allow stage completion | Mark assisted; require fresh retrieval for independent evidence |
| Personalization | 10 max; regex/pattern/token/length checks | Mark as practice unless target use can be established |
| Micro-review | Every three newly completed cards; displays latest three bilingual chunks | Preserve rhythm; propose retrieval before recap |
| Quick Recall | Up to three gap items from lesson index minus two; 3 points each; optional | No compulsory pass penalty; replace selector later if needed |
| Intro warm-up | Up to two gap-choice items from prior lesson | Keep low stakes; validate metadata |
| Comprehension | 10 per check; answering resolves continuation even if wrong | Keep learning navigation flexible; separate pass evidence |
| Contrastive discovery | 10-point registration per contrastive turn | Make completion explicit and award once |
| Line reproduction | 8 points; similarity at least 0.85 | Separate spelling tolerance from target/meaning correctness |
| Pressure cue | 800ms disappearance; 2000ms deadline; MAX_RETRIES = 2 | Proposed adjustable timing; retain originals as baseline configuration |
| Pressure score | 5 per dialogue line | Optional speed metric only |
| Listen & Tap | 5 max; optional sentence identification | Optional practice score |
| Final review | 10 max; after 3 errors complete with 3 points | Assisted completion never independently passes target |
| Lesson pass | 60% threshold in Done screen | Proposed core threshold retains 60 provisionally; independent exit evidence also required |
| XP reward | 25 baseline, 50 at 60%, 75 at 75%, 100 at 90% | Retain values provisionally; grant once after valid completion |
| Bonus challenge | Approximately 33% chance if score at least 40% | Optional; keep out of comparable assessment denominator |
| Feature unlocks | Mirror after U01_L02; fading after any U02 lesson; grammar flood after any U03 lesson | Preserve rule reference; review whether necessary teaching support should be hidden |
| XP levels | 0,100,250,500,850,1300,1900,2600,3500,4600,6000 | Extracted exactly to XP_LEVELS.json |
| Classroom pace | Slow 1.8, normal 1.0, fast 0.6 multipliers | Apply only to appropriate pacing; avoid automatic assessment changes |

Source files: card renderer/stages, dialogue tile, Done tile, app-state, classroom-mode. Full predicates and values are in `extracted/`, with original source beside them. Function-valued rules are serialized as non-executable source text. Activity metadata localization calls are preserved symbolically.

## Proposed evidence model

Use a target status plus event history, not a single boolean:

- `unseen`: no encounter.
- `viewed`: model or explanation encountered.
- `practiced`: relevant activity attempted.
- `assisted`: learner succeeded with reveal/hint/model or after remediation.
- `independent`: correct retrieval without disqualifying support in this attempt.
- `retained`: correct delayed retrieval in another encounter.

These statuses describe evidence and can coexist as history. A later failure schedules review rather than erasing an earlier successful event. `retained` requires a stated delay policy; no interval is approved yet. Do not migrate source completion booleans directly to retained mastery.

## Proposed pass policy

Construct the lesson's assessment plan before starting. Validate all compulsory tasks. Compute core score only from those tasks; optional challenges, preview, and content-free stages have no denominator effect. Register results by stable activity and attempt ID. Preserve first-attempt correctness, final result, assistance, error type, and latency separately.

A provisional pass requires: required tasks completed, core score at least 60%, and at least one required independent exit task passed. The 60% and exit-task scope are proposed starting policies that need educational review. Attempts below threshold enter targeted remediation. A reveal can continue teaching but cannot satisfy independent exit evidence. Final completion, lesson unlock, XP, and milestones commit atomically once.

Content defects never punish the learner. A published lesson must have valid required tasks; a corrupt downloaded pack is marked unavailable with a recovery path. Do not auto-award content-free learning.

## Matching and feedback policy

Normalize case, harmless punctuation, whitespace, and explicitly approved contractions. Evaluate required grammar tokens and meaning before optional spelling tolerance. Validate accepted variants against the lesson goal. For example, a negation, pronoun, tense, number, article, or preposition may be exactly what is being tested. Whole-string similarity cannot safely decide those targets alone.

When wrong: identify the smallest meaningful issue, show a concise cue, allow repair, then reveal on request or after configured attempts. Store whether the answer was exposed. A new independent task uses a changed example rather than retyping an answer still visible.

Personalization is not unrestricted AI grading. Begin with authored frames/constraints and an honest “practice checked” label. A response containing the target phrase is not automatically correct. Any future language-model or speech grading needs its own accuracy, privacy, latency, and fallback specification.

## Authoring standard

Each target needs an ID, communicative purpose, natural translation, reviewed mirror, canonical model, accepted variants, protected teaching tokens, contextual dialogue link, meaningful concept check, concise explanation, controlled variation, and personal-use prompt. Media references need availability status. Each activity states whether it is instructional, formative, optional, or compulsory.

For drills, proposed minimum is an anchor plus two genuinely changed prompts where the pattern remains valid. Prefer lesson example → within-unit variation → earlier-unit recycling. These priorities are already present in the example-variation engine. Do not generate a tense/subject/object substitution unless semantic compatibility and grammar are checked.

The extracted chunk system has 12 chunk types. Semantic data has 25 categories, compatibility, animacy, transitivity, and swap groups. Preserve as authoring aids; do not treat these tables as a complete grammar or truth model. Unit progression tables cover only ten units and contain older sequencing assumptions, so reconcile against the 14 current packs before activation.

## Structural mirror rules

Store natural text and structural scaffold separately. Use typed segments with role labels and linked English/native spans in the new authored format. Preserve source strings in raw data. Mark a mirror as reviewed, missing, or approximate; do not label a generic translation fallback as a verified structural mirror. Explain the scaffold once and make it reversible per line. Handle long chunks, contractions, suffixes, and pronoun differences explicitly.

## Content gaps already detected

All 220 concept checks need renderer/schema repair; all 220 drills lack non-anchor practice; 299 of 305 dialogue lines have empty raw target arrays; all 220 card presentation audio references are empty. There are no authored bridge or grammar-tool objects. There are 42 unresolved mission pressure references and 14 unresolved mastery dialogue references. These may express planned passes rather than missing authored dialogues; preserve the distinction and decide explicitly.

UI locales contain 978 Uzbek keys, 973 English keys, 707 Arabic keys, and zero Russian/Indonesian/Chinese keys. Key counts are not translation-quality measurements. Values, placeholders, educational content, and language-specific mirrors need review independently.

## Proposed review and measurement

Use error-driven practice immediately; introduce delayed retrieval only after defining the schedule. Keep first-attempt accuracy, hint/reveal use, delayed accuracy, transfer performance, and response latency separate. Learning success is a later correct use with a new example and reduced support. XP, streak, screen views, and lesson duration are engagement measures.
