# Original rebuild package overview

The supplied rebuild package was prepared on 25 October 2026. Its proposed target was React Native + TypeScript + Expo for Android and iOS. It is an extraction of the original application and a rebuild brief, not a newly implemented app.

## Original baseline

- 143 original source files, preserved in the source snapshot.
- 14 original curriculum unit objects.
- 1,320 normalized activities with stable IDs and source provenance.
- 220 English/Uzbek vocabulary targets.
- 48 feature requirements traced to original modules, proposed screens and acceptance criteria.

## Package structure (pending source import)

| Directory | Contents |
| --- | --- |
| content | Raw and normalized curriculum, dialogue and activity data, lexicon and curriculum handbook |
| pedagogy | Learning and assessment specification; extracted semantic compatibility, chunk taxonomy and example-generation rules |
| spec | Product and screen requirements, state transitions, feature register and build plan |
| design | Visual system, interaction specifications and media reference register |
| engineering | Architecture, typed content contracts and static source traces |
| locales | Exported UI dictionaries |
| reference/source | Original source snapshot |
| tools | Extraction and validation scripts |
| validation | Validation report and known content issues |

## Known limitations

The supplied copy lacks an HTML entry point, package/build configuration, required root ui_config.js, media assets, backend and a deployed build. The original application cannot be certified as runnable from this snapshot alone. Some mission and mastery references are unresolved; drills and concept checks require additional authoring and schema repair.

The package's validation scripts check extraction fidelity and reference integrity, rather than certifying runtime behavior or pedagogical accuracy.

The new semantic-prime curriculum is a subsequent development direction, not a feature that this original snapshot can establish as complete.
