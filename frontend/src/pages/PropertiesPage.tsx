import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import { useProperties } from '../hooks/useProperties';

export default function PropertiesPage() {
  const { data: properties, isLoading, error } = useProperties();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Browse premium listings" subtitle="Property portfolio" />
      <div className="mt-10">
        {isLoading ? (
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 text-center text-slate-300 shadow-soft">Loading properties...</div>
        ) : error ? (
          <div className="rounded-[2rem] border border-rose-500/20 bg-slate-950/80 p-10 text-center text-rose-300 shadow-soft">Unable to load listings. Please try again later.</div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {properties?.map((property, index) => (
              <motion.article
                key={property.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/20"
              >
                <Link to={`/properties/${property.id}`} className="block">
                  <ResponsiveImage src={property.image} alt={property.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                </Link>
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300">{property.type}</span>
                    <span className="text-sm font-semibold text-white">${property.price.toLocaleString()}</span>
                  </div>
                  <div className="space-y-2">
                    <Link to={`/properties/${property.id}`} className="text-xl font-semibold text-white transition hover:text-cyan-300">
                      {property.title}
                    </Link>
                    <p className="text-sm leading-6 text-slate-400">{property.summary}</p>
                  </div>
                  <div className="grid gap-3 rounded-3xl bg-slate-900/70 p-4">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>{property.bedrooms} beds</span>
                      <span>{property.bathrooms} baths</span>
                      <span>{property.area} sq ft</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>Investment {property.score}</span>
                      <span>{property.location}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
