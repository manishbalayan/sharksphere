import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: React.ReactNode;
}

const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(
  ({ className, active = false, children, ...props }, ref) => {
    return (
      <button
        className={cn(
          "filter-chip px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          active
            ? "bg-primary text-primary-foreground scale-105"
            : "bg-muted text-muted-foreground hover:bg-muted/80",
          className
        )}
        ref={ref}
        data-testid={`filter-chip-${typeof children === 'string' ? children.toLowerCase().replace(/\s+/g, '-') : 'chip'}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

FilterChip.displayName = "FilterChip";

export { FilterChip };
