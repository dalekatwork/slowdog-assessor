import { useEffect, useState } from "react";

type QueryKind = { sql: string; column: string; baseMs: number };

const QUERIES: QueryKind[] = [
  { sql: "SELECT * FROM orders WHERE customer_id = ?", column: "orders.customer_id", baseMs: 180 },
  { sql: "SELECT * FROM orders WHERE status = 'pending'", column: "orders.status", baseMs: 140 },
  { sql: "SELECT * FROM users WHERE email = ?", column: "users.email", baseMs: 220 },
  { sql: "SELECT * FROM products WHERE sku = ?", column: "products.sku", baseMs: 90 },
];

const COLUMNS = Array.from(new Set(QUERIES.map((q) => q.column)));

type Ran = { id: number; sql: string; ms: number };

export default function App() {
  const [indexes, setIndexes] = useState<Set<string>>(new Set());
  const [recent, setRecent] = useState<Ran[]>([]);
  const [running, setRunning] = useState(true);
  const [nextId, setNextId] = useState(1);

  // Fake traffic: a random query every 300 ms, with a made-up latency.
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const q = QUERIES[Math.floor(Math.random() * QUERIES.length)];
      const indexed = indexes.has(q.column);
      const ms = Math.round((indexed ? 4 : q.baseMs) * (0.7 + Math.random() * 0.6));
      setRecent((r) => [{ id: nextId, sql: q.sql, ms }, ...r].slice(0, 40));
      setNextId((n) => n + 1);
    }, 300);
    return () => window.clearInterval(id);
  }, [running, indexes, nextId]);

  const avg = recent.length ? Math.round(recent.reduce((s, r) => s + r.ms, 0) / recent.length) : 0;
  const worst = recent.reduce((m, r) => Math.max(m, r.ms), 0);
  const healthy = avg < 50;

  const toggleIndex = (col: string) =>
    setIndexes((s) => {
      const next = new Set(s);
      if (next.has(col)) next.delete(col);
      else next.add(col);
      return next;
    });

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-5 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Slow Query</h1>
        <span className={`rounded-full px-3 py-1 text-sm ${healthy ? "bg-emerald-900 text-emerald-200" : "bg-red-900 text-red-200"}`}>
          {healthy ? "Healthy" : "Users are waiting"}
        </span>
      </header>

      <section className="grid grid-cols-3 gap-3">
        {[
          ["Average latency", `${avg} ms`],
          ["Worst latency", `${worst} ms`],
          ["Queries seen", `${nextId - 1}`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-gray-900 p-4">
            <div className="text-xs text-gray-400">{label}</div>
            <div className="text-xl font-semibold tabular-nums">{value}</div>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-5">
        <section className="min-w-0 flex-1 rounded-lg bg-gray-900 p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-medium">Live queries</h2>
            <button onClick={() => setRunning((r) => !r)} className="rounded-md border border-gray-700 px-3 py-1 text-sm hover:bg-gray-800">
              {running ? "Pause" : "Resume"}
            </button>
          </div>
          <ul className="max-h-80 overflow-y-auto font-mono text-xs">
            {recent.map((r) => (
              <li key={r.id} className="flex justify-between gap-3 border-t border-gray-800 py-1">
                <span className="truncate text-gray-300">{r.sql}</span>
                <span className={`tabular-nums ${r.ms > 100 ? "text-red-400" : "text-emerald-400"}`}>{r.ms} ms</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="w-64 rounded-lg bg-gray-900 p-4">
          <h2 className="mb-2 font-medium">Indexes</h2>
          <div className="flex flex-col gap-2">
            {COLUMNS.map((c) => (
              <label key={c} className="flex items-center gap-2 font-mono text-xs">
                <input type="checkbox" checked={indexes.has(c)} onChange={() => toggleIndex(c)} />
                {c}
              </label>
            ))}
          </div>
        </section>
      </div>

      <p className="text-xs text-gray-500">
        Queries and latencies are made up with Math.random, and an index simply divides the time. No real SQL engine,
        data, query planner, locks, memory or disk yet.
      </p>
    </main>
  );
}
