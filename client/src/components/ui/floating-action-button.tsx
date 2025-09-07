import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { MATERIAL_ICONS } from "@/lib/constants";

interface FloatingActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: string;
  size?: "sm" | "md" | "lg";
}

const FloatingActionButton = forwardRef<
  HTMLButtonElement,
  FloatingActionButtonProps
>(({ className, icon = MATERIAL_ICONS.ADD, size = "md", children, ...props }, ref) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-14 h-14", 
    lg: "w-16 h-16",
  };

  return (
    <button
      className={cn(
        "fab fixed bottom-6 right-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center z-40 hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ripple",
        sizeClasses[size],
        className
      )}
      ref={ref}
      data-testid="fab-button"
      {...props}
    >
      {children || (
        <span className="material-symbols-outlined">{icon}</span>
      )}
    </button>
  );
});

FloatingActionButton.displayName = "FloatingActionButton";

export { FloatingActionButton };
