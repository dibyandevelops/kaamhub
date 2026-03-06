"use client";

const stats = [
  { num: "12K+", label: "Freelancers" },
  { num: "45K+", label: "Services" },
  { num: "Rs. 2Cr+", label: "Paid Out" },
  { num: "4.9★", label: "Avg. Rating" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-12 pt-24 pb-16">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[55%] h-full opacity-[0.07]">
          {/* Mountain silhouette SVG */}
          <svg viewBox="0 0 1200 600" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <polygon points="600,60 920,420 280,420" fill="#2C3E50" />
            <polygon points="280,140 560,420 0,420" fill="#2C3E50" />
            <polygon points="920,90 1200,420 640,420" fill="#2C3E50" />
            <polygon points="600,60 690,210 510,210" fill="white" opacity="0.5" />
          </svg>
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(135,206,235,0.15) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(232,160,32,0.10) 0%, transparent 60%)",
          }}
        />
        {/* Decorative ring */}
        <div
          className="absolute right-[-80px] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-crimson-500/10 hidden lg:block"
          style={{ animation: "spin 60s linear infinite" }}
        >
          <div className="absolute inset-8 rounded-full border border-dashed border-gold-500/15" />
          <div className="absolute inset-20 rounded-full border border-crimson-500/[0.06]" />
        </div>
      </div>

      <div className="relative z-10 max-w-2xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-crimson-50 border border-crimson-100 px-4 py-1.5 rounded-full text-xs font-bold text-crimson-500 mb-6">
          <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
          🇳🇵 Nepal&apos;s #1 Freelance Marketplace
        </div>

        {/* Nepali tagline */}
        <p className="font-nepali text-lg text-mountain-500/60 mb-2">
          तपाईंको सीप, तपाईंको सफलता
        </p>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-mountain-500 leading-[1.1] mb-5">
          Find &amp; Hire{" "}
          <span className="text-crimson-500">Talented</span>{" "}
          Nepali{" "}
          <span className="text-gold-500">Freelancers</span>
        </h1>

        <p className="text-mountain-500/70 text-lg leading-relaxed mb-9 max-w-lg">
          Connect with skilled professionals across Nepal — from Kathmandu to
          Pokhara. Hire confidently, get paid securely, and grow your business
          locally.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-12">
          <button className="px-8 py-3.5 rounded-xl bg-crimson-500 text-white font-extrabold text-base border-2 border-crimson-500 shadow-crimson hover:bg-crimson-700 hover:-translate-y-0.5 transition-all cursor-pointer">
            Get Started Free
          </button>
          <button className="px-8 py-3.5 rounded-xl bg-transparent text-mountain-500 font-bold text-base border-2 border-mountain-500/25 hover:border-mountain-500/50 hover:bg-mountain-50 transition-all cursor-pointer">
            Browse Services
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8">
          {stats.map(({ num, label }) => (
            <div key={label}>
              <div className="font-display text-3xl text-crimson-500 leading-none">{num}</div>
              <div className="text-xs font-semibold text-mountain-500/50 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
