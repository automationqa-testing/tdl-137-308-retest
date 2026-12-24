# tdl-137 branch: OpenTelemetry spans from vitest, SDK 1.x

QA fixture for **TDL-137** (opentelemetry-spans never saved for vitest tests).

This is the minimal part of `prajithtestable/hono-testable-r3` (branch `main`, commit `34d638f2`) that the ticket needs: `src/wb-accounting/tracing.ts` and `tracing.test.ts`, copied unchanged into `src/`. The rest of hono is removed, so the scan is small and quick.

| Item | Value |
|---|---|
| Language | TypeScript 5.7.3 (exact pin), Node >= 22.12 (`.nvmrc` = 22) |
| Test runner | vitest 5.0.1, default pool (forks), **no vitest config file** (defaults find `src/*.test.ts`) |
| OpenTelemetry | `@opentelemetry/api` 1.9.0, `@opentelemetry/sdk-trace-base` **1.30.1** (SDK 1.x) |
| Package manager | npm, `package-lock.json` (lockfile v3) |
| Tests | 22 |
| Spans the tests create | **66** (21 `ledger.post-batch`, 43 `ledger.post-entry`, 2 `ledger.reconcile`) |

## Expected on the platform (after the fix)

- `opentelemetry-spans` task: **completed**.
- `otel-spans.json`: **66 spans** from the tests above (same as the benchmark fix).
- No `.parts` folder left in the output.
- Before the fix this code gave "not applicable" (`opentelemetry_spans_empty`).

## Checked locally before push

- `npm ci` with npm 10.9.2: OK (lockfile made with npm 11).
- `tsc -p tsconfig.json`: OK.
- `vitest run`: 22 passed, with no `vitest.config.ts`.
- Coverage (v8): runs, 1 file fully covered.
- Span count with an SDK 1.30.1 tracer registered from a setup file: 66.

Not covered: vitest `threads` pool (this branch uses the default `forks` pool).

## Why there is no vitest.config.ts

The first scan (run 6b05d368, 24 Dec) failed every vitest-based tool with `ENOENT: mkdir ... node_modules/.vite-temp`: to load `vitest.config.ts`, vitest writes a temp file into `node_modules`, and the scan sandbox does not allow it. So the tests never ran and `opentelemetry-spans` saw 0 spans. Without a config file vitest does not write that temp file. The vitest defaults give the same tests (22) and the same spans (66).
