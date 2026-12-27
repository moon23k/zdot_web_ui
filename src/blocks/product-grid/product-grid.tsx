import { EmptyState } from "../../components/empty-state";
import type { ProductSummary } from "../../types";
import { ProductCard } from "../product-card";
import { pcCols } from "../../utils/styles";
import { cn } from "../../utils/cn";
import { ButtonLink } from "../../components/button";
import { emptyAction } from "../parts/empty-icons";

export type GridSpec = { m: 1 | 2 | 3; pc: 3 | 4 | 5 | 6; ratio: number };

export function ProductGrid({
  products,
  eager = 0,
  emptyHref,
  grid,
  fit = true,
}: {
  products: ProductSummary[];
  eager?: number;
  emptyHref?: string;
  grid?: GridSpec;
  fit?: boolean;
}) {
  if (!products.length) {
    return (
      <EmptyState title="상품 없음">
        {emptyHref && (
          <ButtonLink href={emptyHref} variant="outline" className={emptyAction}>
            전체 상품
          </ButtonLink>
        )}
      </EmptyState>
    );
  }
  const count = fit ? products.length : Number.POSITIVE_INFINITY;
  return (
    <div
      data-slot="product-grid"
      className={cn(
        "ez:grid ez:gap-x-gutter ez:gap-y-10 ez:lg:gap-y-12",
        { 1: "ez:grid-cols-1", 2: "ez:grid-cols-2", 3: "ez:grid-cols-3" }[Math.min(grid?.m ?? 2, count)],
        pcCols(grid?.pc ?? 4, count),
      )}
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} preload={i < eager} tone={i} />
      ))}
    </div>
  );
}
