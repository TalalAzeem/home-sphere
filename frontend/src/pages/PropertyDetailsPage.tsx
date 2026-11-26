import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import { useProperty } from '../hooks/useProperty';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const { data: property, isLoading, error } = useProperty(id);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
        <SectionHeading title="Property details" subtitle="Smart home analytics" />
        <div className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 text-center text-slate-300 shadow-soft">Loading property details...</div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
        <SectionHeading title="Property details" subtitle="Smart home analytics" />
        <div className="mt-10 rounded-[2rem] border border-rose-500/20 bg-slate-950/80 p-10 text-center text-rose-300 shadow-soft">Property not found or unavailable.</div>
      </div>
    );
  }

  const heroImage = property.images?.length ? property.images[0] : property.image;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Property details" subtitle="Smart home analytics" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div className="space-y-8 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <div className="overflow-hidden rounded-[1.75rem]">
            <ResponsiveImage src={heroImage} alt={property.title} className="h-[420px] w-full object-cover" />
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{property.location}</p>
                <h1 className="text-4xl font-semibold text-white">{property.title}</h1>
              </div>
              <p className="text-2xl font-semibold text-white">${property.price.toLocaleString()}</p>
            </div>
            <p className="max-w-3xl text-slate-300">{property.summary} Discover why this home ranks high for lifestyle, commute convenience, and future value.</p>
          </div>
          <div className="grid gap-5 rounded-[1.75rem] bg-slate-900/80 p-6">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { label: 'Bedrooms', value: property.bedrooms },
                { label: 'Bathrooms', value: property.bathrooms },
                { label: 'Area', value: `${property.area} sqft` },
                { label: 'Score', value: `${property.score}%` },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl bg-slate-950/70 p-4 text-center">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(property.lifestyle).map(([label, value]) => (
                <div key={label} className="rounded-3xl bg-slate-950/70 p-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{label}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{value}/100</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">AI assistant</p>
            <p className="mt-4 text-lg font-semibold text-white">Smart property summary</p>
            <p className="mt-3 text-slate-300">Perfect for a growing family, this property offers excellent schools, strong neighborhood growth, and a stable rental market.</p>
            <button className="mt-6 w-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95">
              Ask AI for more insights
            </button>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Mortgage estimate</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-900/70 p-4">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <p>Monthly payment</p>
                  <p className="text-xl font-semibold text-white">$6,240</p>
                </div>
              </div>
              <div className="space-y-2 rounded-3xl bg-slate-900/70 p-4">
                <p className="text-sm text-slate-400">Loan term</p>
                <p className="text-lg font-semibold text-white">30 years</p>
              </div>
            </div>
            <button className="mt-6 w-full rounded-full border border-cyan-400/30 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
              Calculate your mortgage
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
