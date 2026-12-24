import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Icon, type IconName } from "../icon";

export type ContactLink = { key: string; icon: IconName; label: string; short: string; href: string; external?: boolean };

const LABELED = 3;

const edge = "ez:max-md:border ez:max-md:border-solid ez:max-md:border-site-line";

const TILE = {
  plain: "ez:max-md:rounded-[max(var(--ezd-button-radius),14px)] ez:max-md:bg-surface-alt",
  glass: cn(edge, "ez:max-md:rounded-full ez:max-md:bg-glass"),
  night: cn(edge, "ez:max-md:rounded-lg ez:max-md:bg-surface-alt"),
};

export function ContactLinks({ main, items, look = "plain", className }: { main?: ContactLink | null; items: ContactLink[]; look?: "plain" | "glass" | "night"; className?: string }) {
  const rest = items.filter((i) => i.href !== main?.href);
  const all = [...(main ? [main] : []), ...items];
  if (!all.length) return null;
  const order = (item: ContactLink) => (item === main ? 0 : rest.indexOf(item) + (main ? 1 : 0));
  return (
    <div data-slot="contact-links" className={cn("ez:@container ez:mt-4 ez:mb-2 ez:min-w-0", className)}>
      <ul className="ez:m-0 ez:grid ez:list-none ez:grid-cols-4 ez:gap-2 ez:p-0 ez:md:flex ez:md:w-fit ez:md:max-w-full ez:md:gap-0 ez:md:overflow-hidden ez:md:rounded-button ez:md:border ez:md:border-solid ez:md:border-site-line">
        {all.map((item) => {
          const lead = item === main;
          const icon = order(item) >= LABELED;
          return (
            <li
              key={`${lead}-${item.key}`}
              className={cn("ez:min-w-0 ez:md:border-0 ez:md:border-l ez:md:border-solid ez:md:border-site-line ez:md:first:border-l-0", lead && "ez:max-md:hidden", !lead && item.href === main?.href && "ez:md:hidden")}
            >
              <a
                href={item.href}
                data-press=""
                aria-label={item.label}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "ez:flex ez:flex-col ez:items-center ez:gap-2 ez:text-site-badge ez:font-normal ez:whitespace-nowrap ez:no-underline ez:md:h-12 ez:md:flex-row ez:md:px-4.5 ez:md:text-site-note ez:md:@max-md:gap-1 ez:md:@max-md:px-3",
                  lead ? "ez:bg-primary ez:text-on-primary ez:hover:bg-primary-hover ez:md:font-medium" : "ez:text-fg ez:md:hover:bg-surface-alt",
                  focusRing,
                  "ez:md:focus-visible:-outline-offset-2",
                )}
              >
                <span className={cn("ez:flex ez:items-center ez:justify-center ez:max-md:size-13", TILE[look])}>
                  <Icon name={item.icon} />
                </span>
                <span className={cn(icon && "ez:md:hidden")}>
                  {item.short}
                  {item.label.startsWith(item.short) && item.label !== item.short && <span className="ez:max-md:hidden">{item.label.slice(item.short.length)}</span>}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
