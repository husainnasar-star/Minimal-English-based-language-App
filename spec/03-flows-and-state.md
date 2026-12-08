# Flow and state specification

## Extracted lesson route

```mermaid
flowchart TD
    H[Home / select lesson] --> I[Intro and prior-lesson warm-up]
    I --> Q[Quick Recall: two lessons earlier]
    Q --> B{Authored bridge?}
    B -->|yes| BC[Recall / challenge / anchor]
    B -->|no| G{Authored grammar tool?}
    BC --> G
    G -->|yes| GT[Examples / choices / construction / typing]
    G -->|no| V[Vocabulary and dialogue overview]
    GT --> V
    V --> D[Dialogue practice]
    D --> R[Done / final review]
    R --> P{60% threshold?}
    P -->|no| M[Retry mistakes or restart]
    P -->|yes and review resolved| N[Next lesson / next unit]
```

The diagram shows declared intent. Actual source conflicts are documented in the initial audit: bridge finish routing may skip grammar, core completion happens before pass validation, and supplied concept checks block normal card progression. Missing recall content silently skips. Integration lessons use a separate dialogue → Uzbek dialogue → done substate.

## Extracted card route

Presentation → concept check → discovery → drill → production → personalization → completion → linked dialogue context. Forward stage movement checks prior stage flags. Backwards movement is permitted. Every three new completions invokes a bilingual recap. Multiple cards may belong to the same line; finishing a line session opens the next card until its queue is empty.

## Proposed mobile route

```mermaid
flowchart TD
    O[First-use preferences] --> H[Home]
    H --> L[Lesson opening or resume]
    H --> RV[Review queue]
    H --> T[Teacher workspace]
    L --> P[Validated lesson plan]
    P --> C[Conversation overview]
    C --> A[Target activity player]
    A --> C
    C --> D[Dialogue and core comprehension]
    D --> E[Independent exit task]
    E -->|needs help| R[Targeted remediation / new exit example]
    R --> E
    E -->|pass requirements met| K[Commit completed attempt once]
    K --> S[Result and next lesson]
    D --> X[Optional listening / fading / speed]
    X --> D
```

Bridge and grammar instruction are inserted by authored lesson plans. A lesson plan is data, not a hardcoded assumption that every lesson must have all screens.

## State domains

| Domain | Durable data | Temporary data |
|---|---|---|
| Content | Pack version, ordered entities, media manifest, locale availability | Loading/error state |
| Identity | Local learner ID, teacher profiles, class/student IDs | Preview identity and selected attribution |
| Attempt | Attempt ID, plan/version, answered tasks, assistance, assessment results | Current animation, open sheet |
| Navigation | Lesson/activity ID, active task mode, draft response where appropriate | Focus/scroll references |
| Progress | Target evidence, passed lessons/units, review due state | Cached selectors |
| Rewards | Unique reward ledger, XP totals, badge evidence | Celebration animation |
| Preferences | Locale, mute, timing support, text/motion options | Current playback |
| Class records | Roster, attendance, notes, attributable attempts | Form editing state |

Derived totals must be computed from durable events or updated in the same transaction. Do not have competing completion sets in card state, session storage, and dashboard state.

## Proposed activity state machine

`notStarted → presenting → responding → evaluating → correct | needsRetry | assisted → completed`

- `OPEN_ACTIVITY`: load draft/resume or begin without adding score.
- `SUBMIT_RESPONSE`: capture response, active mode, elapsed time, support exposure, and task ID.
- `EVALUATE`: deterministic content-aware evaluator; unavailable evaluator returns a recoverable error, never assumed success.
- `SHOW_HINT` / `REVEAL_MODEL`: set assistance before answer is shown.
- `RETRY`: continue the attempt with attempt count and prior errors intact.
- `COMPLETE_INSTRUCTION`: completes a teaching step only.
- `PASS_INDEPENDENT_TASK`: records independent evidence if policy permits.
- `EXIT_ACTIVITY`: persist progress, cancel timers/audio, restore caller focus.

Reopening a completed activity is practice or an explicit new assessment attempt. It never repeats a reward just because the view was reconstructed.

## Proposed lesson transitions

| Event | Guard | Mutation | UI outcome |
|---|---|---|---|
| Start | Pack valid; learner chosen | Create immutable attempt plan and ID | First planned activity |
| Resume | Saved content/activity version available | Restore exact activity and draft | Same step and response mode |
| Submit | Task active; no concurrent submission | Append answer result once | Feedback |
| Continue | Teaching step resolved | Move cursor; preserve evidence | Next planned step |
| Exit check succeeds | Required independent evidence and core threshold satisfied | Mark ready to commit | Completion transaction |
| Commit completion | Not preview; attempt not previously committed | Persist passed progress and reward event together | Result |
| Retry | More valid remediation available | Append remediation attempt linked to error | New prompt |
| Leave lesson | Save succeeds | Persist cursor/draft | Home |
| Preview | Teacher context | Separate ephemeral preview session | Free navigation |
| Reset | Scope explicit; destructive action confirmed | Remove only selected learner/progress scope | Safe starting state |

## Dialogue line state

A line can be `contextOnly`, `available`, `learning`, `practiced`, `independent`, or `reviewDue`. Its support display (`natural`, `mirror`, `english`) is a separate preference. Script visibility (`full`, `faded`, `blind`) is separate again. Do not encode learning evidence in a CSS class or derive pass state from a displayed language.

Multiple card links must be satisfied according to an explicit line plan. Unlocking on the first of several cards is a different rule and should not happen accidentally. Completing an exercise can expose the line as practiced, while independent reproduction gets its own badge/evidence.

## Interruption and recovery

- App background: cancel/pause pressure timing and audio; preserve answer; do not count a timeout caused by backgrounding.
- Audio interrupted/disconnected: show replay; preserve task.
- Microphone permission denied: offer reading/listening route if recording is optional; do not pretend recording happened.
- Missing media: show a truthful text-only fallback where learning objective allows it.
- Corrupt/missing pack: stop at content recovery screen; retain earlier results.
- App killed: resume from last durable event/cursor; rewards remain unique.
- Locale changed: rerender text without resetting activity evidence or adding maximum score.
- Teacher/student switched: checkpoint, close active attempt or explicitly reattribute a new one; never copy global rewards.
- Android back / iOS navigation: same domain-level leave behavior as in-app back.
- Duplicate submit/rapid tap: one accepted response event; later taps ignored until resolution.

## Evidence not resolved by extraction

Mission pressure IDs and mastery dialogue IDs may denote repeated practice passes rather than separate content objects. Do not guess. The new schema should represent a pass over an existing dialogue as a pass entity with a source dialogue ID, mode, and assessment policy, if that is the intended design.
