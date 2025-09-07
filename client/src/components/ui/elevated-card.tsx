import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Card, CardProps } from "@/components/ui/card";

interface ElevatedCardProps extends CardProps {
  elevation?: "low" | "medium" | "high";
}

const ElevatedCard = forwardRef<HTMLDivElement, ElevatedCardProps>(
  ({ className, elevation = "medium", children, ...props }, ref) => {
    const elevationClasses = {
      low: "elevated-card",
      medium: "elevated-card",
      high: "elevated-card shadow-2xl",
    };

    return (
      <Card
        className={cn(
          elevationClasses[elevation],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </Card>
    );
  }
);

ElevatedCard.displayName = "ElevatedCard";

export { ElevatedCard };
