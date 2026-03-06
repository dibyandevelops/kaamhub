"use client";

import { useState } from "react";

const popular = [
  "Logo Design",
  "Web Dev",
  "Video Editing",
  "Translation (Nepali)",
  "Social Media",
  "SEO",
];

export default function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <section className="bg-white border-y border-gold-100 px-6 md:px-12 py-10">
      <div className="max-w-3xl mx-auto">
        {/* Search input */}
        <div className="flex rounded-2xl border-2 border-crimson-100 overflow-hidden shadow-lg focus-within:border-crimson-500 transition-colors bg-white">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for logo design, web development, content writing…"
            className="flex-1 px-6 py-4 text-base font-sans text-mountain-500 bg-transparent outline-none placeholder:text-mountain-500/30"
          />
          <button className="m-1.5 px-7 py-2.5 bg-crimson-500 text-white font-extrabold rounded-xl hover:bg-crimson-700 transition-colors text-sm cursor-pointer shrink-0">
            🔍 Search
          </button>
        </div>

        {/* Popular tags */}
        <div className="flex flex-wrap items-center gap-2.5 mt-4 text-sm">
          <span className="font-bold text-mountain-500 shrink-0">Popular:</span>
          {popular.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3.5 py-1 rounded-full bg-snow border border-gold-100 text-mountain-500/70 font-semibold text-xs hover:border-crimson-500 hover:text-crimson-500 hover:bg-crimson-50 transition-all cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
