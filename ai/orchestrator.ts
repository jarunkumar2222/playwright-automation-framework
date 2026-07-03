/**
 * Minimal illustrative "agent" orchestrator.
 *
 * Concept (generic, from public Claude Code / agent patterns):
 *   input task  ->  orchestrator routes to a skill  ->  skill produces output
 *
 * This is a clean-room demo of the routing idea only. It ships with a
 * rule-based router and a stubbed model call, so it runs with no API key.
 * Swap `runSkill`'s stub for a real LLM call to make it live.
 */
import { readFileSync } from 'fs';
import { join } from 'path';

type TaskType = 'generate-spec' | 'flakiness-diagnostics';

interface Task {
  type: TaskType;
  payload: Record<string, string>;
}

const SKILL_FILES: Record<TaskType, string> = {
  'generate-spec': 'skills/generate-spec.skill.md',
  'flakiness-diagnostics': 'skills/flakiness-diagnostics.skill.md',
};

/** Load a skill definition (the prompt/instructions) by task type. */
function loadSkill(type: TaskType): string {
  return readFileSync(join(__dirname, SKILL_FILES[type]), 'utf-8');
}

/**
 * Router: decides which skill handles a task.
 * Kept deliberately simple/explicit; extend with new task types here.
 */
function route(task: Task): TaskType {
  if (!(task.type in SKILL_FILES)) {
    throw new Error(`No skill registered for task type: ${task.type}`);
  }
  return task.type;
}

/**
 * Execute a skill. In a live setup this is where you'd send
 * `skill + task.payload` to an LLM (e.g. Claude) and return its output.
 * Here we return a stub so the demo runs offline.
 */
async function runSkill(type: TaskType, payload: Record<string, string>): Promise<string> {
  const skill = loadSkill(type);
  const title = skill.match(/^#\s+(.+)$/m)?.[1] ?? type;

  // --- replace this block with a real model call to go live ---
  return [
    `[stub] Skill "${title}" would run with inputs:`,
    JSON.stringify(payload, null, 2),
    `(Wire runSkill() to an LLM API to produce real output.)`,
  ].join('\n');
  // -------------------------------------------------------------
}

/** Orchestrate: route, then run, with a human-approval reminder. */
export async function orchestrate(task: Task): Promise<string> {
  const type = route(task);
  const result = await runSkill(type, task.payload);
  return `${result}\n\n[gate] Human review required before applying any change.`;
}

// Demo run: `npx ts-node ai/orchestrator.ts`
if (require.main === module) {
  (async () => {
    const demo: Task = {
      type: 'generate-spec',
      payload: { feature: 'Login', criteria: 'valid user logs in; locked user sees error' },
    };
    console.log(await orchestrate(demo));
  })();
}
