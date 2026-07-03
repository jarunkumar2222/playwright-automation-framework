# AI-Assisted Testing (illustrative)

A **clean-room demo** of an agentic testing workflow — the same idea behind modern
AI-driven QA, shown generically. No proprietary code, no API key required to run.

## The idea

```
task  ->  orchestrator (router)  ->  skill (reusable instructions)  ->  output  ->  human approval
```

- **Skills** (`ai/skills/*.skill.md`) are reusable, version-controlled instruction
  files — e.g. "generate a Playwright spec" or "diagnose flakiness".
- **Orchestrator** (`ai/orchestrator.ts`) routes an incoming task to the right skill.
- **Human-in-the-loop** — the agent *recommends*; a person approves before anything
  is applied. Read-only by default.

## Run it

```bash
npx ts-node ai/orchestrator.ts
```

Prints a stubbed result so it works offline. To make it live, replace the stub in
`runSkill()` with a call to an LLM API (e.g. Claude) — the routing and skills stay
the same.

## Why it's here

It demonstrates *how* I approach AI-assisted test automation — reusable skills,
an orchestrator, and mandatory human approval gates — without exposing any
employer-specific architecture.
