import { cloneElement, Fragment, isValidElement, useId, type AriaAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

function describe(control: ReactNode, noteId: string | undefined, invalid: boolean): ReactNode {
  if (!noteId || !isValidElement<AriaAttributes>(control) || control.type === Fragment) return control;
  return cloneElement(control, {
    "aria-invalid": control.props["aria-invalid"] ?? (invalid || undefined),
    "aria-describedby": [control.props["aria-describedby"], noteId].filter(Boolean).join(" "),
  });
}

export function Field({
  label,
  hint,
  error,
  wide,
  labelHidden,
  className,
  children,
}: {
  label: string;
  hint?: ReactNode;
  error?: string;
  wide?: boolean;
  labelHidden?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const noteId = error ? errorId : hint ? hintId : undefined;
  return (
    <div data-slot="field" className={cn("ez:grid ez:content-start ez:gap-2 ez:text-fg", wide && "ez:md:col-span-2", className)}>
      <label className="ez:grid ez:gap-2">
        <span className={labelHidden ? "ez:sr-only" : "ez:text-site-small ez:text-muted"}>{label}</span>
        {describe(children, noteId, Boolean(error))}
      </label>
      {hint && !error && <span id={hintId} className="ez:text-site-caption ez:text-muted">{hint}</span>}
      {error && (
        <span id={errorId} className="ez:text-site-caption ez:text-danger" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

const control = cn(
  "ez:box-border ez:w-full ez:m-0 ez:px-0 ez:py-3 ez:rounded-none ez:border-0 ez:border-b ez:border-solid ez:border-muted",
  "ez:bg-transparent ez:text-fg ez:font-body ez:text-site-lead ez:placeholder:text-muted",
  "ez:disabled:border-site-line ez:disabled:text-off-ink ez:disabled:opacity-100 ez:aria-invalid:border-danger ez:outline-none ez:focus-visible:border-primary",
);

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input data-slot="input" className={cn(control, "ez:min-h-(--ezd-control)", className)} {...rest} />;
}

export function TextArea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea data-slot="textarea" className={cn(control, "ez:min-h-33 ez:resize-y ez:rounded-md ez:border ez:border-muted ez:px-4.5 ez:py-4", className)} {...rest} />;
}
