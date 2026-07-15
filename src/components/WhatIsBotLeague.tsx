const PILLARS = [
  {
    n: "01",
    title: "Structured events",
    body: "From one-off events to a year-round competitive season.",
  },
  {
    n: "02",
    title: "Digital identity",
    body: "Your professional robotics legacy, tracked and verified.",
  },
  {
    n: "03",
    title: "National ranking",
    body: "Benchmark your skills against the best engineers in India.",
  },
  {
    n: "04",
    title: "Career pathway",
    body: "Turning arena victories into real-world industry opportunities.",
  },
];

export default function WhatIsBotLeague() {
  return (
    <section className="border-t border-arena-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="mb-14 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          What is BotLeague?
        </h2>

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {PILLARS.map((p) => (
            <div key={p.n}>
              <span className="font-display text-2xl font-bold text-arena-red">{p.n}.</span>
              <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-wide">
                {p.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm italic text-white/60">&ldquo;{p.body}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
