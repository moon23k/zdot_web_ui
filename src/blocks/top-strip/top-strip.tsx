import NextLink from "next/link";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

const LAYOUT = {
  full: { line: "", text: "ez:justify-center" },
  inset: { line: "ez:mx-page", text: "ez:justify-center" },
  start: { line: "", text: "ez:justify-start" },
};

export type TopStripLayout = keyof typeof LAYOUT;

export function TopStrip({ text, href, layout = "full" }: { text: string; href?: string | null; layout?: TopStripLayout }) {
  const look = LAYOUT[layout];
  const line = cn("ez:mx-auto ez:box-border ez:flex ez:h-(--ezd-control-sm) ez:max-w-wrap ez:items-center ez:gap-1 ez:px-page ez:text-site-label ez:font-normal ez:text-fg", look.text);
  const label = (
    <span data-script={scriptOf(text)} className="ez:truncate">
      {text}
    </span>
  );
  return (
    <div data-slot="top-strip" className={cn("ez:border-0 ez:border-b ez:border-solid ez:border-site-line", look.line)}>
      {href ? (
        <NextLink href={href} className={cn(line, "ez:no-underline", focusRing, "ez:focus-visible:-outline-offset-2")}>
          {label}
          <Icon name="next" size="sm" />
        </NextLink>
      ) : (
        <p className={cn("ez:my-0", line)}>{label}</p>
      )}
    </div>
  );
}
