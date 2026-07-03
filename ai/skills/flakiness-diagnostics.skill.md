---
name: flakiness-diagnostics
description: Analyze a failing or intermittently-failing Playwright test and recommend deterministic fixes. Read-only — suggests changes, never auto-commits.
inputs:
  - spec: the test file contents
  - trace: optional Playwright trace or error output
---

# Flakiness Diagnostics

You review a test for common sources of flakiness and propose fixes.

## Check for
- Hard waits (`waitForTimeout`) instead of web-first assertions.
- Shared or leaked state between tests (missing data isolation / cleanup).
- Race conditions on navigation or network.
- Order-dependent assertions.

## Output
A short report: root cause, the risky lines, and a corrected snippet.
Recommend, do not apply. A human approves the change.
