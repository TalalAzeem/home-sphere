import SectionHeading from '../components/ui/SectionHeading';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading title="Get in touch" subtitle="Contact agent" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft">
          <p className="text-slate-300 leading-8">
            Have questions about a listing, financing options, or scheduling a visit? Our team is ready to help you move forward confidently.
          </p>
          <div className="mt-8 space-y-4 text-sm text-slate-400">
            <p>support@homesphere.ai</p>
            <p>+1 (800) 805-7374</p>
            <p>San Francisco, CA</p>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft">
          <form className="space-y-6">
            <label className="block text-sm font-medium text-slate-300">
              Name
              <input className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" placeholder="Your full name" />
            </label>
            <label className="block text-sm font-medium text-slate-300">
              Email
              <input className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" placeholder="you@example.com" />
            </label>
            <label className="block text-sm font-medium text-slate-300">
              Message
              <textarea rows={5} className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" placeholder="Tell us what you need." />
            </label>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95">
              Send message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
