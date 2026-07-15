import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

const NAV_LINKS = ["Events", "Programs", "Community", "Ranks"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-arena-border bg-arena-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-arena-red/20 text-arena-red">
            <Zap size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-bold tracking-wide">
            BOT<span className="text-arena-red">LEAGUE</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 font-display text-sm font-semibold tracking-wide text-white/80 md:flex">
          {NAV_LINKS.map((link, i) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={`relative pb-1 transition-colors hover:text-white ${
                  i === 0 ? "text-white after:absolute after:-bottom-[17px] after:left-0 after:h-[2px] after:w-full after:bg-arena-red" : ""
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold transition-colors hover:border-white hover:bg-white/5">
            Log in
          </button>
          <button className="rounded-md bg-arena-red px-4 py-2 text-sm font-bold transition-colors hover:bg-arena-redDim">
            Register now
          </button>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-arena-border px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-3 pt-3 font-display text-sm font-semibold">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <button className="flex-1 rounded-md border border-white/30 px-4 py-2 text-sm font-semibold">
              Log in
            </button>
            <button className="flex-1 rounded-md bg-arena-red px-4 py-2 text-sm font-bold">
              Register now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
