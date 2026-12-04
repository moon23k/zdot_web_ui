import NextLink from "next/link";
import type { ReactNode } from "react";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { countSup } from "../../utils/styles";
import { CatalogTabs, LoadMore, SortMenu } from "../catalog-nav";
import { ProductGrid } from "../product-grid";

export type CatalogLink = { label: string; href: string; on?: boolean };

export function Crumbs({ items }: { items: CatalogLink[] }) {
  return (
    <nav aria-label="현재 위치" className="ez:flex ez:items-center ez:gap-2 ez:text-site-small ez:text-muted">
      {items.map((c, i) => (
        <span key={c.href} className="ez:flex ez:items-center ez:gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {i === items.length - 1 ? (
            <span aria-current="page" className="ez:text-fg">
              {c.label}
            </span>
          ) : (
            <NextLink href={c.href} className="ez:text-muted ez:no-underline ez:hover:text-fg">
              {c.label}
            </NextLink>
          )}
        </span>
      ))}
    </nav>
  );
}

export function ClassicCatalog({
  title,
  count,
  crumbs,
  chips,
  sorts,
  products,
  more,
  search,
}: {
  title: string;
  count?: number | null;
  crumbs: CatalogLink[];
  chips: CatalogLink[];
  sorts: CatalogLink[];
  products: ProductSummary[];
  more?: string | null;
  search?: ReactNode;
}) {
  return (
    <div data-slot="catalog-view" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:grid ez:gap-8 ez:pb-10 ez:lg:gap-14 ez:lg:pb-14">
        <Crumbs items={crumbs} />
        <h1 className="ez:m-0 ez:text-site-page ez:lg:text-site-display">
          {title}
          {count ? <span className={cn(countSup, "ez:text-site-item")}>{count}</span> : null}
        </h1>
        {search}
      </div>
      <div className="ez:flex ez:flex-wrap ez:items-center ez:justify-between ez:gap-4 ez:border-0 ez:border-y ez:border-solid ez:border-site-line ez:py-4">
        <CatalogTabs items={chips} />
        <SortMenu items={sorts} />
      </div>
      <div className="ez:mt-10">
        <ProductGrid products={products} eager={4} grid={{ m: 2, pc: 4, ratio: 0.8 }} emptyHref={chips.some((c, i) => i > 0 && c.on) ? "/products" : undefined} />
      </div>
      <LoadMore href={more} />
    </div>
  );
}
