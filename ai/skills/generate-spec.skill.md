---
name: generate-spec
description: Convert plain-English test criteria into a Playwright + TypeScript spec that follows this repo's Page Object Model conventions.
inputs:
  - feature: short name of the feature under test
  - criteria: bullet list of acceptance criteria in plain English
---

# Generate Spec

You turn acceptance criteria into a runnable Playwright test.

## Rules
- Use the Page Objects in `pages/` — never put raw selectors in the spec.
- Import `test` and `expect` from `fixtures/testFixtures.ts`.
- Pull credentials/data from `utils/testData.ts`, never hard-code them.
- One `test.describe` per feature; one `test()` per acceptance criterion.
- Tag happy-path cases with `@smoke`.

## Output
A single `*.spec.ts` file, ready to drop into `tests/ui/` or `tests/api/`.
