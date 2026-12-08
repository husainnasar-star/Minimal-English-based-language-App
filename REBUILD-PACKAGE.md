# Language app rebuild package

**Target assumption:** React Native + TypeScript + Expo for Android and iOS. React for browser delivery remains a separate deployment decision. Prepared 25 October 2026.

This package preserves everything available in the supplied source and translates the product into a usable rebuild brief. Extraction is complete for the supplied files; the product is not ready for implementation without the explicitly listed content repairs and design decisions. No new app has been built.

## Start here

1. `spec/01-product-and-screens.md` — purpose, scope, existing feature behavior, screen requirements.
2. `pedagogy/02-learning-and-assessment.md` — teaching principles, current rules, proposed corrections, authoring standards.
3. `spec/03-flows-and-state.md` — current and proposed flows, state transitions, failure handling.
4. `design/04-design-and-interaction.md` — extracted visual system and proposed mobile interaction specifications.
5. `engineering/05-architecture-and-contracts.md` — data, storage, components, migration, service boundaries.
6. `spec/06-build-plan-and-acceptance.md` — feature disposition, implementation sequence, acceptance scenarios, decisions.
7. `spec/feature-requirements.csv` — 48 features traced to original modules, proposed screens, and acceptance criteria.
8. `validation/validation-report.json` and `validation/content-issues.csv` — what is intact and what needs repair.

## How to read the evidence

- **Extracted:** visible in source or data; does not mean verified in a running app.
- **Source intent:** comments, naming, and interfaces express a purpose; actual behavior can differ.
- **Proposed:** a recommendation for the rebuild, not an original requirement or approved design.
- **Missing:** absent from this supplied copy; no fabricated replacement is presented as original.

## Reusable data

- `content/raw-units/`: 14 lossless JSON conversions of original unit objects.
- `content/normalized/`: units, lessons, cards, dialogues, dialogue lines, and 1,320 activities with stable IDs and source provenance. Original objects remain embedded or in raw-unit files.
- `content/curriculum-handbook.md`: readable register of all dialogues and all original teaching slides.
- `content/lexicon.csv`: all 220 English/Uzbek targets for editorial review.
- `locales/`: six exported UI dictionaries. Empty Russian, Indonesian, and Chinese dictionaries are preserved as empty.
- `pedagogy/extracted/`: chunk taxonomy, semantic compatibility, subject library, example-generation rules, badges, XP levels, pace controls, contractions, and activity metadata.
- `design/content-media-register.json`: all media fields in supplied curriculum, including empty references.
- `design/resolved-token-reference.json`: resolved light/dark aliases for reference; native style mapping remains explicit.
- `design/css-token-blocks.json`: all CSS variable blocks from active style files, including selector/source context.
- `engineering/*-trace.json`: static navigation calls, events, storage accesses, asset references, and named functions. These are source traces, not exhaustive runtime graphs.
- `engineering/content-contracts.ts`: proposed typed contracts for the normalized data and new learning records; not a replacement application.
- `reference/source/`: unchanged copy of all 143 supplied files, including backup styles and tests.
- `reference/source-manifest.json`: SHA-256 checksums for the snapshot.
- `reference/initial-audit.md`: detailed earlier audit and rationale.

## Known source limitations

No HTML entry point, package/build configuration, required root `ui_config.js`, media files, backend, deployed build, browser storage export, or original Master Document was supplied. Therefore there is no screenshot-verified visual specification, audio quality assessment, operational server contract, or live student data migration. Missing content stays flagged.

All card/dialogue references validate. Mission pressure and mastery IDs often refer to absent objects; these are preserved as unresolved rather than removed. All drills need practice authoring. All concept checks require the documented renderer/schema repair. Additional pedagogical and localization review remains necessary.

## Rebuild strategy

Preserve the curriculum and distinctive teaching interactions. Repair content contracts and assessment first. Redesign mobile screens around a single coherent lesson player. Implement the new UI from these contracts rather than translating DOM code line by line. Bring teacher workflows back as a separately specified workspace.

Scripts in `tools/` document extraction. `validate.py` is standalone and checks the package against its source snapshot. Run `python3 tools/validate.py` from this package directory. Validation establishes faithful extraction and reference integrity; it does not certify teaching correctness or app behavior.
