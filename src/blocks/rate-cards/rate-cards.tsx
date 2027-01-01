import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

export type RateCard = {
  id: string;
  name: string;
  rates: { label: string; value: string }[];
  note?: string | null;
};

export function RateCards({ items, className }: { items: RateCard[]; className?: string }) {
  return (
    <ul data-slot="rate-cards" className={cn("ez:m-0 ez:grid ez:list-none ez:gap-8 ez:p-0", className)}>
      {items.map((item) => (
        <li key={item.id} className="ez:grid ez:min-w-0 ez:gap-3">
          <h3 data-script={scriptOf(item.name)} className="ez:m-0 ez:font-body ez:text-site-item ez:font-normal ez:text-fg">{item.name}</h3>
          <dl className="ez:m-0 ez:grid ez:grid-cols-2 ez:gap-2">
            {item.rates.map((rate) => (
              <div key={rate.label} className="ez:grid ez:min-w-0 ez:gap-site-text ez:rounded-sm ez:border ez:border-solid ez:border-site-line ez:px-4 ez:py-3">
                <dt className="ez:text-site-small ez:text-muted">{rate.label}</dt>
                <dd className="ez:m-0 ez:text-site-body ez:text-fg">{rate.value}</dd>
              </div>
            ))}
          </dl>
          {item.note && <p data-script={scriptOf(item.note)} className="ez:m-0 ez:text-site-small ez:text-muted">{item.note}</p>}
        </li>
      ))}
    </ul>
  );
}
