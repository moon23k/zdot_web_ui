import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { form } from "./styles";

export function FormStack({ className, ...rest }: ComponentProps<"form">) {
  return <form data-slot="form-stack" className={cn(form, className)} {...rest} />;
}
