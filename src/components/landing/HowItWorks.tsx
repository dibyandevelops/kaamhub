const steps = [
  {
    num: "१",
    icon: "🔍",
    title: "Find a Service",
    desc: "Browse thousands of services from verified Nepali freelancers. Filter by category, budget, delivery time, and location.",
  },
  {
    num: "२",
    icon: "🤝",
    title: "Hire & Collaborate",
    desc: "Message freelancers, share project details, and place an order. Your payment is held safely until the work is done.",
  },
  {
    num: "३",
    icon: "✅",
    title: "Pay Securely",
    desc: "Receive your deliverables and release payment. Pay via eSewa, Khalti, bank transfer, or card — all in NPR.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-6 md:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl text-mountain-500">
            How <span className="text-crimson-500">KaamHub</span> Works
          </h2>
          <p className="text-mountain-500/50 mt-2 text-sm">Simple. Secure. Made for Nepal.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map(({ num, icon, title, desc }) => (
            <div
              key={num}
              className="relative bg-white border border-gold-100 rounded-3xl p-10 text-center"
            >
              {/* Step number bubble */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-crimson-500 text-white flex items-center justify-center font-display text-lg shadow-crimson">
                {num}
              </div>

              <div className="text-5xl mb-4 mt-2">{icon}</div>
              <h3 className="font-display text-2xl text-mountain-500 mb-3">{title}</h3>
              <p className="text-sm text-mountain-500/60 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
