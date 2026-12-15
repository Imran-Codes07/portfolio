const ITEMS = [
  "Claude API",
  "Flutter",
  "Supabase",
  "n8n",
  "PyTorch",
  "FastAPI",
  "Docker",
  "MLflow",
  "Next.js",
  "Gemini",
  "Hugging Face",
  "LoRA",
  "Llama Guard",
  "Stripe",
  "GitHub Actions",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section aria-label="Tools I work with" className="border-y border-rule bg-paper">
      <div className="flex items-stretch">
        <p className="label hidden shrink-0 items-center border-r border-rule px-[var(--gutter)] text-ink-3 md:flex">
          Works with
        </p>
        <div className="marquee-host relative flex-1 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <ul className="marquee" style={{ ["--marquee-speed" as string]: "45s" }}>
            {row.map((t, i) => (
              <li key={i} aria-hidden={i >= ITEMS.length} className="flex shrink-0 items-center gap-6 pr-6 text-[15px] text-ink-2">
                <span>{t}</span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-signal" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
