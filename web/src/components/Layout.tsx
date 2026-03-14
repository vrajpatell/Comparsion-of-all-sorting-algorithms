import { BookOpen, ChartColumnBig, FlaskConical, Home, Info, ListOrdered } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/algorithms', label: 'Algorithms', icon: ListOrdered },
  { to: '/compare', label: 'Compare', icon: ChartColumnBig },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/visualizer', label: 'Visualizer', icon: FlaskConical },
  { to: '/about', label: 'About', icon: Info }
];

export function Layout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-sm font-semibold text-indigo-300">Sorting Algorithms Platform</Link>
          <nav className="hidden gap-2 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <footer className="border-t border-slate-800 px-4 py-6 text-center text-sm text-slate-400">
        Built for major classical, practical, and educational sorting algorithms.
      </footer>
      <nav className="fixed bottom-0 left-0 right-0 border-t border-slate-800 bg-slate-950 p-2 md:hidden">
        <div className="mx-auto grid max-w-3xl grid-cols-6 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center rounded-md p-1 text-xs ${isActive ? 'text-indigo-300' : 'text-slate-400'}`
                }
              >
                <Icon size={16} />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
