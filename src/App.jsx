export default function TradingClassWebsite() {
  const steps = [
    {
      number: "01",
      title: "Speed & Market Reading",
      description:
        "Understand how to read fast-moving markets in real time, interpret volume shifts, and spot volatility bursts in the first seconds.",
    },
    {
      number: "02",
      title: "Scalp Execution",
      description:
        "Learn how to enter and exit trades quickly with precision, use controlled DCA when needed, and capitalize on moves lasting 15 seconds to 1 minute and 30 seconds.",
    },
    {
      number: "03",
      title: "High-Frequency Consistency",
      description:
        "Build a repeatable system focused on multiple trades per day, managing volatility, and keeping risk structured even in fast conditions.",
    },
  ];

  const features = [
    "3 recorded class modules",
    "Scalping strategy (15s – 1m30 trades)",
    "Multiple trades per day framework",
    "DCA (Dollar Cost Averaging) for scalping",
    "Reading volume & liquidity shifts",
    "Understanding volatility spikes",
    "Risk management for fast trades",
    "Watch anytime at your own pace",
  ];

  const testimonials = [
    {
      name: "Daniel",
      text: "I used to believe the whole ‘one trade per day’ advice, but it kept me stuck. With this system, I’m in and out of the market multiple times a day and have already secured multiple payouts.",
    },
    {
      name: "Marcus",
      text: "What changed for me wasn’t just taking more trades — it was understanding timing. Once I learned how to read volume and volatility, consistency came and I started hitting payouts.",
    },
    {
      name: "Lucas",
      text: "This isn’t about forcing trades, it’s about having more opportunities. Some days I take several clean scalps and end the day green — I’ve been able to stack multiple payouts doing this.",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_35%)]" />
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
                High-Frequency Scalping Class
              </div>
              <h1 className="max-w-xl text-4xl font-semibold leading-tight md:text-6xl">
                Learn to take <span className="text-white/70">multiple trades per day</span> with a fast scalping system.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
                A recorded class focused on high-speed trading — where trades last from 15 seconds to 1 minute and 30 seconds — while mastering DCA, volatility, and volume to improve precision and consistency.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#pricing"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-medium text-black shadow-lg transition hover:scale-[1.02]"
                >
                  Get Instant Access
                </a>
                <a
                  href="#steps"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  See the Strategy
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
                <span>Scalp trading</span>
                <span>Multiple trades daily</span>
                <span>15s – 1m30 setups</span>
              </div>
            </div>

            <div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/50">Program</p>
                      <h2 className="text-2xl font-semibold">Scalping Mastery (3 Steps)</h2>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70">
                      Self-Paced
                    </div>
                  </div>

                  <div className="space-y-4">
                    {steps.map((step) => (
                      <div
                        key={step.number}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <div className="mb-2 text-sm text-white/40">Step {step.number}</div>
                        <div className="text-lg font-medium">{step.title}</div>
                        <p className="mt-2 text-sm leading-6 text-white/65">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="steps" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Fast trades. Clear system. Daily opportunities.</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">
            This class breaks down scalping into a simple 3-step process so you can consistently find and execute multiple trades per day without hesitation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl"
            >
              <div className="text-sm text-white/40">{step.number}</div>
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 leading-7 text-white/65">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEW SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">What you will master</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">DCA, Volatility & Volume</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">
            This strategy goes beyond just entries. You will understand how to manage positions, react to market speed, and use real data from the chart to make fast decisions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">DCA (Position Building)</h3>
            <p className="mt-4 text-white/65">
              Learn when and how to scale into trades without overexposing yourself, using controlled entries instead of guessing bottoms or tops.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">Volatility</h3>
            <p className="mt-4 text-white/65">
              Understand how price moves during high-speed conditions and how to take advantage of sudden spikes and momentum shifts.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">Volume</h3>
            <p className="mt-4 text-white/65">
              Read volume in real time to confirm entries, avoid fake moves, and improve your timing on every trade.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">What you get</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Built for fast-paced traders</h2>
            <p className="mt-5 text-lg leading-8 text-white/65">
              Everything is focused on helping you execute quickly, stay disciplined, and take advantage of multiple setups throughout the day.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-neutral-900 p-5 text-white/80"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">My Results</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">March Trading Performance</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">
            Real account. Real trades. This is exactly how the system performs when executed with discipline.
          </p>
        </div>

        <div className="mt-12 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl">
          <div className="rounded-[1.5rem] border border-emerald-400/20 bg-neutral-950 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-emerald-400/80">Real account results</p>
                <h3 className="mt-2 text-2xl font-semibold md:text-3xl">March 2026 Performance</h3>
                <p className="mt-2 text-white/60">This section is showing your results as a styled proof block in the preview.</p>
              </div>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-right">
                <div className="text-sm text-white/50">Monthly P/L</div>
                <div className="text-3xl font-bold text-emerald-400">$17,007.90</div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-sm text-white/50">Trading style</div>
                <div className="mt-2 text-xl font-semibold">Multiple scalps per day</div>
                <p className="mt-2 text-sm leading-6 text-white/60">Fast executions focused on short-duration moves and repeated opportunities.</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-sm text-white/50">Edge</div>
                <div className="mt-2 text-xl font-semibold">75%+ win rate approach</div>
                <p className="mt-2 text-sm leading-6 text-white/60">Built around volume, volatility, DCA management, and disciplined execution.</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-sm text-white/50">Outcome</div>
                <div className="mt-2 text-xl font-semibold">Consistent green days</div>
                <p className="mt-2 text-sm leading-6 text-white/60">Designed to create more quality opportunities across the session instead of relying on one trade.</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-5 text-center text-white/50">
              Your screenshot can be added here later when the real site is published.
            </div>
          </div>
          <div className="mt-4 text-center text-sm text-white/60">
            My actual March results — multiple trades per day with consistent green days
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">Consistency Edge</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Why this approach can keep you green more often</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">
            By taking multiple high-quality trades per day and aiming for a strong win rate (often 70–75%+ when executed correctly), you create more opportunities for positive outcomes to compound across the session. Combined with controlled risk and disciplined execution, this increases the probability of finishing days green more consistently.
          </p>
          <p className="mt-4 text-sm text-white/45">
            Note: Results depend on execution, risk management, and market conditions. This is not a guarantee of profits.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">Testimonials</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">What traders are saying</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8"
            >
              <p className="leading-7 text-white/70">“{item.text}”</p>
              <div className="mt-6 text-sm font-medium text-white/90">{item.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-8 md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">Offer</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Start scalping with a real system</h2>
              <p className="mt-5 text-lg leading-8 text-white/65">
                Get instant access to the full strategy and start applying it immediately in your trading sessions.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-neutral-950 p-8 text-center shadow-2xl">
              <div className="text-sm text-white/45">One-time payment</div>
              <div className="mt-3 text-5xl font-semibold">$97</div>
              <p className="mt-3 text-sm text-white/55">Replace with your real price</p>
              <a
                href="#"
                className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-medium text-black transition hover:scale-[1.02]"
              >
                Enroll Now
              </a>
              <p className="mt-4 text-sm text-white/45">Instant access after payment</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
