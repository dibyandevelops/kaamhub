export default function PromoBanner() {
  return (
    <section className="px-6 md:px-12 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="relative bg-mountain-500 rounded-4xl px-8 md:px-16 py-14 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Decorative circles */}
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full border border-white/8 pointer-events-none" />
          <div className="absolute -right-4 top-6 w-56 h-56 rounded-full bg-crimson-500/15 pointer-events-none" />

          <div className="relative z-10 max-w-lg">
            <h2 className="font-display text-4xl text-white mb-3">
              Are You a Skilled Professional?
            </h2>
            <p className="text-white/60 text-base leading-relaxed">
              Join over 12,000 freelancers already earning on KaamHub. Set your own
              rates, work on your schedule, and get paid directly in Nepali Rupees —
              no foreign bank required.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button className="px-10 py-4 rounded-xl bg-gold-500 text-mountain-500 font-extrabold text-base shadow-gold hover:bg-gold-light hover:-translate-y-0.5 transition-all cursor-pointer">
              Start Selling Today 🚀
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
