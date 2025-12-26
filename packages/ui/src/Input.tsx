import * as React from "react";
import { TextField } from "@radix-ui/themes";

export type InputProps = React.ComponentProps<typeof TextField.Root>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ radius = "large", ...props }, ref) => (
    <TextField.Root ref={ref} radius={radius} {...props} />
  )
);

Input.displayName = "Input";
