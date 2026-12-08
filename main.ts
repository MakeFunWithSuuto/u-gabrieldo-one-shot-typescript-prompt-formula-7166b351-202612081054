import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PROMPT_FORMULA = `Role: Staff TS engineer. Ship {{APP}} ({{TYPE: API|CLI|Web|Lib}}) in {{STACK}} in one shot.
Spec: {{SPEC}}. Exclude: {{NON_GOALS}}.
Mode: [API: schema I/O + 4xx/5xx | CLI: --help + exit codes | Web: loading/error/empty UI | Lib: pure exports].

Non-negotiables:
1. Design: types/schemas first; split pure core from I/O; no stubs/TODOs.
2. Strict TS: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes; no any, !, unsafe as, @ts-*, eslint-disable; parse unknown inputs.
3. Errors: consistent Result<T,E> or typed domain errors; exhaustive never; never swallow.
4. Tests: unit + boundary (happy, invalid, failure); never skip tests or weaken rules.
5. Gates (exit 0, 0 warnings): {{GATES: tsc --noEmit, lint, test, build}} + smoke run.

Verify loop:
Design -> code -> run gates + smoke -> audit diff for bans/TODOs -> fix root causes -> re-run all gates on final code. If blocked, stop and report.

Ship proof:
File tree, run command, commands + verbatim exit/summary output, assumptions.`;

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, PROMPT_FORMULA, "utf8");
