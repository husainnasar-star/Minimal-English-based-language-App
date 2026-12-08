# Design extraction and proposed mobile redesign

## Evidence boundary

This is a source-derived design specification. There is no runnable build, screenshot collection, mascot asset, font binary, or audio sample in the supplied folder. CSS describes intent, not a verified final rendered appearance. Active styles and older backup styles are preserved separately. New layout decisions below are proposals.

## Original visual language

The source names its system “The Academy”: deep indigo and energetic violet, pale blue-white layered surfaces, rounded cards, ambient shadows, glass floating overlays, an editorial sidebar/workspace shell, and darker teaching modals. Target words and grammatical roles receive colors. Units have individual accent colors. Chat bubbles use speaker alignment. State feedback includes icons, colors, sounds, and completion effects.

| Token | Source value |
|---|---|
| Primary | #4a40e0 |
| Primary dim | #3830b0 |
| Primary container | #9795ff |
| Primary fixed | #cbceff |
| Background | #f4f6ff |
| Surface | #ffffff |
| Low surface | #ecf1ff |
| High surface | #dce2f3 |
| Main text | #2a2f38 |
| Secondary text | #727782 |
| Success | #2e7d32 |
| Error | #b41340 |
| Warning | #f59e0b |
| Tertiary rose | #983772 |
| Card radius | 24px |
| Other radii | 4,8,16,24,32,48px and pill |
| Spacing scale | 4,8,16,24,32,48,64px |
| Timing | 150,250,400ms with smooth/bounce/spring curves |
| Fonts | Plus Jakarta Sans headlines; Lexend body; Baloo 2 display |
| Desktop layout | Sidebar 280px / 60px collapsed; content max 1000px |

Dark-mode leaf tokens and per-unit tokens are in `css-token-blocks.json`. U00 is slate, U01 blue, U02 amber, U03 green, U04 violet, U05 teal, U06 slate navy, U07 coral, U08 mint, U09 rose, U10 orange in source styles. Source theme labels and course titles can disagree. U01_PLUS naming is inconsistent across selectors and ID parsers; canonical IDs must come from data. Do not infer a missing theme as an intended final design.

The source includes typography spacing and decay-curve claims tied to psycholinguistic terminology. Preserve those values as reference only. Validate readability with actual text, scripts, devices, and accessibility settings before adopting them.

## Proposed design principles

1. One learning task and one obvious primary action per screen.
2. Conversation is the home of a target; an exercise returns the learner to its context.
3. Support, difficulty, and evidence have distinct visual meanings.
4. The mirror is a clearly labeled intermediate scaffold.
5. Optional play and rewards stay secondary to the learning objective.
6. Feedback explains the response and preserves learner control.
7. Motion clarifies change and respects reduced-motion settings.
8. A teacher workspace may use denser layouts than a learner phone screen.

## Proposed layout composition

**Phone learner:** compact header with back, short lesson title, and activity progress; scrollable task area; footer containing primary action and help. Show only context needed for this activity. Support controls use a labeled segmented selector or a sheet, not several permanent toolbar rows.

**Conversation overview:** a short scene card, speaker labels, bubbles, and explicit target actions. Completed targets become compact and contextual. Context-only lines are not falsely locked. A vocabulary list lives below or behind an expansion.

**Tablet/classroom:** allow side-by-side conversation and task panels when space supports readable text. Teacher selects projection mode; do not assume large screen implies smartboard or teacher identity.

**Result:** lead with “what you can now do,” remaining practice if any, and Next/Review. Place XP and celebrations underneath. A failed attempt does not look like a completed lesson with contradictory disabled buttons.

## Component contracts for design

| Component | Required variants and states |
|---|---|
| Primary button | Normal, pressed, disabled with reason, busy; localized label |
| Feedback panel | Correct, retry, assisted, unavailable; icon + text + next action |
| Word chip | Available, selected, placed, removable, locked hint; keyboard/screen-reader equivalent |
| Sentence builder | Empty, partial, complete, checking, feedback; editable ordering |
| Support selector | Natural, mirror, English; current selection announced |
| Grammar span | Role label and stable semantic color; never color-only |
| Dialogue bubble | Speaker, text/support, media state, linked targets, evidence status |
| Audio control | Ready, loading, playing, paused, ended, missing, failed |
| Progress | Current activity and completed count from plan, not render calls |
| Help sheet | Hint, explanation, reveal; assistance status stated |
| Result card | Attempted/assisted/independent; reward already granted state |
| Teacher identity banner | Preview or attributed student name; persistent during lesson |

## Signature motion specifications (proposals)

**Card-to-dialogue:** after the task result is saved, show a brief completion cue, transition target representation into its linked conversation bubble, then bring that line into view. Do not award evidence at animation completion. With reduced motion, replace instantly and announce the updated line.

**Word placement:** on tap/drag, move word into the next slot; allow removal/reordering. Tap is always sufficient; drag is an enhancement. Preserve order and duplicate-word identities. No input loss while the keyboard opens.

**Mirror transition:** preserve line position and explicit labels while switching; avoid moving individual words so much that reading order becomes unclear. Full translations and mirror segments remain distinct in the accessibility representation.

**Support fade:** a completed independent line may default to English/faded support, but Restore support remains available. Do not let opacity create unreadable required text. Blind mode describes what is hidden to assistive technology and provides a recovery path.

**Rewards:** brief, dismissible, no interaction lock, no repeated animation on result rerender, and no sound when muted.

## Accessibility acceptance

- Follow operating-system text scaling; no clipped footer or answer fields at large text.
- Every interactive word and control is reachable and understandable through VoiceOver/TalkBack and keyboard where relevant.
- Drag tasks have tap/select alternatives and readable sequence announcements.
- Focus goes to the new task heading after navigation, stays coherent in sheets, and returns on close.
- Correct/wrong use text and icons; role colors have labels.
- Timing is adjustable or has an equivalent untimed learning route.
- Reduced-motion and mute affect all custom animations and sounds.
- RTL changes layout and reading order intentionally; English sentences keep correct direction within Arabic UI.
- Test real translated strings and long names rather than only short English placeholders.
- Contrast, touch sizes, font licenses, and actual device performance remain verification work; no automatic compliance claim.

## Graphics boundary

React Native views/text handle ordinary teaching UI. Animation and gesture libraries may support signature interactions. A custom graphics canvas is optional for diagrams/effects; required text and controls should retain accessible native representations. This package does not freeze library versions or add dependencies.

## Assets and editorial needs

Mascot path `/mascots/kitobcha.png`, font names, icons, image references, and audio IDs are preserved as references. Actual files are absent. Obtain originals or design replacements before visual sign-off. Keep an asset manifest with license/source, locale, transcript, speaker, duration, pack version, and download availability. Do not fetch arbitrary substitutes and present them as the original designer's assets.
