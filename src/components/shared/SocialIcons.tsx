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
      ? { label: "Email", href: `mailto:${contact.email}`, icon: <Mail className="size-6" strokeWidth={1.5} /> }
      : null,
    socials.instagram ? { label: "Instagram", href: socials.instagram, icon: <InstagramIcon className="size-6" /> } : null,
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
