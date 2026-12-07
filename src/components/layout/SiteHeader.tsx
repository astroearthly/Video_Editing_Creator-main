import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { MobileMenu } from "./MobileMenu";

const linkClass =
  "caps py-2 text-muted-foreground transition-colors duration-300 hover:text-foreground data-[status=active]:text-foreground";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="page-container relative z-40">
      {/* Desktop: links left and right, name centred */}
      {/* Desktop: name and role left, links right */}
    <nav
      aria-label="Main"
      className="hidden h-28 items-center justify-between gap-8 md:flex"
    >
      <Link
        to="/"
        className="flex flex-col gap-1.5 text-left transition-opacity hover:opacity-80"
      >
        <span className="text-sm uppercase tracking-[0.26em] text-foreground">
          {siteConfig.name}
        </span>
        <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {siteConfig.role}
        </span>
      </Link>
      <div className="flex items-center gap-10">
        <Link to="/" activeOptions={{ exact: true }} className={linkClass}>
          Work
        </Link>
        <Link to="/about" className={linkClass}>
          About
        </Link>
        <Link to="/contact" className={linkClass}>
          Contact
        </Link>
      </div>
    </nav>

      {/* Mobile & small tablets */}
            <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 md:hidden">
                <Link to="/" className="flex min-w-0 flex-col gap-1 leading-tight">
          <span className="whitespace-nowrap text-[clamp(11px,3.6vw,14px)] uppercase tracking-[0.28em] text-foreground">
            {siteConfig.name}
          </span>
          <span className="text-[clamp(7px,2.4vw,10px)] uppercase leading-snug tracking-[0.16em] text-muted-foreground">
            {siteConfig.role}
          </span>
        </Link>
        <button
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        className="flex min-h-11 min-w-11 cursor-pointer flex-col items-end justify-center gap-1.5 px-1 text-foreground transition-opacity hover:opacity-75"
      >
        <span className="h-[1.5px] w-6 bg-current" aria-hidden="true" />
        <span className="h-[1.5px] w-4 bg-current" aria-hidden="true" />
      </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
