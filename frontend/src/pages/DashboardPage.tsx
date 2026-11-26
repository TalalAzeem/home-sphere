import SectionHeading from '../components/ui/SectionHeading';

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Dashboard overview" subtitle="Your property workspace" />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {[
          { label: 'Saved properties', value: '8' },
          { label: 'Scheduled visits', value: '3' },
          { label: 'Recently viewed', value: '12' },
        ].map((item) => (
          <div key={item.label} className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">{item.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
