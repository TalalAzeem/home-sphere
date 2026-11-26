export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-3 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{subtitle}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
    </div>
  );
}
