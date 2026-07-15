import { useState } from "react";
import { liveBracket, upcomingEvents, pastResults } from "../data/content";

export default function EventsSection() {
  const [registered, setRegistered] = useState<Set<string>>(new Set());

  const handleRegister = (id: string) => {
    setRegistered((prev) => new Set(prev).add(id));
  };

  return (
    <section id="events" className="relative overflow-hidden border-t border-arena-border">
      <div className="absolute inset-0 bg-gradient-to-b from-arena-red/5 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="mb-10 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Competitions &amp; events
        </h2>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Live bracket */}
          <div id="live">
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-arena-red">
              Live now
            </p>
            <div className="rounded-xl border border-arena-border bg-arena-panel p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold">Bengaluru Regionals</h3>
                  <p className="text-xs text-white/40">Robo War · Quarterfinals</p>
                </div>
                <span className="rounded-full bg-arena-red px-3 py-1 text-xs font-bold">Ongoing</span>
              </div>

              <div className="space-y-3">
                {liveBracket.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-md border-l-2 border-arena-red bg-black/40 px-3 py-2 text-sm"
                  >
                    <span>{m.teamA}</span>
                    <span className="text-white/30">vs</span>
                    <span>{m.teamB}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming */}
          <div>
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-widest">
              Upcoming
            </p>
            <div className="space-y-5">
              {upcomingEvents.map((ev) => (
                <div key={ev.id} className="rounded-xl border border-arena-border bg-arena-panel p-5">
                  <h3 className="font-display text-lg font-bold">Event in {ev.city}</h3>
                  <div className="mt-3 flex gap-8 text-sm">
                    <div>
                      <p className="text-white/40">Date</p>
                      <p>{ev.date}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Location</p>
                      <p>{ev.location}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Category</p>
                      <p>{ev.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRegister(ev.id)}
                    disabled={registered.has(ev.id)}
                    className="mt-5 w-full rounded-md bg-arena-red py-2.5 font-display font-bold uppercase tracking-wide transition-colors hover:bg-arena-redDim disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40"
                  >
                    {registered.has(ev.id) ? "Registered" : "Register"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Past results */}
          <div>
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-widest">
              Past results
            </p>
            <div className="rounded-xl border border-arena-border bg-arena-panel p-5">
              <ul className="divide-y divide-arena-border">
                {pastResults.map((r) => (
                  <li key={r.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-display text-lg font-bold">{r.name}</p>
                    <p className="text-sm text-white/40">{r.subtitle}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
