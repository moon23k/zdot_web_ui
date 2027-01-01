import { EmptyState } from "../../components/empty-state";
import type { ProductSummary } from "../../types";
import { ProductCard } from "../product-card";
import { pcCols } from "../../utils/styles";
import { cn } from "../../utils/cn";

export type GridSpec = { m: 1 | 2 | 3; pc: 3 | 4 | 5 | 6; ratio: number };

function gridClass(grid: GridSpec | undefined, count: number): string {
  return cn(
    "ez:grid ez:gap-x-gutter ez:gap-y-10 ez:lg:gap-y-12",
    { 1: "ez:grid-cols-1", 2: "ez:grid-cols-2", 3: "ez:grid-cols-3" }[Math.min(grid?.m ?? 2, count)],
    pcCols(grid?.pc ?? 4, count),
  );
}

export function ProductGrid({
  products,
  eager = 0,
  emptyHref,
  emptyTitle = "상품 없음",
  grid,
  fit = true,
}: {
  products: ProductSummary[];
  eager?: number;
  emptyHref?: string;
  emptyTitle?: string;
  grid?: GridSpec;
  fit?: boolean;
}) {
  if (!products.length) {
    return (
      <EmptyState title={emptyTitle} action={emptyHref ? { label: "전체 상품", href: emptyHref } : undefined} />
    );
  }
  const count = fit ? products.length : Number.POSITIVE_INFINITY;
  return (
    <div
      data-slot="product-grid"
      className={gridClass(grid, count)}
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} preload={i < eager} tone={i} />
      ))}
    </div>
  );
}
