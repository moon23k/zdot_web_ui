import { MoreLink } from "../../components/more-link";
import { SectionTitle } from "../../components/section-title";
import type { ProductSummary } from "../../types";
import { countSup } from "../../utils/styles";
import { ProductGrid } from "../product-grid";

export function ProductShelf({ title, count, products, href }: { title: string; count?: number | null; products: ProductSummary[]; href?: string }) {
  if (!products.length) return null;
  return (
    <section data-slot="product-shelf" className="ez:mt-section ez:grid ez:gap-6 ez:text-fg ez:lg:gap-8">
      <div className="ez:flex ez:items-end ez:justify-between ez:gap-3">
        <SectionTitle data-el={undefined}>
          {title}
          {count ? <span className={countSup}>{count}</span> : null}
        </SectionTitle>
        {href && (
          <MoreLink href={href} className="ez:-my-2">
            전체 보기
          </MoreLink>
        )}
      </div>
      <ProductGrid products={products.slice(0, 4)} grid={{ m: 2, pc: 4, ratio: 0.8 }} />
    </section>
  );
}
