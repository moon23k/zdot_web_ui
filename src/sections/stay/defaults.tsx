import { SectionTitle } from "../../components/section-title";
import type { SectionProps } from "../../renderer/registry";
import { Bar } from "../kit";
import { AddOnThumb } from "./add-on-thumb";
import { addOnView, STAY_TITLE } from "./shared";

export function AddOns({ data }: SectionProps<"add_ons">) {
  const items = data.items ?? [];
  return (
    <section data-slot="add-ons" id="add-ons" data-blank={items.length ? undefined : ""} className="ez:grid ez:gap-6 ez:text-fg">
      <SectionTitle>{STAY_TITLE.addOns}</SectionTitle>
      <ul className="ez:m-0 ez:grid ez:list-none ez:gap-x-gutter ez:p-0 ez:md:grid-cols-3">
        {(items.length ? items.map(addOnView) : [null, null, null]).map((a, i) => (
          <li key={a?.name ?? i} className="ez:flex ez:items-center ez:gap-4 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:py-5">
            <AddOnThumb src={a?.image ?? null} />
            <span className="ez:grid ez:min-w-0 ez:gap-1">
              <span>{a ? a.name : <Bar />}</span>
              <span className="ez:text-site-small ez:text-muted">{a ? [a.price, a.unit, a.pay].filter(Boolean).join("\u00a0· ") : <Bar size="short" />}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
