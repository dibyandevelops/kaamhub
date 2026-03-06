const sellers = [
  { initial: "A", name: "Aarav Joshi", skill: "UI/UX Designer", rating: "4.9", reviews: 312, bg: "bg-orange-100 text-orange-700" },
  { initial: "N", name: "Nisha Tamang", skill: "Content Writer", rating: "5.0", reviews: 198, bg: "bg-green-100 text-green-800" },
  { initial: "D", name: "Dipak Rai", skill: "Full Stack Dev", rating: "4.8", reviews: 427, bg: "bg-blue-100 text-blue-800" },
  { initial: "S", name: "Sarita Magar", skill: "Video Editor", rating: "4.7", reviews: 156, bg: "bg-pink-100 text-pink-800" },
  { initial: "R", name: "Rajan Bista", skill: "SEO Specialist", rating: "4.9", reviews: 89, bg: "bg-purple-100 text-purple-800" },
];

export default function TopSellers() {
  return (
    <section className="bg-amber-50/60 px-6 md:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-display text-4xl text-mountain-500">
              Top <span className="text-crimson-500">Sellers</span>
            </h2>
            <p className="text-mountain-500/50 mt-2 text-sm">
              Meet Nepal&apos;s best freelance talent
            </p>
          </div>
          <button className="text-crimson-500 font-bold text-sm hover:underline cursor-pointer">
            View all →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {sellers.map(({ initial, name, skill, rating, reviews, bg }) => (
            <div
              key={name}
              className="bg-white border border-gold-100 rounded-2xl p-6 text-center cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/8 transition-all"
            >
              <div className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-extrabold border-2 border-gold-100 ${bg}`}>
                {initial}
              </div>
              <div className="font-extrabold text-sm text-mountain-500">{name}</div>
              <div className="text-xs text-mountain-500/50 mt-0.5 mb-3">{skill}</div>
              <div className="flex items-center justify-center gap-1 text-xs text-mountain-500/40 mb-3">
                <span className="text-gold-400">★★★★★</span>
                {rating} ({reviews})
              </div>
              <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                ✓ Verified
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
