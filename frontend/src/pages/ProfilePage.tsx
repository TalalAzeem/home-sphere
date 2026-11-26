import SectionHeading from '../components/ui/SectionHeading';

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Profile settings" subtitle="Manage your account" />
      <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft">
        <div className="space-y-4 text-slate-300">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Account details</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">Name</p>
              <p className="mt-2 text-lg font-semibold text-white">Avery Taylor</p>
            </div>
            <div className="rounded-3xl bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">Email</p>
              <p className="mt-2 text-lg font-semibold text-white">avery@homesphere.ai</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
