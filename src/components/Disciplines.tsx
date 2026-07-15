import { disciplines } from "../data/content";

export default function Disciplines() {
  return (
    <section className="border-t border-arena-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-arena-red">
          Sports
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Competition disciplines
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((d) => (
            <div
              key={d.name}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-arena-border"
            >
              <img
                src={d.image}
                alt={d.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <p className="absolute bottom-3 left-3 right-3 font-display text-sm font-bold uppercase leading-tight">
                {d.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
