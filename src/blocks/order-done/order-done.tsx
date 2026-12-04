import { Photo } from "../../components/photo";
import { Won } from "../../components/price";
import { cn } from "../../utils/cn";
import { totalWeight } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

export type OrderDoneItem = { product_name: string; image_url?: string | null; quantity: number };

export function OrderDoneItems({ items, total, className }: { items: OrderDoneItem[]; total: number; className?: string }) {
  const [first] = items;
  if (!first) return null;
  const more = items.length - 1;
  return (
    <div
      data-slot="order-done-items"
      className={cn("ez:grid ez:w-full ez:max-w-120 ez:grid-cols-[auto_minmax(0,1fr)] ez:items-center ez:gap-x-4 ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:p-4 ez:text-left ez:text-fg", className)}
    >
      <Photo src={first.image_url} alt="" sizes="72px" iconClassName="ez:hidden" className="ez:w-18 ez:aspect-[4/5]" />
      <span className="ez:grid ez:min-w-0 ez:gap-1">
        <span data-script={scriptOf(first.product_name)} className="ez:line-clamp-2">{first.product_name}</span>
        <span className="ez:text-site-small ez:text-muted">{more > 0 ? `외 ${more}건` : `${first.quantity}개`}</span>
        <span className={cn("ez:mt-1", totalWeight)}>
          <Won amount={total} />
        </span>
      </span>
    </div>
  );
}
