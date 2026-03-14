import { ArrowRight, Binary, ChartBarBig, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { algorithms } from '../data/algorithms';

export function HomePage(): JSX.Element {
  const implemented = algorithms.filter((a) => a.implementationStatus === 'implemented').length;
  return (
    <div className="space-y-8 pb-16 md:pb-0">
      <section className="card p-8">
        <p className="mb-3 inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs text-indigo-200">Educational platform</p>
        <h1 className="text-3xl font-bold md:text-5xl">Learn, compare, and visualize sorting algorithms</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Explore a broad catalog spanning classical, practical, and educational-only algorithms with beginner-friendly explanations,
          comparison tools, and safe visual simulations.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-500" to="/algorithms">
            Browse catalog <ArrowRight className="ml-1 inline" size={16} />
          </Link>
          <Link className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-800" to="/visualizer">
            Open visualizer
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="card p-5"><Binary className="mb-2 text-indigo-300" /><h2 className="font-semibold">{algorithms.length}+ algorithms</h2><p className="text-sm text-slate-400">Representative set across families.</p></article>
        <article className="card p-5"><ChartBarBig className="mb-2 text-indigo-300" /><h2 className="font-semibold">Deep comparison</h2><p className="text-sm text-slate-400">Time, space, stability, adaptivity, and use-cases.</p></article>
        <article className="card p-5"><GraduationCap className="mb-2 text-indigo-300" /><h2 className="font-semibold">Hands-on learning</h2><p className="text-sm text-slate-400">{implemented} visualized algorithms with metrics and controls.</p></article>
      </section>
    </div>
  );
}
