import { useMemo, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { algorithms } from '../data/algorithms';
import { defaultFilters, filterAlgorithms, pickAlgorithmsForComparison } from '../lib/algorithmFilters';

export function ComparePage(): JSX.Element {
  const [filters, setFilters] = useState(defaultFilters);
  const [selectedIds, setSelectedIds] = useState<string[]>(['quick', 'merge']);
  const filtered = useMemo(() => filterAlgorithms(algorithms, filters), [filters]);
  const chartData = filtered.slice(0, 8).map((a) => ({ name: a.name, practical: a.practicalScore, educational: a.educationalScore }));
  const selectedCards = useMemo(() => pickAlgorithmsForComparison(selectedIds, algorithms), [selectedIds]);

  const toggleSelected = (id: string): void => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id].slice(-4)));
  };

  return (
    <div className="space-y-6 pb-16 md:pb-0">
      <h1 className="text-3xl font-bold">Comparison table</h1>
      <section className="card grid gap-3 p-4 md:grid-cols-4">
        <input placeholder="Search by name or family" className="rounded bg-slate-800 p-2 text-sm" value={filters.query} onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))} />
        <select className="rounded bg-slate-800 p-2 text-sm" value={filters.comparisonBased} onChange={(e) => setFilters((f) => ({ ...f, comparisonBased: e.target.value as typeof f.comparisonBased }))}>
          <option value="all">All types</option><option value="comparison">Comparison-based</option><option value="non-comparison">Non-comparison</option>
        </select>
        <select className="rounded bg-slate-800 p-2 text-sm" value={filters.focus} onChange={(e) => setFilters((f) => ({ ...f, focus: e.target.value as typeof f.focus }))}>
          <option value="all">All focus</option><option value="practical">Practical</option><option value="educational">Educational</option>
        </select>
        <div className="grid grid-cols-2 gap-1 text-xs">
          <button onClick={() => setFilters((f) => ({ ...f, stable: !f.stable }))} className={`rounded px-2 py-1 ${filters.stable ? 'bg-indigo-600' : 'bg-slate-800'}`}>Stable</button>
          <button onClick={() => setFilters((f) => ({ ...f, inPlace: !f.inPlace }))} className={`rounded px-2 py-1 ${filters.inPlace ? 'bg-indigo-600' : 'bg-slate-800'}`}>In-place</button>
          <button onClick={() => setFilters((f) => ({ ...f, recursive: !f.recursive }))} className={`rounded px-2 py-1 ${filters.recursive ? 'bg-indigo-600' : 'bg-slate-800'}`}>Recursive</button>
          <button onClick={() => setFilters((f) => ({ ...f, iterative: !f.iterative }))} className={`rounded px-2 py-1 ${filters.iterative ? 'bg-indigo-600' : 'bg-slate-800'}`}>Iterative</button>
          <button onClick={() => setFilters((f) => ({ ...f, adaptive: !f.adaptive }))} className={`col-span-2 rounded px-2 py-1 ${filters.adaptive ? 'bg-indigo-600' : 'bg-slate-800'}`}>Adaptive</button>
        </div>
      </section>

      <section className="card overflow-x-auto p-4">
        <table className="w-full text-left text-sm">
          <thead><tr className="text-slate-300"><th>Name</th><th>Avg</th><th>Space</th><th>Stable</th><th>In-place</th><th>Adaptive</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id} className="border-t border-slate-800" onClick={() => toggleSelected(a.id)}>
                <td className="py-2">{a.name}</td><td>{a.avgTime}</td><td>{a.space}</td><td>{a.stable ? 'Yes' : 'No'}</td><td>{a.inPlace ? 'Yes' : 'No'}</td><td>{a.adaptive ? 'Yes' : 'No'}</td><td>{a.implementationStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {selectedCards.map((a) => (
          <article key={a.id} className="card p-4">
            <h3 className="font-semibold">{a.name}</h3>
            <p className="text-sm text-slate-300">{a.shortDescription}</p>
            <p className="mt-2 text-xs text-slate-400">When should I use this? {a.useCases[0] ?? 'Primarily for study.'}</p>
          </article>
        ))}
      </section>

      <section className="card p-4">
        <h2 className="mb-2 text-lg font-semibold">Practical vs educational score (top filtered)</h2>
        <div className="h-72 w-full"><ResponsiveContainer><BarChart data={chartData}><XAxis dataKey="name" hide /><YAxis /><Tooltip /><Bar dataKey="practical" fill="#6366f1" /><Bar dataKey="educational" fill="#22d3ee" /></BarChart></ResponsiveContainer></div>
      </section>
    </div>
  );
}
