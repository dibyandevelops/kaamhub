"use client";

const categories = [
  { icon: "🎨", name: "Design & Creative", count: "3,200+" },
  { icon: "💻", name: "Programming & Tech", count: "4,800+" },
  { icon: "✍️", name: "Writing & Translation", count: "1,900+" },
  { icon: "📱", name: "Digital Marketing", count: "2,400+" },
  { icon: "🎬", name: "Video & Animation", count: "1,100+" },
  { icon: "🎵", name: "Music & Audio", count: "680+" },
  { icon: "📊", name: "Business & Finance", count: "1,500+" },
  { icon: "📸", name: "Photography", count: "870+" },
];

export default function Categories() {
  return (
    <section className="px-6 md:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-display text-4xl text-mountain-500">
              Browse <span className="text-crimson-500">Categories</span>
            </h2>
            <p className="text-mountain-500/50 mt-2 text-sm">
              Find the right talent for every project
            </p>
          </div>
          <button className="text-crimson-500 font-bold text-sm hover:underline cursor-pointer">
            All categories →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {categories.map(({ icon, name, count }) => (
            <div
              key={name}
              className="group relative bg-white border border-gold-100 rounded-2xl p-6 text-center cursor-pointer overflow-hidden transition-all duration-250 hover:-translate-y-1 hover:shadow-xl hover:shadow-crimson-500/15"
            >
              {/* Hover fill */}
              <div className="absolute inset-0 bg-crimson-500 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-250 rounded-2xl" />

              <div className="relative z-10">
                <div className="text-4xl mb-3">{icon}</div>
                <div className="font-bold text-sm text-mountain-500 group-hover:text-white transition-colors">
                  {name}
                </div>
                <div className="text-xs text-mountain-500/40 group-hover:text-white/70 mt-1 transition-colors">
                  {count} gigs
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
