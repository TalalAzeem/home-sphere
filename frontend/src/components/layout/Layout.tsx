import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { NavLinks } from './NavLinks';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
          <Link to="/" className="flex items-center gap-3 text-white">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-sky-600 shadow-soft">
              HS
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">HomeSphere AI</p>
              <p className="text-xs text-slate-400">Smart Property Discovery</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/auth/login"
              className="rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Sign in
            </Link>
            <Link
              to="/auth/register"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-soft shadow-cyan-500/20 transition hover:opacity-95"
            >
              Get started
            </Link>
          </div>
        </div>
      </div>

      <main className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.12),_transparent_30%),linear-gradient(180deg,_#020617_0%,_#06121e_45%,_#091827_100%)]">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-slate-950/95 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">HomeSphere AI</p>
            <p className="max-w-xl text-sm text-slate-400">
              The future of smart property discovery. Premium property search, AI insights, and investment-ready listings.
            </p>
          </div>
          <p className="text-sm text-slate-500">© 2026 HomeSphere AI. Built for modern home seekers.</p>
        </div>
      </footer>
    </div>
  );
}
