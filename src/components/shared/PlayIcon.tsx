import { cn } from "@/lib/utils";

/** Circular play button used on thumbnails and the project player. */
export function PlayIcon({ className, variant = "outline" }: { className?: string; variant?: "outline" | "solid" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-cinema)]",
        variant === "outline"
          ? "size-14 border border-foreground/70 bg-background/10 backdrop-blur-[2px] md:size-16"
          : "size-16 bg-background/70 shadow-[var(--shadow-play)] backdrop-blur-sm md:size-20",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-foreground md:size-6">
        <path d="M7 4.5v15l12.5-7.5L7 4.5Z" />
      </svg>
    </span>
  );
}
