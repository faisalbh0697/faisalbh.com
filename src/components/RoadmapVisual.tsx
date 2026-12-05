export function RoadmapVisual() {
  const stages = [
    { step: "01", label: "Traffic", metric: "+38% visits", tone: "bg-sky-100 text-sky-800" },
    { step: "02", label: "Convert", metric: "3.2% CR", tone: "bg-emerald-100 text-emerald-800" },
    { step: "03", label: "Retain", metric: "2.4x LTV", tone: "bg-amber-100 text-amber-900" },
    { step: "04", label: "Scale", metric: "$84k / mo", tone: "bg-teal-100 text-teal-800" },
  ] as const;

  return (
    <figure
      className="relative mx-auto mt-8 w-full max-w-[640px] animate-rise-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-media"
      aria-label="Ecommerce Growth Roadmap preview"
    >
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <p className="text-xs font-semibold tracking-wide text-slate-500 sm:text-sm">
          Ecommerce Growth Roadmap · 2026
        </p>
      </div>

      <div className="relative px-4 py-5 sm:px-6 sm:py-7">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-mute">
              90-day growth path
            </p>
            <p className="mt-1 text-lg font-extrabold text-brand-ink sm:text-xl">
              From traffic → revenue
            </p>
          </div>
          <div className="rounded-lg bg-brand-ink px-3 py-1.5 text-xs font-bold text-white sm:text-sm">
            FREE GUIDE
          </div>
        </div>

        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stages.map((stage) => (
            <li
              key={stage.step}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-3"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Step {stage.step}
              </p>
              <p className="mt-1 text-sm font-extrabold text-brand-ink">
                {stage.label}
              </p>
              <p
                className={`mt-2 inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold ${stage.tone}`}
              >
                {stage.metric}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
          <div className="grid grid-cols-4 bg-slate-100 text-[10px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
            <span className="px-2 py-2 sm:px-3">Channel</span>
            <span className="px-2 py-2 sm:px-3">Visitors</span>
            <span className="px-2 py-2 sm:px-3">Orders</span>
            <span className="px-2 py-2 text-emerald-700 sm:px-3">Revenue</span>
          </div>
          {[
            ["Organic SEO", "12,480", "412", "$48,920"],
            ["Email / SMS", "6,210", "291", "$31,440"],
            ["Paid Social", "9,870", "188", "$22,180"],
          ].map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-4 border-t border-slate-100 text-[11px] text-slate-700 sm:text-sm"
            >
              <span className="px-2 py-2.5 font-semibold sm:px-3">{row[0]}</span>
              <span className="px-2 py-2.5 sm:px-3">{row[1]}</span>
              <span className="px-2 py-2.5 sm:px-3">{row[2]}</span>
              <span className="bg-emerald-50 px-2 py-2.5 font-bold text-emerald-700 sm:px-3">
                {row[3]}
              </span>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute -right-6 top-16 rotate-[-8deg] rounded-md bg-brand-red px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg sm:text-xs">
          Clear path. No guesswork.
        </div>
      </div>

      <figcaption className="sr-only">
        Preview of the free Ecommerce Growth Roadmap covering traffic,
        conversion, retention, and scale.
      </figcaption>
    </figure>
  );
}
