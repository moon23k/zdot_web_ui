import type { ReactNode } from "react";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

export function FootEnd({ instagram, className, children }: { instagram?: string | null; className?: string; children: ReactNode }) {
  const legal = (
    <p data-el="body" data-script={scriptOf(children)} className={cn("ez:m-0", instagram ? "ez:min-w-0 ez:max-md:basis-full" : className)}>
      {children}
    </p>
  );
  if (!instagram) return legal;
  return (
    <div data-slot="foot-end" className={cn("ez:flex ez:items-center ez:justify-between ez:gap-x-4 ez:gap-y-2 ez:max-md:flex-wrap", className)}>
      {legal}
      <a
        href={instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="인스타그램"
        className={cn("ez:flex ez:size-12 ez:shrink-0 ez:items-center ez:justify-center ez:text-fg ez:max-md:-ml-3 ez:md:-my-3 ez:md:-mr-3", focusRing)}
      >
        <Icon name="instagram" size="lg" />
      </a>
    </div>
  );
}
