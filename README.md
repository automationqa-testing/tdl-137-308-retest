# tdl-308 branch: tasks must complete and be scored, not N/A

QA fixture for **TDL-308** (a task is marked failed by lease expiry although the tool wrote its full report, so the metric shows N/A).

Small TypeScript project: 3 modules (`src/pricing.ts`, `src/inventory.ts`, `src/report.ts`) with real branching, and 12 vitest tests. It replaces the big `commons-lang` / `hono` scans for the regression part of the retest.

| Item | Value |
|---|---|
| Language | TypeScript 5.7.3 (exact pin), Node >= 22.12 (`.nvmrc` = 22) |
| Test runner | vitest 5.0.1 |
| Package manager | npm, `package-lock.json` (lockfile v3) |
| Tests | 12, line coverage 100% |

## What this branch can and cannot show

The lease race itself **cannot be planted by any repository**: on 17 Dec the hono `lizard` task used only 4.7 CPU seconds but was picked up 12 minutes late, so the lease expired because dev was busy, not because the tool was slow. The test card says the same ("No fixture can plant this").

What this branch checks:

1. The tools from the ticket that run for TypeScript (`lizard`, `semgrep-perf-static`) complete, with no "lease expired after max logical attempts" or "worker heartbeat lost; lease reclaimed".
2. Their metrics (complexity, performance static rules) are measured in the report, not N/A.
3. **Scan the same commit twice**: both runs give the same measured metrics (test card row "Same commit scanned twice").

The direct proof of the race (no failed task while an attempt is live) is the read-only database query on the test card, run by the developer.

## Checked locally before push

- `npm ci` with npm 10.9.2: OK (lockfile made with npm 11).
- `tsc -p tsconfig.json`: OK.
- `vitest run`: 12 passed; coverage 100% lines.
