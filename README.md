# tdl-137-308-retest

Small QA fixtures for two Testable retests. Each ticket has its own branch; scan the branch, not `main`.

| Branch | Ticket | What it is |
|---|---|---|
| [`tdl-137`](../../tree/tdl-137) | TDL-137 | vitest tests that create 66 OpenTelemetry spans with `@opentelemetry/sdk-trace-base` 1.30.1 (SDK 1.x). Minimal copy of `prajithtestable/hono-testable-r3` `src/wb-accounting/tracing*.ts`. |
| [`tdl-308`](../../tree/tdl-308) | TDL-308 | Small TypeScript project; `lizard`, `semgrep-perf-static` and complexity tasks must complete and be scored, not N/A. Scan it twice. |

Both branches: TypeScript 5.7.3, Node >= 22.12, vitest 5.0.1, npm lockfile. Tests and type check were run locally before push; see each branch's README.
