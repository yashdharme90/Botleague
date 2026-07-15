import { Medal, Gavel, Briefcase, Zap, Shield } from "lucide-react";
import { leaderboard } from "../data/content";

const REASONS = [
  {
    icon: Medal,
    title: "National recognition",
    body: "Benchmark your skills on India's official robotics leaderboard.",
  },
  {
    icon: Gavel,
    title: "Fair judging",
    body: "Compete with confidence under standardized, expert-led evaluation.",
  },
  {
    icon: Briefcase,
    title: "Career ops",
    body: "Bridge the gap between arena victories and top-tier tech placements.",
  },
  {
    icon: Zap,
    title: "High-energy ecosystem",
    body: "Join a nationwide community of elite innovators and robotics athletes.",
  },
];

const badgeColor = { gold: "text-arena-amber", blue: "text-arena-blue", pink: "text-arena-pink" } as const;

export default function WhyRegister() {
  const [leader, ...rest] = leaderboard;

  return (
    <section id="ranks" className="border-t border-arena-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-arena-red">
            Why register?
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
            The league advantage
          </h2>

          <ul className="mt-10 space-y-8">
            {REASONS.map((r) => (
              <li key={r.title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-arena-red/10 text-arena-red">
                  <r.icon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase">{r.title}</h3>
                  <p className="mt-1 text-sm italic text-white/60">&ldquo;{r.body}&rdquo;</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-arena-blue/40 bg-arena-panel bg-circuit bg-[length:16px_16px] p-6">
          <p className="font-display text-lg font-bold uppercase tracking-widest">Leaderboard</p>

          <div className="mt-6 flex flex-col items-center">
            <span className="grid h-16 w-16 place-items-center rounded-xl border-2 border-arena-amber bg-arena-amber/10 text-arena-amber">
              <Shield size={28} />
            </span>
            <p className="mt-2 text-xs text-white/50">#{leader.rank} · {leader.name}</p>
            <p className="font-mono text-3xl font-bold text-arena-amber">
              {leader.score.toLocaleString("en-IN")}
            </p>
          </div>

          <ul className="mt-6 space-y-2">
            {rest.map((row) => (
              <li
                key={row.rank}
                className="flex items-center justify-between rounded-md border border-white/10 bg-black/40 px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-white/40">
                    {String(row.rank).padStart(2, "0")}
                  </span>
                  <span>{row.name}</span>
                </span>
                <span className="flex items-center gap-2 font-mono">
                  {row.score.toLocaleString("en-IN")}
                  <Shield size={14} className={badgeColor[row.badge]} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
