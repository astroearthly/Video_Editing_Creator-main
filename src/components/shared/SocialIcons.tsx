import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.75-2.75-1.75 0-2.02 1.3-2.02 2.65v5.15h-4v-11Z" />
    </svg>
  );
}

function VimeoIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 7.4c-.1 2-1.5 4.7-4.2 8.1-2.8 3.6-5.1 5.4-7 5.4-1.2 0-2.2-1.1-3-3.2L6.2 12c-.6-2.1-1.2-3.2-1.9-3.2-.1 0-.6.3-1.4.9L2 8.5l2.6-2.3C5.8 5.2 6.7 4.6 7.3 4.6c1.4-.1 2.3.8 2.6 2.9.4 2.2.6 3.6.8 4.2.4 1.8.9 2.7 1.4 2.7.4 0 1-.6 1.8-1.9.8-1.3 1.2-2.2 1.3-2.9.1-1.1-.3-1.6-1.3-1.6-.5 0-.9.1-1.4.3.9-3 2.7-4.5 5.3-4.4 1.9.1 2.9 1.3 2.8 3.5Z" />
    </svg>
  );
}

function ImdbIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      <rect x="0.6" y="0.6" width="30.8" height="14.8" rx="2" />
      <text x="16" y="11.2" textAnchor="middle" fontSize="8" fontFamily="sans-serif" fontWeight="700" fill="currentColor" stroke="none">
        IMDb
      </text>
    </svg>
  );
}

/** Email + social icon links, using the URLs in src/data/site.ts. Empty URLs are hidden. */
export function SocialIcons({ className, includeEmail = true }: { className?: string; includeEmail?: boolean }) {
  const { socials, contact } = siteConfig;
  const items = [
    includeEmail && contact.email
      ? { label: "Email", href: `mailto:${contact.email}`, icon: <Mail className="size-5" strokeWidth={1.5} /> }
      : null,
    socials.linkedin ? { label: "LinkedIn", href: socials.linkedin, icon: <LinkedinIcon className="size-[18px]" /> } : null,
    socials.instagram ? { label: "Instagram", href: socials.instagram, icon: <InstagramIcon className="size-5" /> } : null,
    socials.vimeo ? { label: "Vimeo", href: socials.vimeo, icon: <VimeoIcon className="size-[18px]" /> } : null,
    socials.imdb ? { label: "IMDb", href: socials.imdb, icon: <ImdbIcon className="h-4 w-8" /> } : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <ul className={cn("flex items-center gap-5", className)}>
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            aria-label={item.label}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="grid min-h-10 min-w-10 place-items-center text-muted-foreground transition-colors hover:text-foreground"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
