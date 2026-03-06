"use client";

import { useState } from "react";

const gigs = [
  {
    id: 1,
    emoji: "🎨",
    bg: "from-orange-100 to-amber-200",
    badge: "⭐ Top Rated",
    seller: { initial: "S", name: "Sita Sharma", level: "🏅 Level 2 Seller", bg: "bg-orange-100 text-orange-700" },
    title: "I will design a stunning logo for your Nepali brand or business",
    rating: "4.9",
    reviews: 248,
    price: "1,500",
    unit: "/ Starting at",
  },
  {
    id: 2,
    emoji: "💻",
    bg: "from-green-100 to-emerald-200",
    badge: "🔥 Popular",
    seller: { initial: "R", name: "Ram Thapa", level: "🏆 Top Seller", bg: "bg-green-100 text-green-800" },
    title: "I will build a full-stack website using React and Node.js with Nepali language support",
    rating: "5.0",
    reviews: 187,
    price: "8,000",
    unit: "/ Starting at",
  },
  {
    id: 3,
    emoji: "🎬",
    bg: "from-purple-100 to-violet-200",
    badge: null,
    seller: { initial: "P", name: "Priya Gurung", level: "🏅 Level 1 Seller", bg: "bg-purple-100 text-purple-800" },
    title: "I will create a professional promotional video for your Nepali restaurant or shop",
    rating: "4.7",
    reviews: 93,
    price: "3,500",
    unit: "/ Starting at",
  },
  {
    id: 4,
    emoji: "✍️",
    bg: "from-blue-100 to-sky-200",
    badge: "✨ New",
    seller: { initial: "B", name: "Binod Karki", level: "🌱 New Seller", bg: "bg-blue-100 text-blue-800" },
    title: "I will translate documents between Nepali and English with high accuracy",
    rating: "4.8",
    reviews: 42,
    price: "500",
    unit: "/ per page",
  },
];

export default function FeaturedGigs() {
  const [liked, setLiked] = useState<number[]>([]);

  const toggle = (id: number) =>
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section className="bg-amber-50/60 px-6 md:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-display text-4xl text-mountain-500">
              Featured <span className="text-crimson-500">Gigs</span>
            </h2>
            <p className="text-mountain-500/50 mt-2 text-sm">
              Hand-picked services from top-rated freelancers
            </p>
          </div>
          <button className="text-crimson-500 font-bold text-sm hover:underline cursor-pointer">
            See all gigs →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gigs.map((gig) => (
            <div
              key={gig.id}
              className="bg-white rounded-2xl border border-gold-100 overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10 transition-all duration-250"
            >
              {/* Thumbnail */}
              <div className={`relative h-44 bg-gradient-to-br ${gig.bg} flex items-center justify-center text-5xl`}>
                {gig.emoji}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                {gig.badge && (
                  <span className="absolute top-3 left-3 bg-crimson-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                    {gig.badge}
                  </span>
                )}
              </div>

              <div className="p-5">
                {/* Seller */}
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0 ${gig.seller.bg}`}>
                    {gig.seller.initial}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-mountain-500">{gig.seller.name}</div>
                    <div className="text-[11px] text-gold-500 font-bold">{gig.seller.level}</div>
                  </div>
                </div>

                <p className="font-semibold text-sm text-mountain-500 leading-snug mb-3 line-clamp-2">
                  {gig.title}
                </p>

                <div className="flex items-center gap-1.5 text-xs text-mountain-500/50 mb-4">
                  <span className="text-gold-400 tracking-tighter">★★★★★</span>
                  {gig.rating} ({gig.reviews} reviews)
                </div>

                <div className="flex items-center justify-between pt-3.5 border-t border-gold-100">
                  <div>
                    <span className="font-display text-xl text-crimson-500">Rs. {gig.price}</span>
                    <span className="text-[11px] text-mountain-500/40 font-semibold ml-1">{gig.unit}</span>
                  </div>
                  <button
                    onClick={() => toggle(gig.id)}
                    className="text-xl hover:scale-125 transition-transform cursor-pointer bg-transparent border-none"
                  >
                    {liked.includes(gig.id) ? "❤️" : "🤍"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
