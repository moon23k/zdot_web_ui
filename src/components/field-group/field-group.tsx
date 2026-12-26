import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { fieldset, legend } from "./styles";

export function FieldGroup({ label, className, children, ...rest }: { label: ReactNode } & ComponentProps<"fieldset">) {
  return (
    <fieldset data-slot="field-group" className={cn(fieldset, className)} {...rest}>
      <legend className={legend}>{label}</legend>
      {children}
    </fieldset>
  );
}
