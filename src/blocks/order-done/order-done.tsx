import { Won } from "../../components/price";
import { ItemCard } from "../parts/info-card";

export type OrderDoneItem = { product_name: string; image_url?: string | null; quantity: number };

export function OrderDoneItems({ items, total, className }: { items: OrderDoneItem[]; total: number; className?: string }) {
  const [first] = items;
  if (!first) return null;
  const more = items.length - 1;
  return (
    <ItemCard
      data-slot="order-done-items"
      src={first.image_url ?? null}
      name={first.product_name}
      note={more > 0 ? `외 ${more}건` : `${first.quantity}개`}
      className={className}
    >
      <span className="ez:mt-1 ez:font-medium">
        <Won amount={total} />
      </span>
    </ItemCard>
  );
}
