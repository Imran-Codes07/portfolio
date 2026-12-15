/* Small designed scenes that stand in for screenshots on the work list. */

const frame =
  "relative h-full w-full overflow-hidden bg-[#0b1d36] bg-[radial-gradient(120%_90%_at_85%_0%,rgba(0,85,255,0.45),transparent_60%),radial-gradient(80%_80%_at_0%_100%,rgba(102,178,255,0.18),transparent_60%)]";

export function PlacefyThumb() {
  return (
    <div className={frame}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(102,178,255,0.35),transparent_60%)]" />
      <div className="absolute top-4 left-1/2 h-[120%] w-[42%] -translate-x-1/2 rounded-[18px] border border-rule-strong bg-deep p-2.5 shadow-2xl">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-rule-strong" />
        <p className="mt-2.5 text-[9px] font-medium tracking-wide">Tonight in Nitra</p>
        {["Pub quiz · 20:00", "Jazz at Hangar", "Food festival"].map((t, i) => (
          <div key={t} className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white/[0.06] p-1.5 ring-1 ring-white/10">
            <span className={`h-5 w-5 shrink-0 rounded ${i === 0 ? "bg-signal" : i === 1 ? "bg-accent/60" : "bg-white/20"}`} />
            <span className="truncate text-[7px] text-ink-2">{t}</span>
          </div>
        ))}
        <div className="mt-2 rounded-md bg-signal py-1 text-center text-[7px] text-white">Reserve a table</div>
      </div>
    </div>
  );
}

export function UpdaterThumb() {
  return (
    <div className={`${frame} p-4`}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-tight">updater<span className="text-accent">.sk</span></span>
        <span className="rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[7px] text-accent">$0.026</span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        <div className="col-span-3 space-y-1.5">
          <div className="h-2 w-full rounded bg-ink/80" />
          <div className="h-2 w-4/5 rounded bg-ink/80" />
          <div className="mt-2 h-1 w-full rounded bg-ink-3/60" />
          <div className="h-1 w-full rounded bg-ink-3/60" />
          <div className="h-1 w-3/4 rounded bg-ink-3/60" />
          <div className="mt-2 inline-block rounded bg-live/20 px-1 font-mono text-[6px] text-live">draft → review</div>
        </div>
        <div className="col-span-2 aspect-[4/5] rounded bg-gradient-to-br from-signal/70 to-accent/30" />
      </div>
    </div>
  );
}

export function AutoSenseThumb() {
  return (
    <div className={`${frame} grid place-items-center`}>
      <svg viewBox="0 0 120 70" className="w-3/4">
        <path d="M15 60 A45 45 0 0 1 105 60" fill="none" stroke="rgba(238,243,251,0.15)" strokeWidth="6" strokeLinecap="round" />
        <path d="M15 60 A45 45 0 0 1 88 26" fill="none" stroke="#66b2ff" strokeWidth="6" strokeLinecap="round" />
        <line x1="60" y1="60" x2="86" y2="30" stroke="#eef3fb" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="60" r="4" fill="#eef3fb" />
      </svg>
      <div className="absolute bottom-3 left-3 rounded bg-deep px-1.5 py-1 font-mono text-[8px] text-build ring-1 ring-rule">DTC P0301</div>
      <div className="absolute right-3 bottom-3 flex overflow-hidden rounded text-[8px] ring-1 ring-rule">
        <span className="bg-ink px-1.5 py-0.5 text-paper">EN</span>
        <span className="px-1.5 py-0.5 text-ink-2">اردو</span>
      </div>
    </div>
  );
}

export function QuantThumb() {
  const v = [
    [2, 2, 3, 4], [1, 2, 2, 3], [2, 3, 3, 5], [1, 1, 2, 2], [3, 3, 4, 5],
    [2, 3, 4, 5], [1, 2, 3, 3], [2, 2, 4, 5], [3, 4, 5, 5], [2, 3, 3, 4],
  ];
  return (
    <div className={`${frame} p-3.5`}>
      <p className="font-mono text-[7px] text-ink-3">attack success · 10 languages × bit-width</p>
      <div className="mt-2 grid grid-cols-10 gap-[3px]">
        {v[0].map((_, r) =>
          v.map((col, c) => (
            <span key={`${r}-${c}`} className="aspect-square rounded-[2px] bg-accent" style={{ opacity: 0.12 + col[r] * 0.17 }} />
          )),
        )}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[6px] text-ink-3">
        <span>fp16</span>
        <span>4-bit</span>
      </div>
    </div>
  );
}

export function KombatThumb() {
  return (
    <div className={`${frame} p-3.5`}>
      <div className="flex items-center gap-2">
        <div className="h-2 flex-1 overflow-hidden rounded-sm bg-white/10"><div className="h-full w-[78%] bg-accent" /></div>
        <span className="font-mono text-[8px] text-ink-2">KO</span>
        <div className="h-2 flex-1 overflow-hidden rounded-sm bg-white/10"><div className="ml-auto h-full w-[31%] bg-build" /></div>
      </div>
      <div className="mt-5 flex items-end justify-between px-4">
        <div className="grid grid-cols-3 gap-[2px]">
          {[0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1].map((x, i) => (
            <span key={i} className={`h-2.5 w-2.5 ${x ? "bg-accent" : "bg-transparent"}`} />
          ))}
        </div>
        <span className="rounded bg-signal px-1.5 py-0.5 font-mono text-[8px] text-white">TOP 4</span>
        <div className="grid grid-cols-3 gap-[2px]">
          {[0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1].map((x, i) => (
            <span key={i} className={`h-2.5 w-2.5 ${x ? "bg-build/80" : "bg-transparent"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
