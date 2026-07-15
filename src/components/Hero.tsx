import { Radio } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1600&q=80"
          alt=""
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-arena-bg via-arena-bg/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-arena-bg via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-end">
          <a
            href="#live"
            className="inline-flex items-center gap-2 rounded-full border border-arena-red/40 bg-arena-red/10 px-4 py-2 text-xs font-semibold text-arena-red"
          >
            <Radio size={14} className="animate-pulse" />
            LIVE: Episode 14 · Bengaluru Regionals
            <span className="underline underline-offset-2">Watch live</span>
          </a>
        </div>

        <div className="max-w-2xl">
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            India&apos;s Ultimate
            <br />
            Robotics Arena
          </h1>
          <p className="mt-6 max-w-md text-base text-white/70 sm:text-lg">
            Build. Compete. Rank. The national ecosystem for robotics arenas —
            where student engineers become ranked competitors.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-md bg-arena-red px-6 py-3 font-display font-bold uppercase tracking-wide transition-colors hover:bg-arena-redDim">
              Create account
            </button>
            <button className="rounded-md border border-white/40 px-6 py-3 font-display font-bold uppercase tracking-wide transition-colors hover:border-white hover:bg-white/5">
              Explore events
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
