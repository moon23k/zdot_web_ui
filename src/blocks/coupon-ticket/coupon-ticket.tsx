import { Photo } from "../../components/photo";
import { cn } from "../../utils/cn";
import { kstDate, won } from "../../utils/format";
import { scriptOf } from "../../utils/writing";

export type CouponTicketData = {
  name: string;
  kind: "order" | "shipping";
  discount_type: "amount" | "percent";
  value: number;
  max_discount?: number | null;
  min_order?: number | null;
  first_order_only?: boolean;
  expires_at?: string | null;
  product_ids?: string[] | null;
};

const FREE_SHIPPING = "배송비 무료";

function figureOf(c: CouponTicketData): string {
  if (c.kind === "shipping") return FREE_SHIPPING;
  return c.discount_type === "percent" ? `${c.value}%` : won(c.value);
}

function benefitOf(c: CouponTicketData): string {
  if (c.kind === "shipping") return FREE_SHIPPING;
  return c.discount_type === "percent" ? `${c.value}% 할인` : `${won(c.value)} 할인`;
}

function termsOf(c: CouponTicketData): string[] {
  return [
    c.kind === "order" && c.discount_type === "percent" && c.max_discount ? `최대 ${won(c.max_discount)}` : null,
    c.min_order ? `${won(c.min_order)} 이상` : null,
    c.first_order_only ? "첫 구매" : null,
  ].filter((v): v is string => Boolean(v));
}

export function CouponTicket({ coupon, images, className }: { coupon: CouponTicketData; images?: (string | null)[]; className?: string }) {
  const scoped = coupon.kind === "order" && Boolean(coupon.product_ids?.length);
  const shots = scoped ? (images?.length ? images : [null]).slice(0, (coupon.product_ids?.length ?? 0) > 1 ? 2 : 1) : [];
  const terms = termsOf(coupon);
  return (
    <article
      data-slot="coupon-ticket"
      data-kind={scoped ? "product" : coupon.kind}
      className={cn("ez:flex ez:min-w-0 ez:overflow-hidden ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:text-fg", className)}
    >
      {scoped ? (
        <span aria-hidden="true" className="ez:grid ez:min-h-25 ez:w-25 ez:shrink-0 ez:auto-rows-fr ez:gap-px ez:bg-site-line">
          {shots.map((src, i) => (
            <Photo key={`${src}-${i}`} src={src} alt="" sizes="100px" tone={i} iconClassName="ez:hidden" className="ez:aspect-auto ez:h-full ez:rounded-none" />
          ))}
        </span>
      ) : (
        <span className="ez:flex ez:min-h-25 ez:w-25 ez:shrink-0 ez:items-center ez:justify-center ez:bg-surface-alt ez:px-2 ez:text-center ez:text-site-heading ez:break-keep ez:tabular-nums">
          {figureOf(coupon)}
        </span>
      )}
      <span className="ez:grid ez:min-w-0 ez:flex-1 ez:content-center ez:gap-1 ez:px-4 ez:py-3.5 ez:md:px-5">
        <span data-script={scriptOf(coupon.name)} className="ez:truncate">
          {coupon.name}
        </span>
        {scoped && <span className="ez:text-site-item ez:tabular-nums">{benefitOf(coupon)}</span>}
        {terms.length > 0 && <span className="ez:text-site-small ez:text-muted">{terms.join(" · ")}</span>}
        {coupon.expires_at && <span className="ez:text-site-small ez:text-muted">{kstDate(coupon.expires_at)}까지</span>}
      </span>
    </article>
  );
}
