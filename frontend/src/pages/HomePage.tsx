import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { featuredProperties } from '../data/mockProperties';
import SectionHeading from '../components/ui/SectionHeading';
import ResponsiveImage from '../components/ui/ResponsiveImage';

const heroCards = [
  { title: 'AI Property Match', value: '92% suited' },
  { title: 'Investment Score', value: 'Top 5%' },
  { title: 'Commute Optimized', value: '12 min avg' },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-8">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full bg-white/5 px-4 py-2 text-sm text-cyan-300 shadow-soft backdrop-blur-xl">
            <span className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-100">AI</span>
            Premium home discovery, powered by intelligent insights.
          </div>
          <div className="space-y-6">
            <p className="max-w-2xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              The future of smart property discovery.
            </p>
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              Find homes that match your lifestyle, budget, and investment goals with AI-powered recommendations, commute insights, and premium property analytics.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/properties" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft shadow-cyan-500/25 transition hover:opacity-95">
              Explore listings
            </Link>
            <a href="#benefits" className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white">
              Why HomeSphere AI
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {heroCards.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-soft backdrop-blur-xl"
              >
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{item.title}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft backdrop-blur-xl">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-500/15 to-transparent" />
          <div className="grid gap-5">
            <div className="rounded-[1.75rem] bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Interactive preview</p>
              <p className="mt-3 text-2xl font-semibold text-white">Smart search, dynamic filters, and instant property matches.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {['Budget', 'Family', 'Commute', 'Investment'].map((tag) => (
                  <span key={tag} className="inline-flex rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featuredProperties.map((property) => (
                <div key={property.id} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/90 shadow-soft">
                  <ResponsiveImage src={property.image} alt={property.title} className="h-44 w-full object-cover" />
                  <div className="space-y-3 p-4">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{property.location}</p>
                    <h3 className="text-lg font-semibold text-white">{property.title}</h3>
                    <p className="text-sm text-slate-400">{property.bedrooms} beds • {property.bathrooms} baths • {property.area} sq ft</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="mt-24 rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-soft backdrop-blur-xl">
        <SectionHeading title="Built for modern buyers and investors" subtitle="Explore the difference" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            { title: 'AI property match', description: 'Personalized recommendations that align with your goals and lifestyle.' },
            { title: 'Investment insights', description: 'Instant investment and lifestyle scores for every listing.' },
            { title: 'Commute planner', description: 'Visualize commute time and find the best neighborhood fit.' },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -6 }}
              className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft transition"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">{item.title}</p>
              <p className="mt-4 text-lg font-semibold text-white">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
