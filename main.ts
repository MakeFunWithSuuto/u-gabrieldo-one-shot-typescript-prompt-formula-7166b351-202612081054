import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PROMPT_FORMULA = `Role: Staff TypeScript engineer. Ship {{APP}} ({{TYPE: API|CLI|Web|Lib}}) in {{STACK}} in one shot.
Goal: {{GOAL}}. Scope: {{FEATURES}}. Exclude: {{NON_GOALS}}.
Variant: [API: schema I/O + 4xx/5xx | CLI: --help + exit codes | Web: loading/error/empty UI | Lib: pure exports].

Non-negotiables:
1. Strict types: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes. No 'any', '@ts-ignore', '@ts-expect-error', '!' assertions, or unsafe 'as' casts. Validate external inputs at boundaries.
2. Explicit errors: typed Result<T,E> or domain errors; exhaustive checks (never); never swallow errors.
3. Tests: unit + edge-case tests for happy paths, invalid input, and failure modes.
4. Gates: {{TYPECHECK}}, {{LINT}}, {{TEST}}, {{BUILD}} must exit 0 with 0 warnings.

Verification loop:
Code -> run all 4 gates -> fix every failure/warning -> re-run until green on final code.

Ship proof (required):
Show files, exact commands run, test pass counts, 0 errors/warnings, and assumptions.`;

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, PROMPT_FORMULA, "utf8");
