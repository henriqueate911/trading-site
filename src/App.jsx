export default function TradingClassWebsite() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-5 py-16 text-center">
        <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
          A scalping strategy built for <span className="text-emerald-400">consistent green days</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
          Designed for high-volatility markets where speed and positioning matter. This approach focuses on
          stacking multiple scalps per session while using structured DCA to stay in control and reduce
          downside.
        </p>

        <div className="mt-6 flex flex-col items-center gap-4">
          <p className="text-sm text-emerald-400 font-medium">
            Not based on predictions. Based on positioning.
          </p>

          <a
            href="#"
            className="mt-4 inline-flex items-center justify-center rounded-2xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.03]"
          >
            Start Now
          </a>

          
        </div>
      </section>

      {/* WHY IT WORKS */}
      <section className="mx-auto max-w-4xl px-5 py-12 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">Why this works</h2>

        <div className="mt-8 grid gap-4">
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-6 py-4 text-lg font-semibold tracking-tight text-emerald-300 md:text-xl">
            Thrives in volatility
          </div>

          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-6 py-4 text-lg font-semibold tracking-tight text-emerald-300 md:text-xl">
            Multiple scalps per day
          </div>

          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-6 py-4 text-lg font-semibold tracking-tight text-emerald-300 md:text-xl">
            Structured DCA control
          </div>

          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-6 py-4 text-lg font-semibold tracking-tight text-emerald-300 md:text-xl">
            Built for consistency
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="rounded-2xl border border-emerald-400/20 bg-neutral-900 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-end">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">March 2026 Performance</h2>
              <p className="mt-3 text-sm text-white/65">
                This is what consistent execution looks like in real market conditions — not one trade, but
                repeated high-probability scalps.
              </p>
            </div>

            <div className="rounded-xl bg-emerald-400/10 px-4 py-3 border border-emerald-400/20">
              <div className="text-xs text-white/50">Monthly P/L</div>
              <div className="text-2xl font-bold text-emerald-400">$17,160.59</div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <img
              src="/results1.png"
              className="w-full rounded-xl border border-white/10"
            />

            <img
              src="/results2.png"
              className="w-full rounded-xl border border-white/10"
            />
          </div>

          <p className="mt-4 text-center text-sm text-white/50">
            Most traders look for perfect entries. This system builds consistency through controlled execution.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">
          Built for traders who want consistency, not luck
        </h2>

        <a
          href="#"
          className="mt-8 inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-black hover:scale-[1.02] transition"
        >
          Access Strategy
        </a>
      </section>

      {/* WHY SHARE THIS */}
      <section className="mx-auto max-w-4xl px-5 pb-20 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Why share this if it already works?
        </h2>

        <p className="mt-6 text-sm md:text-base text-white/65 leading-7">
          I wasn’t always profitable. I’ve been in debt, blown hundreds of live and prop accounts, and failed more challenges than I can count.
        </p>

        <p className="mt-4 text-sm md:text-base text-white/65 leading-7">
          What changed was developing an edge through price action and short-duration scalping — targeting 10–15 point moves with precision instead of chasing big trades.
        </p>

        <p className="mt-4 text-sm md:text-base text-white/65 leading-7">
          After I started seeing consistency, I shared results online and received 200+ messages from people asking me to teach them.
        </p>

        <p className="mt-4 text-sm md:text-base text-white/65 leading-7">
          That’s why I decided to put everything into a simple method — something scalable, low-risk for me, and accessible to anyone serious about learning.
        </p>

        <p className="mt-4 text-sm md:text-base text-white/65 leading-7">
          It’s priced low on purpose. The goal isn’t exclusivity — it’s reach.
        </p>

        {/* OPTIONAL IMAGE */}
        <div className="mt-8">
          <img
            src="/messages.png"
            alt="Proof or messages screenshot"
            className="mx-auto w-full max-w-md rounded-xl border border-white/10"
          />
        </div>
      </section>
    </div>
  );
}
