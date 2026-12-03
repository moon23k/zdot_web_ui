import { Icon } from "../../components/icon";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { Bar, Split } from "../kit";

export const NEIGHBOR_STORES_TITLE = "우리 동네 가게";

const list = "ez:m-0 ez:list-none ez:p-0 ez:border-0 ez:border-t ez:border-solid ez:border-site-line";
const item = "ez:border-0 ez:border-b ez:border-solid ez:border-site-line";
const row = "ez:grid ez:min-h-14 ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-4 ez:gap-y-1 ez:py-4 ez:md:grid-cols-[minmax(0,1fr)_auto_auto] ez:md:gap-x-6";
const head = "ez:col-start-1 ez:row-start-1 ez:flex ez:min-w-0 ez:items-baseline ez:gap-3";
const perkAt = "ez:col-start-1 ez:row-start-2 ez:text-site-small ez:md:col-start-2 ez:md:row-start-1";
const arrowAt = "ez:col-start-2 ez:row-span-2 ez:row-start-1 ez:md:col-start-3 ez:md:row-span-1";

function BlankRows() {
  return (
    <ul className={list}>
      {[0, 1, 2].map((i) => (
        <li key={i} className={item}>
          <div className={row}>
            <span className={head}>
              <Bar size="mid" />
            </span>
            <span className={perkAt}>
              <Bar size="short" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function NeighborStores({ data }: SectionProps<"neighbor_stores">) {
  if (data.items === null) return null;
  const items = data.items ?? [];
  if (!items.length) {
    return (
      <Split slot="neighbor-stores" id="neighbors" title={NEIGHBOR_STORES_TITLE} blank>
        <BlankRows />
      </Split>
    );
  }
  return (
    <Split slot="neighbor-stores" id="neighbors" title={NEIGHBOR_STORES_TITLE}>
      <ul className={list}>
        {items.map((s, i) => (
          <li key={`${s.url}-${i}`} className={item}>
            <a href={s.url} className={cn("ez:group ez:text-fg ez:no-underline", row, focusRing)}>
              <span className={head}>
                <span data-el="body" data-script={scriptOf(s.name)} className="ez:min-w-0 ez:truncate ez:font-normal ez:group-hover:underline ez:underline-offset-4">
                  {s.name}
                </span>
                {s.dong && <span className="ez:shrink-0 ez:text-site-small ez:text-muted">{s.dong}</span>}
              </span>
              <span className={cn(perkAt, "ez:text-primary")}>{s.perk}</span>
              <Icon name="right" size="sm" className={cn(arrowAt, "ez:text-muted ez:transition-transform ez:group-hover:translate-x-1")} />
            </a>
          </li>
        ))}
      </ul>
    </Split>
  );
}
