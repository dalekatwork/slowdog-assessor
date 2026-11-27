# SlowDog Assessor

A starter for an offline database operations game: you are the on-call DBA keeping a simulated production database fast under live traffic. Runs entirely in the browser with no server or internet connection. Built with React, TypeScript, Tailwind CSS and Vite.

## Current state

- A live list of incoming SQL queries, one every 300 ms, with a latency each.
- Tick a column under Indexes and its queries get faster.
- Average latency, worst latency and a Healthy / "Users are waiting" badge.
- Queries and latencies are made up with Math.random; an index just divides the time.
- No real SQL engine, data, query planner, locks, buffer pool, disk or incidents yet.

## Planned

- A real SQL engine written in TypeScript: parser, planner, executor
- Storage with B-tree indexes and pages, a buffer pool and a simulated disk with I/O costs
- Transactions with locks or MVCC, so contention and deadlocks happen for real
- EXPLAIN plans the player can read, plus slow-query logs and live metrics
- Deterministic traffic generator: an app's workload with daily peaks, bursts and bad deploys
- Incidents to resolve: missing index, lock pile-up, runaway report query, table growth, disk full
- Player tools: create and drop indexes, rewrite queries, kill sessions, tune memory, add replicas
- Correctness checked against SQLite (sql.js, bundled for offline use) on the same data and queries
- Scenario campaigns and replays from seed plus player actions

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run typecheck`.

## License

MIT, see [LICENSE](./LICENSE).
