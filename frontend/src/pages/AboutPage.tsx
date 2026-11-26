import SectionHeading from '../components/ui/SectionHeading';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="About HomeSphere AI" subtitle="Our mission" />
      <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft">
        <p className="text-slate-300 leading-8">
          HomeSphere AI blends premium design with intelligent property discovery. Our platform helps modern home seekers find listings that match budget, commute, lifestyle, and investment goals.
        </p>
      </div>
    </div>
  );
}
