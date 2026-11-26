import SectionHeading from '../components/ui/SectionHeading';

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Favorite properties" subtitle="Saved homes" />
      <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft">
        <p className="text-slate-300">Your saved favorites will appear here once you start exploring listings.</p>
      </div>
    </div>
  );
}
