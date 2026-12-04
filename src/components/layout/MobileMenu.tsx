import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { siteConfig } from "@/data/site";
import { primaryNav } from "./navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen numbered index menu for phones and small tablets. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col bg-background px-5 animate-in fade-in duration-300 md:hidden"
    >
      <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm uppercase tracking-[0.28em] text-foreground">{siteConfig.name}</p>
          <p className="caps text-subtle-foreground">{siteConfig.role}</p>
        </div>
        <button type="button" onClick={onClose} className="caps min-h-11 px-1 text-foreground">
          Close
        </button>
      </div>

      <nav aria-label="Mobile" className="mt-16 border-t border-border-strong">
        <ul>
          {primaryNav.map((item, index) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={onClose}
                activeOptions={{ exact: true }}
                className="group grid grid-cols-[4rem_1fr] items-center border-b border-border py-5 text-subtle-foreground transition-colors hover:text-foreground data-[status=active]:border-border-strong data-[status=active]:text-foreground"
              >
                <span className="font-mono text-xs">{String(index + 1).padStart(2, "0")}.</span>
                <span className="text-2xl uppercase tracking-[0.12em]">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto flex items-end justify-between pb-6">
        <span className="text-[22vw] font-light uppercase leading-[0.8] tracking-tight text-foreground">
          Index
        </span>
        <span className="font-mono text-sm text-muted-foreground">{primaryNav.length}</span>
      </div>
    </div>
  );
}
