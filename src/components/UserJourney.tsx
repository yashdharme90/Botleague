import { Wrench, Landmark, Trophy, Users } from "lucide-react";
import type { JourneyStep } from "../types";

const STEPS: (JourneyStep & { desc: string })[] = [
  { step: 1, title: "Build your team", icon: "build", desc: "Register your crew and lock in your discipline." },
  { step: 2, title: "Compete across India", icon: "compete", desc: "Enter regional arenas from Mumbai to Bengaluru." },
  { step: 3, title: "Earn national ranking & value", icon: "rank", desc: "Every win moves you up the leaderboard." },
  { step: 4, title: "Join the league", icon: "join", desc: "Get scouted for pro teams and industry roles." },
];

const ICONS = { build: Wrench, compete: Landmark, rank: Trophy, join: Users };

export default function UserJourney() {
  return (
    <section id="community" className="border-t border-arena-border">
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-arena-red">
          User journey
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Your path to the league
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/50">
          Four stages stand between a first-time builder and a ranked national competitor.
        </p>

        <div className="mt-16 grid grid-cols-2 gap-y-12 sm:grid-cols-4 sm:gap-y-0">
          {STEPS.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <div key={s.step} className="relative flex flex-col items-center px-4">
                {i < STEPS.length - 1 && (
                  <div className="absolute left-1/2 top-11 hidden h-[2px] w-full bg-arena-blue sm:block" />
                )}
                <div className="relative grid h-24 w-24 place-items-center rounded-full border-2 border-arena-blue bg-arena-panel">
                  <Icon size={32} strokeWidth={1.75} />
                </div>
                <p className="mt-4 font-display text-xs font-bold uppercase tracking-widest text-arena-red">
                  Step {s.step}
                </p>
                <p className="mt-1 font-display text-sm font-bold uppercase leading-tight">
                  {s.title}
                </p>
                <p className="mt-2 max-w-[10rem] text-xs text-white/50">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
