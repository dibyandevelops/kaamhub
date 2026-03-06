import Link from "next/link";

const links = {
  "For Clients": ["How to Hire", "Browse Services", "Post a Job", "Enterprise"],
  "For Sellers": ["Become a Seller", "Seller Handbook", "Community Forum", "Earn More"],
  Company: ["About Us", "Careers", "Press", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-mountain-500 text-white/80 pt-14 pb-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-crimson-500 rounded-xl flex items-center justify-center text-lg">
                🏔️
              </div>
              <span className="font-display text-2xl text-white leading-none">
                Kaam<span className="text-gold-500">Hub</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              Nepal&apos;s trusted freelance marketplace. Connecting talented Nepali
              professionals with clients across the country and beyond.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5 list-none">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/50 no-underline hover:text-gold-500 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/35">
          <span>
            © 2025 KaamHub Pvt. Ltd. · Kathmandu, Nepal 🇳🇵
          </span>
          <span className="flex gap-6">
            {["Privacy", "Terms", "Help Center"].map((item) => (
              <Link
                key={item}
                href="#"
                className="no-underline hover:text-white/60 transition-colors"
              >
                {item}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
