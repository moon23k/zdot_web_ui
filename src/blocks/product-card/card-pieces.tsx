import { PhotoBadge, type PhotoBadgeTone } from "../../components/photo";
import { Won } from "../../components/price";
import type { ProductBadge, ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { Bar, BlankPrice } from "../parts/blank";

export type CardView = { name: string; price: string; list?: string | null; rate?: number; sample?: boolean };

export type BadgeTones = Record<ProductBadge, PhotoBadgeTone>;

const BADGE_LABEL: Record<ProductBadge, string> = { sold_out: "품절", sale: "SALE", new: "NEW", best: "BEST" };

const BADGE_TONES: BadgeTones = { sold_out: "surface", sale: "primary", new: "glass", best: "glass" };

export const CARD_LINK = cn("ez:group ez:flex ez:h-full ez:min-w-0 ez:flex-col ez:text-fg ez:no-underline", focusRing);

export function badgeOf(product: Pick<ProductSummary, "sold_out" | "badge">): ProductBadge | null {
  return product.sold_out ? "sold_out" : (product.badge ?? null);
}

export function CardBadge({ badge, tones, pill, className }: { badge: ProductBadge | null; tones?: Partial<BadgeTones>; pill?: boolean; className?: string }) {
  if (!badge) return null;
  return (
    <PhotoBadge tone={tones?.[badge] ?? BADGE_TONES[badge]} pill={pill} className={className}>
      {BADGE_LABEL[badge]}
    </PhotoBadge>
  );
}

export function ProductPrice({ view, className }: { view: Omit<CardView, "name">; className?: string }) {
  return (
    <span data-slot="product-price" className={cn("ez:block ez:text-site-lead", className)}>
      {view.list && (
        <s className="ez:block ez:text-site-small ez:text-muted">
          <span className="ez:sr-only">정가 </span>
          {view.list}
        </s>
      )}
      <span className="ez:flex ez:items-baseline ez:gap-x-1 ez:whitespace-nowrap">
        {view.rate ? <span className="ez:text-muted">{view.rate}%</span> : null}
        <strong className="ez:font-medium ez:text-fg">
          <Won value={view.price} />
        </strong>
        {view.sample && <span className="ez:ml-auto ez:text-site-small ez:text-muted">예시</span>}
      </span>
    </span>
  );
}

export function CardText({ view, className }: { view: CardView | null; className?: string }) {
  return (
    <span data-slot="card-text" className={cn("ez:flex ez:min-w-0 ez:flex-1 ez:flex-col ez:gap-1 ez:pt-3 ez:text-site-lead", className)}>
      {view ? (
        <>
          <span data-script={scriptOf(view.name)} className="ez:name-2 ez:text-fg ez:underline-offset-4 ez:group-hover:underline">{view.name}</span>
          <ProductPrice view={view} className="ez:mt-auto" />
        </>
      ) : (
        <>
          <Bar />
          <BlankPrice className="ez:text-muted" />
        </>
      )}
    </span>
  );
}
