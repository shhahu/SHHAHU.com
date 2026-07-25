'use client';

import { useState } from 'react';

const STATS = [
  { number: '01', symbol: 'Us', label: 'Active users', value: '3,214' },
  { number: '02', symbol: 'Qy', label: 'Assistant queries today', value: '1,908' },
  { number: '03', symbol: 'Pl', label: 'Plant listings', value: '180' },
  { number: '04', symbol: 'Tk', label: 'Open support tickets', value: '7' },
];

const USAGE = [
  { day: 'Mon', value: 62 }, { day: 'Tue', value: 74 }, { day: 'Wed', value: 58 },
  { day: 'Thu', value: 88 }, { day: 'Fri', value: 95 }, { day: 'Sat', value: 41 }, { day: 'Sun', value: 33 },
];

const USERS = [
  { name: 'Nadia Farooq', email: 'nadia@shhahu.ai', role: 'Admin', status: 'Active' },
  { name: 'Kabir Ahmed', email: 'kabir@shhahu.ai', role: 'Admin', status: 'Active' },
  { name: 'Sana Malik', email: 'sana.m@student.edu', role: 'Student', status: 'Active' },
  { name: 'Omar Sheikh', email: 'omar@petrochem.com', role: 'Engineer', status: 'Suspended' },
  { name: 'Priya Chandra', email: 'priya@researchlab.org', role: 'Researcher', status: 'Active' },
];

const QUEUE = [
  { plant: 'Vantage Acrylics Plant', submitter: 'omar@petrochem.com', note: 'New listing — pending safety review' },
  { plant: 'Northgate Sulfuric Acid Facility', submitter: 'sana.m@student.edu', note: 'Capacity figure flagged for update' },
];

function StatusBadge({ status }) {
  const ok = status === 'Active';
  return (
    <span className={`rounded-full border px-2 py-0.5 font-mono text-[11px] ${ok ? 'border-reagent/40 bg-reagent/10 text-reagent' : 'border-danger/40 bg-danger/10 text-danger'}`}>
      {status}
    </span>
  );
}

export default function AdminDashboard() {
  const [users, setUsers] = useState(USERS);
  const [queue, setQueue] = useState(QUEUE);
  const max = Math.max(...USAGE.map((d) => d.value));

  function toggleStatus(email) {
    setUsers((prev) =>
      prev.map((u) => (u.email === email ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    );
  }

  function resolveQueueItem(plant) {
    setQueue((prev) => prev.filter((q) => q.plant !== plant));
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-reagent">Admin</p>
      <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Dashboard</h1>
      <p className="mt-4 max-w-xl font-body text-sm text-muted">
        Demo dashboard with sample data. Actions below update local state only — connect a database to persist changes.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.symbol} className="element-tile">
            <div className="flex items-start justify-between">
              <span className="atomic-number">{s.number}</span>
              <span className="symbol text-base">{s.symbol}</span>
            </div>
            <p className="mt-3 font-display text-2xl font-semibold">{s.value}</p>
            <p className="mt-1 font-body text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Usage chart */}
      <div className="mt-10 rounded-xl border border-line bg-surface/50 p-6">
        <h2 className="font-display text-base font-semibold">Assistant queries — last 7 days</h2>
        <div className="mt-6 flex items-end gap-4" style={{ height: 160 }}>
          {USAGE.map((d) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-reagent/30 to-reagent"
                style={{ height: `${(d.value / max) * 100}%` }}
              />
              <span className="font-mono text-[11px] text-muted">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Users table */}
      <div className="mt-10">
        <h2 className="font-display text-base font-semibold">Users</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px] text-left font-body text-sm">
            <thead className="bg-surface/70 font-mono text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.email} className="border-t border-line">
                  <td className="px-4 py-3">{u.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{u.email}</td>
                  <td className="px-4 py-3">{u.role}</td>
                  <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleStatus(u.email)}
                      className="font-mono text-xs text-reagent hover:underline"
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Moderation queue */}
      <div className="mt-10">
        <h2 className="font-display text-base font-semibold">Plant listing queue</h2>
        <div className="mt-4 space-y-3">
          {queue.length === 0 && (
            <p className="rounded-xl border border-line bg-surface/40 px-5 py-6 text-center font-body text-sm text-muted">
              Queue is empty — nothing pending review.
            </p>
          )}
          {queue.map((q) => (
            <div key={q.plant} className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-surface/40 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-sm font-semibold">{q.plant}</p>
                <p className="mt-1 font-mono text-xs text-muted">{q.note} — submitted by {q.submitter}</p>
              </div>
              <button
                onClick={() => resolveQueueItem(q.plant)}
                className="shrink-0 rounded-md border border-reagent/40 bg-reagent/10 px-4 py-2 font-body text-xs font-medium text-reagent hover:bg-reagent/20"
              >
                Approve
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
