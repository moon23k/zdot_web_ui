import NextLink from "next/link";
import { Photo } from "../../components/photo";
import type { ProductSummary } from "../../types";
import { discountRate, won } from "../../utils/format";
import { badgeOf, CARD_LINK, CardBadge, CardText } from "./card-pieces";

export function ProductCard({
  product,
  preload,
  tone,
}: {
  product: ProductSummary;
  preload?: boolean;
  tone?: number;
}) {
  const rate = product.sold_out ? 0 : discountRate(product.list_price, product.sale_price);
  return (
    <NextLink
      href={`/products/${product.id}`}
      data-slot="product-card"
      data-sold-out={product.sold_out || undefined}
      data-sample={product.sample || undefined}
      className={CARD_LINK}
    >
      <span className="ez:relative ez:block ez:aspect-[4/5]">
        <Photo
          src={product.cover_url}
          alt={product.name}
          preload={preload}
          tone={tone}
          dim={product.sold_out}
          topStart={<CardBadge badge={badgeOf(product)} />}
          className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full"
        />
      </span>
      <CardText
        view={{
          name: product.name,
          price: won(product.sale_price),
          list: rate > 0 ? won(product.list_price) : null,
          rate,
          sample: product.sample,
        }}
      />
    </NextLink>
  );
}
