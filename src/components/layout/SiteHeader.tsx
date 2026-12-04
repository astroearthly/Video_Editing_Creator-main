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
      <nav
        aria-label="Main"
        className="hidden h-24 grid-cols-[1fr_auto_1fr] items-center md:grid"
      >
        <div className="flex items-center gap-10">
          <Link to="/" activeOptions={{ exact: true }} className={linkClass}>
            Work
          </Link>
          <Link to="/work" activeOptions={{ exact: true }} className={linkClass}>
            All work
          </Link>
        </div>
        <Link
          to="/"
          className="text-lg uppercase tracking-[0.32em] text-foreground transition-opacity hover:opacity-80"
        >
          {siteConfig.name}
        </Link>
        <div className="flex items-center justify-end gap-10">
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
        <Link to="/" className="truncate text-sm uppercase tracking-[0.28em] text-foreground">
          {siteConfig.name}
        </Link>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="caps min-h-11 px-1 text-foreground"
        >
          Menu
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
