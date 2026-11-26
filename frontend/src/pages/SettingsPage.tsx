import SectionHeading from '../components/ui/SectionHeading';

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Settings" subtitle="Customize your experience" />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Preferences</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Personalize alerts, saved searches, and account notifications from your dashboard.</p>
            <button className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95">
              Manage preferences
            </button>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Security</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Secure your account with modern auth, password recovery, and trusted device management.</p>
            <button className="rounded-full border border-cyan-400/30 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
              Update security
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
