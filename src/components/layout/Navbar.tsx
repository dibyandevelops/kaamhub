"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3 transition-all duration-300 ${
        scrolled
          ? "bg-snow/95 backdrop-blur-md border-b border-gold-100 shadow-sm"
          : "bg-snow/80 backdrop-blur-sm"
      }`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 no-underline">
        <div className="w-9 h-9 bg-crimson-500 rounded-xl flex items-center justify-center text-lg shadow-crimson">
          🏔️
        </div>
        <span className="font-display text-2xl text-crimson-500 leading-none">
          Kaam<span className="text-gold-500">Hub</span>
        </span>
      </Link>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {["Explore", "Categories", "Top Sellers", "Post a Job"].map((item) => (
          <li key={item}>
            <Link
              href="#"
              className="text-mountain-500 font-semibold text-sm no-underline hover:text-crimson-500 transition-colors"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="hidden sm:block px-5 py-2 rounded-lg border-2 border-crimson-500 text-crimson-500 font-bold text-sm bg-transparent hover:bg-crimson-500 hover:text-white transition-all cursor-pointer">
          Log In
        </button>
        <button className="px-5 py-2 rounded-lg bg-crimson-500 text-white border-2 border-crimson-500 font-bold text-sm hover:bg-crimson-700 transition-all shadow-crimson cursor-pointer">
          Join Free
        </button>
      </div>
    </nav>
  );
}
