import { NavLink, Outlet } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Dashboard' },
  { to: '/submit', label: 'Submit Signal' },
  { to: '/analytics', label: 'Insights' },
];

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate via-ink to-ink text-slate-50">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-2xl bg-accent/20" />
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Operational</p>
              <h1 className="text-lg font-bold text-white">
                From Chaos to Clarity
              </h1>
            </div>
          </div>
          <nav className="flex items-center gap-3 text-sm font-semibold text-slate-200">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 transition ${
                    isActive
                      ? 'bg-white text-slate shadow-lg shadow-white/20'
                      : 'hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

