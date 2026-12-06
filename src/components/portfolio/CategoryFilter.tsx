import { cn } from "@/lib/utils";

export type FilterValue<T extends string> = T | "All";

interface CategoryFilterProps<T extends string> {
  categories: readonly T[];
  active: FilterValue<T>;
  onChange: (value: FilterValue<T>) => void;
  /** "minimal" = centred text links (homepage). "boxed" = bordered chips (All work page). */
  variant?: "minimal" | "boxed";
  className?: string;
}

/** Category filter buttons. Filtering happens instantly in the parent — no page reload. */
export function CategoryFilter<T extends string>({
  categories,
  active,
  onChange,
  variant = "minimal",
  className,
}: CategoryFilterProps<T>) {
  const options: FilterValue<T>[] = ["All", ...categories];

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className={cn(
        "-mx-5 flex overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden",
        variant === "minimal" ? "gap-7 md:justify-center md:gap-10" : "gap-2.5",
        className,
      )}
    >
      {options.map((option) => {
        const isActive = option === active;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={cn(
            "shrink-0 cursor-pointer transition-colors duration-300",
              variant === "minimal"
                ? cn(
                    "caps relative flex min-h-11 items-center gap-2",
                    isActive ? "text-foreground" : "text-subtle-foreground hover:text-muted-foreground",
                  )
                : cn(
                    "mono-label min-h-10 border px-4",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-strong text-muted-foreground hover:border-muted-foreground hover:text-foreground",
                  ),
            )}
          >
            {variant === "minimal" && (
            <span
              aria-hidden="true"
              className={cn(
                "size-1 rounded-full bg-foreground transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-0",
              )}
            />
          )}
            {option}
          </button>
        );
      })}
    </div>
  );
}
