import { useEffect, useState } from "react";

export default function TradingClassWebsite() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    const syncPage = () => {
      const hash = window.location.hash.replace("#", "");
      setPage(hash === "pricing" ? "pricing" : "home");
    };

    syncPage();
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  if (page === "pricing") {
    return (
      <div className="min-h-screen bg-neutral-950 px-5 py-16 text-white">
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full border border-emerald-400/20 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-emerald-300">
            Private Access
          </div>
          <h1 className="mt-8 text-4xl font-semibold md:text-6xl">Access the strategy</h1>
        </section>

        <section className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-neutral-900 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
            <h2 className="text-2xl font-semibold">Standard</h2>
            <div className="mt-4 text-5xl font-bold text-emerald-400">$97</div>
            <div className="mt-6 space-y-3 text-sm text-white/70">
              <div>Everything included</div>
              <div>Full strategy access</div>
              <div>Scalping framework</div>
              <div>DCA + volatility system</div>
              <div>Instant access</div>
            </div>
            <a
              href="#"
              className="mt-8 inline-flex w-full justify-center rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-black transition hover:scale-[1.03]"
            >
              Get Access
            </a>
          </div>

          <div className="rounded-2xl border border-emerald-400/20 bg-[linear-gradient(180deg,rgba(16,185,129,0.10),rgba(255,255,255,0.03))] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <div className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-emerald-300">
              Premium
            </div>
            <h2 className="mt-4 text-2xl font-semibold">Premium</h2>
            <div className="mt-4 text-5xl font-bold text-emerald-400">$105</div>
            <div className="mt-6 space-y-3 text-sm text-white/70">
              <div>Everything included</div>
              <div>Full strategy access</div>
              <div>Scalping framework</div>
              <div>DCA + volatility system</div>
              <div>Video on maximizing prop accounts</div>
              <div>How to trade for the highest payout possible</div>
              <div>Instant access</div>
            </div>
            <a
              href="#"
              className="mt-8 inline-flex w-full justify-center rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:scale-[1.03]"
            >
              Choose Premium
            </a>
          </div>
        </section>

        <section className="mx-auto mt-12 text-center">
          <button
            onClick={() => {
              window.location.hash = "";
            }}
            className="text-white/50 transition hover:text-white/80"
          >
            Back
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto max-w-5xl px-5 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-white/[0.03] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-emerald-300/90 shadow-[0_0_40px_rgba(16,185,129,0.08)]">
            Private Edge
          </div>

          <h1 className="mt-8 text-4xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
            A scalping strategy built for{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
              consistent green days
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            Designed for high-volatility markets where speed, positioning, and execution separate real traders from everyone else.
          </p>

          <div className="mt-8 flex flex-col items-center gap-5">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald-300/90">
              Not based on predictions. Based on positioning.
            </p>

            <a
              href="#pricing"
              className="mt-2 inline-flex items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-black shadow-[0_12px_40px_rgba(16,185,129,0.25)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_18px_60px_rgba(16,185,129,0.35)]"
            >
              Start Now
            </a>

            <div className="mt-8 w-full max-w-3xl">
              <video
                src="/promo.mp4"
                controls
                className="w-full rounded-2xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Why this works</h2>
        <div className="mt-10 grid gap-4">
          <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-b from-emerald-400/12 to-emerald-400/5 px-6 py-5 text-lg font-semibold tracking-tight text-emerald-200 shadow-[0_0_30px_rgba(16,185,129,0.06)] md:text-xl">
            Thrives in volatility
          </div>
          <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-b from-emerald-400/12 to-emerald-400/5 px-6 py-5 text-lg font-semibold tracking-tight text-emerald-200 shadow-[0_0_30px_rgba(16,185,129,0.06)] md:text-xl">
            Multiple scalps per day
          </div>
          <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-b from-emerald-400/12 to-emerald-400/5 px-6 py-5 text-lg font-semibold tracking-tight text-emerald-200 shadow-[0_0_30px_rgba(16,185,129,0.06)] md:text-xl">
            Structured DCA control
          </div>
          <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-b from-emerald-400/12 to-emerald-400/5 px-6 py-5 text-lg font-semibold tracking-tight text-emerald-200 shadow-[0_0_30px_rgba(16,185,129,0.06)] md:text-xl">
            Built for consistency
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="rounded-[2rem] border border-emerald-400/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.28em] text-emerald-300/80">Verified Performance</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">March 2026 Performance</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
                Consistency built through repeated high-probability scalps, not one oversized trade.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/8 px-5 py-4 text-right shadow-[0_0_35px_rgba(16,185,129,0.08)]">
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">Monthly P/L</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-emerald-300">$17,160.59</div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <img
              src="/results1.png"
              alt="Trading results screenshot 1"
              className="w-full rounded-2xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            />
            <img
              src="/results2.png"
              alt="Trading results screenshot 2"
              className="w-full rounded-2xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            />
          </div>

          <p className="mt-5 text-center text-sm text-white/45">
            Most traders look for perfect entries. This system builds consistency through controlled execution.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-10 shadow-[0_24px_70px_rgba(0,0,0,0.35)] md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Built for traders who want consistency, not luck
          </h2>
          <a
            href="#pricing"
            className="mt-8 inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white px-7 py-4 text-sm font-semibold text-black transition duration-300 hover:scale-[1.02]"
          >
            Access Strategy
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-20 text-center">
        <h2 className="text-2xl font-semibold md:text-3xl">Why share this if it already works?</h2>
        <p className="mt-6 text-sm leading-7 text-white/65 md:text-base">
          I wasn’t always profitable. I’ve been in debt, blown hundreds of live and prop accounts, and failed more challenges than I can count.
        </p>
        <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
          What changed was developing an edge through price action and short-duration scalping — targeting 10–15 point moves with precision instead of chasing big trades.
        </p>
        <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
          After I started seeing consistency, I shared results online and received 200+ messages from people asking me to teach them.
        </p>
        <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
          That’s why I decided to put everything into a simple method — something scalable, low-risk for me, and accessible to anyone serious about learning.
        </p>
        <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
          It’s priced low on purpose. The goal isn’t exclusivity — it’s reach.
        </p>
        <div className="mt-8">
          <img
            src="/your-image.png"
            alt="Proof or messages screenshot"
            className="mx-auto w-full max-w-md rounded-xl border border-white/10"
          />
        </div>
      </section>
    </div>
  );
}
