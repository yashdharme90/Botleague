import { CircuitBoard, Lightbulb, Cog, BrainCircuit } from "lucide-react";
import type { CategoryCard } from "../types";

const CATEGORIES: CategoryCard[] = [
  { title: "Mini Makers", tagline: "Where creativity meets logic.", icon: "makers", highlighted: true },
  { title: "Junior Innovators", tagline: "Engineering & strategy fundamentals.", icon: "innovators" },
  { title: "Young Engineers", tagline: "Advanced wireless & autonomous control.", icon: "engineers" },
  { title: "Robo Minds", tagline: "Elite professional sports & robotics.", icon: "minds" },
];

const ICONS = { makers: CircuitBoard, innovators: Lightbulb, engineers: Cog, minds: BrainCircuit };

export default function Categories() {
  return (
    <section id="programs" className="border-t border-arena-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="mb-12 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Categories
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon];
            return (
              <div
                key={c.title}
                className={`rounded-xl border p-6 transition-colors ${
                  c.highlighted
                    ? "border-arena-amber bg-arena-amber/5"
                    : "border-arena-border bg-arena-panel hover:border-white/30"
                }`}
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-arena-amber text-arena-amber">
                  <Icon size={26} strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold uppercase leading-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-white/60">{c.tagline}</p>
                <a
                  href="#programs"
                  className="mt-6 inline-flex items-center gap-1 font-display text-sm font-bold text-arena-red hover:underline"
                >
                  Learn more →
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
