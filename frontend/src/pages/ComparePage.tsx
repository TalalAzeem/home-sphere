import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import { featuredProperties } from '../data/mockProperties';

export default function ComparePage() {
  const [first, second] = featuredProperties;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Compare top properties" subtitle="Side-by-side insight" />
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {[first, second].map((property) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft"
          >
            <ResponsiveImage src={property.image} alt={property.title} className="h-72 w-full rounded-[1.5rem] object-cover" />
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{property.location}</p>
                  <h3 className="text-2xl font-semibold text-white">{property.title}</h3>
                </div>
                <p className="text-xl font-semibold text-white">${property.price.toLocaleString()}</p>
              </div>
              <p className="text-slate-300">{property.summary}</p>
              <div className="grid gap-3 rounded-3xl bg-slate-900/70 p-5 text-sm text-slate-300">
                <div className="flex items-center justify-between">Bedrooms</div>
                <div className="flex items-center justify-between">Bathrooms</div>
                <div className="flex items-center justify-between">Area</div>
                <div className="flex items-center justify-between">Investment Score</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
