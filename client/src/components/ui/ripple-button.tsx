import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Button, ButtonProps } from "@/components/ui/button";

interface RippleButtonProps extends ButtonProps {
  ripple?: boolean;
}

const RippleButton = forwardRef<HTMLButtonElement, RippleButtonProps>(
  ({ className, ripple = true, children, ...props }, ref) => {
    return (
      <Button
        className={cn(
          ripple && "ripple",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

RippleButton.displayName = "RippleButton";

export { RippleButton };
