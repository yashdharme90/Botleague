import { useState, FormEvent } from "react";
import { sponsors } from "../data/content";
import type { EnrollmentTrack } from "../types";

interface FormState {
  name: string;
  location: string;
  enroll: string;
}

const EMPTY_FORM: FormState = { name: "", location: "", enroll: "" };

const TRACKS: { id: EnrollmentTrack; title: string }[] = [
  { id: "judge", title: "Become a judge" },
  { id: "volunteer", title: "Volunteer" },
  { id: "community", title: "Community member" },
];

function EnrollmentCard({ title }: { title: string }) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-xl border border-arena-border bg-arena-panel p-6">
      <h3 className="mb-5 font-display text-xl font-bold uppercase">{title}</h3>

      {submitted ? (
        <p className="rounded-md border border-arena-red/30 bg-arena-red/10 px-4 py-6 text-center text-sm text-white/80">
          Thanks — you&apos;re on the list. We&apos;ll reach out to {form.name.split(" ")[0] || "you"} soon.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Name"
            className="w-full rounded-md border border-white/20 bg-transparent px-4 py-2.5 text-sm placeholder:text-white/40 focus:border-arena-red"
          />
          <input
            required
            value={form.location}
            onChange={update("location")}
            placeholder="Location"
            className="w-full rounded-md border border-white/20 bg-transparent px-4 py-2.5 text-sm placeholder:text-white/40 focus:border-arena-red"
          />
          <input
            required
            value={form.enroll}
            onChange={update("enroll")}
            placeholder="Enroll"
            className="w-full rounded-md border border-white/20 bg-transparent px-4 py-2.5 text-sm placeholder:text-white/40 focus:border-arena-red"
          />
          <button
            type="submit"
            className="mt-2 w-full rounded-md bg-arena-red py-2.5 font-display font-bold uppercase tracking-wide transition-colors hover:bg-arena-redDim"
          >
            Sign up
          </button>
        </form>
      )}
    </div>
  );
}

export default function JoinEcosystem() {
  return (
    <section className="border-t border-arena-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="mb-10 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          Join the ecosystem
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((t) => (
            <EnrollmentCard key={t.id} title={t.title} />
          ))}
        </div>

        <div className="mt-20">
          <h3 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">
            Sponsors
          </h3>
          <div className="grid gap-y-8 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors.map((s) => (
              <div key={s.name} className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/20 font-display text-sm font-bold text-white/60">
                  {s.initials}
                </span>
                <span className="font-display text-lg font-bold uppercase tracking-wide">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
