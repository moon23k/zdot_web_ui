import NextLink from "next/link";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { countSup, textLink } from "../../utils/styles";
import { ProductGrid } from "../product-grid";

export function ProductShelf({ title, count, products, href }: { title: string; count?: number | null; products: ProductSummary[]; href?: string }) {
  if (!products.length) return null;
  return (
    <section data-slot="product-shelf" className="ez:mt-section ez:grid ez:gap-6 ez:text-fg ez:lg:gap-8">
      <div className="ez:flex ez:items-end ez:justify-between ez:gap-3">
        <h2 className="ez:m-0 ez:text-site-section">
          {title}
          {count ? <span className={countSup}>{count}</span> : null}
        </h2>
        {href && (
          <NextLink href={href} className={cn(textLink, "ez:shrink-0 ez:text-site-small")}>
            전체 보기
          </NextLink>
        )}
      </div>
      <ProductGrid products={products.slice(0, 4)} grid={{ m: 2, pc: 4, ratio: 0.8 }} />
    </section>
  );
}
