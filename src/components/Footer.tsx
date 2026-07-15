import { Youtube, Instagram, Facebook, Twitter } from "lucide-react";

const QUICK_LINKS = [
  ["The arena", "#events"],
  ["Episodes", "#events"],
  ["National rankings", "#ranks"],
  ["Programs", "#programs"],
  ["Rulebooks", "#programs"],
  ["Join the team", "#community"],
  ["Sponsorships", "#community"],
  ["Help center", "#top"],
  ["Contact us", "#top"],
  ["Legal", "#top"],
] as const;

const SOCIALS = [
  { icon: Youtube, label: "YouTube" },
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-arena-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2">
          <div>
            <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-widest">
              Quick links
            </h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-white/70">
              {QUICK_LINKS.map(([label, href]) => (
                <a key={label} href={href} className="transition-colors hover:text-white">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="sm:text-right">
            <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-widest">
              Social media
            </h3>
            <div className="flex gap-3 sm:justify-end">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white hover:text-white"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-arena-border pt-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} BotLeague. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
