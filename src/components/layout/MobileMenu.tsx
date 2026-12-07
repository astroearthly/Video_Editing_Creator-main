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
            <div className="flex h-16 items-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex min-h-11 min-w-11 items-center justify-start text-subtle-foreground transition-colors hover:text-foreground"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d="M3 3l14 14M17 3L3 17" />
          </svg>
        </button>
      </div>

            <nav aria-label="Mobile" className="mt-4">
        <ul className="flex flex-col items-center gap-2">
          {primaryNav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={onClose}
                activeOptions={{ exact: true }}
                className="block px-2 py-3 text-center text-subtle-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
              >
                <span className="text-base uppercase tracking-[0.12em]">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      
    </div>
  );
}
