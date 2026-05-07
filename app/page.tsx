export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-sm font-medium border border-[#30363d]">
          For Restaurant Managers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Overpaying for Labor.<br />
          <span className="text-[#58a6ff]">Schedule Smarter.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Restaurant Labor Optimizer predicts your customer traffic and generates optimized staff schedules — so you always have the right people at the right time, without blowing your labor budget.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Start Optimizing — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No contracts. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "📈", title: "Traffic Forecasting", desc: "Time-series predictions based on your historical data" },
          { icon: "🗓️", title: "Auto Scheduling", desc: "Optimized shifts that match demand and cut excess hours" },
          { icon: "💰", title: "Cost Visibility", desc: "See projected labor costs before publishing schedules" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-4">Everything you need to run lean</p>
          <div className="text-5xl font-extrabold text-[#58a6ff] mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per location</div>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Unlimited schedule generation",
              "Traffic forecasting (90-day history)",
              "Employee availability management",
              "Labor cost reports & exports",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the traffic prediction work?",
              a: "We analyze your historical sales and customer count data using time-series models to forecast busy and slow periods by day and hour."
            },
            {
              q: "Can I manage multiple locations?",
              a: "Yes. Each location is billed at $19/mo and has its own data, schedules, and forecasts."
            },
            {
              q: "What if I want to cancel?",
              a: "Cancel anytime from your account dashboard. You keep access until the end of your billing period — no questions asked."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Restaurant Labor Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
