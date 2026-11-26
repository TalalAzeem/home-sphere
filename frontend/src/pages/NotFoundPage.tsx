import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-5xl flex-col items-center justify-center px-6 text-center sm:px-8">
      <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">404</p>
      <h1 className="mt-6 text-5xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-400">The page you are looking for may have moved, been renamed, or is temporarily unavailable.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95">
        Return home
      </Link>
    </div>
  );
}
