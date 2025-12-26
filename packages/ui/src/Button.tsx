import * as React from "react";
import { Button as RadixButton } from "@radix-ui/themes";

export type ButtonProps = React.ComponentProps<typeof RadixButton>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ radius = "large", ...props }, ref) => (
    <RadixButton ref={ref} radius={radius} {...props} />
  )
);

Button.displayName = "Button";
