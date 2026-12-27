import { clsx } from "clsx";
import NextLink from "next/link";
import { ButtonLink } from "../../components/button";
import { EmptyState } from "../../components/empty-state";
import { Icon } from "../../components/icon";
import { Photo } from "../../components/photo";
import type { OrderStatus, Schemas } from "../../types";
import { cn } from "../../utils/cn";
import { won, kstDotDate } from "../../utils/format";
import { focusRing } from "../../utils/styles";
import { STATUS_LABEL } from "../order-detail/order-detail";
import { emptyAction, ReceiptIcon } from "../parts/empty-icons";
import { lineList } from "../parts/line-item";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";

export type OrderRow = {
  number: string;
  status: OrderStatus;
  total: number;
  created_at: string;
  first_item?: string | null;
  item_count?: number;
  quantity?: number;
  image_url?: string | null;
  fulfillment?: Schemas["Fulfillment"];
};

const settled = (status: OrderStatus) => status === "canceled" || status === "completed";

export function OrderList({
  orders,
  labels = STATUS_LABEL,
  orderHref = (number) => `/orders/${number}`,
  reviewHref = "/me/reviews",
  word = "후기",
}: {
  orders: OrderRow[];
  labels?: Record<OrderStatus, string>;
  orderHref?: (number: string) => string;
  reviewHref?: string;
  word?: string;
}) {
  if (!orders.length) {
    return (
      <EmptyState icon={<ReceiptIcon />} title="주문 내역 없음">
        <ButtonLink href="/products" variant="outline" className={emptyAction}>
          쇼핑하기
        </ButtonLink>
      </EmptyState>
    );
  }
  return (
    <div data-slot="order-list" className="ez:text-fg">
      <ul className={cn(lineList, "ez:grid ez:gap-5")}>
        {orders.map((o) => {
          const canceled = o.status === "canceled";
          const more = (o.item_count ?? 1) - 1;
          const href = orderHref(o.number);
          return (
            <li key={o.number}>
              <article className="ez:grid ez:gap-6 ez:p-5 ez:md:px-8 ez:md:py-6">
                <header className="ez:flex ez:items-center ez:justify-between ez:gap-4">
                  <span className="ez:flex ez:min-w-0 ez:flex-wrap ez:items-baseline ez:gap-x-4 ez:gap-y-1">
                    <span className="ez:text-site-item ez:font-normal">{kstDotDate(o.created_at)}</span>
                    <span className="ez:text-site-small ez:text-muted">주문번호 {o.number}</span>
                    <span
                      data-slot="order-state"
                      className={cn("ez:inline-flex ez:items-center ez:gap-2 ez:self-center ez:text-site-small", settled(o.status) ? "ez:text-muted" : "ez:text-fg")}
                    >
                      <span aria-hidden="true" className={cn("ez:size-1.5 ez:shrink-0 ez:rounded-full", settled(o.status) ? "ez:bg-site-off" : "ez:bg-primary")} />
                      {labels[o.status]}
                    </span>
                  </span>
                  <NextLink
                    href={href}
                    className={clsx("ez:inline-flex ez:shrink-0 ez:items-center ez:gap-x-1.5 ez:text-site-small ez:text-fg ez:no-underline ez:hover:text-muted", focusRing)}
                  >
                    주문 상세
                    <Icon name="next" size="sm" />
                  </NextLink>
                </header>
                <div className="ez:grid ez:grid-cols-[auto_minmax(0,1fr)] ez:items-center ez:gap-x-5 ez:gap-y-3">
                  <NextLink href={href} tabIndex={-1} aria-hidden="true" className="ez:block">
                    <Photo src={o.image_url} alt="" sizes="88px" className={cn("ez:w-18 ez:aspect-[4/5] ez:md:w-22", canceled && "ez:opacity-45")} />
                  </NextLink>
                  <span className="ez:grid ez:min-w-0 ez:gap-1">
                    <NextLink
                      data-script={scriptOf(o.first_item ?? o.number)}
                      href={href}
                      className={cn("ez:line-clamp-2 ez:text-site-item ez:text-fg ez:no-underline ez:hover:underline", canceled && "ez:text-muted", focusRing)}
                    >
                      {o.first_item ?? o.number}
                    </NextLink>
                    {(more > 0 || (o.quantity ?? 0) > 0) && (
                      <span className="ez:text-site-small ez:text-muted">{more > 0 ? `외 ${more}건` : `${o.quantity}개`}</span>
                    )}
                    {canceled ? (
                      <s className="ez:num ez:mt-site-text ez:text-right ez:text-muted">{won(o.total)}</s>
                    ) : (
                      <span className="ez:mt-site-text ez:text-right ez:font-normal"><Won amount={o.total} /></span>
                    )}
                  </span>
                  {o.status === "completed" && (
                    <span className="ez:col-span-2 ez:flex ez:justify-end ez:gap-2">
                      <ButtonLink href={reviewHref} size="sm" variant="outline">
                        {word} 쓰기
                      </ButtonLink>
                    </span>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
