import NextLink from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../../components/icon";
import { Photo } from "../../components/photo";
import { Won } from "../../components/price";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { won } from "../../utils/format";
import { focusRing } from "../../utils/styles";
import type { CatalogLink } from "../catalog-view";

const line = cn("ez:flex ez:items-center ez:text-site-body ez:no-underline", focusRing);

function Typed({ text, query }: { text: string; query: string }) {
  const at = text.toLowerCase().indexOf(query.toLowerCase());
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="ez:bg-transparent ez:text-fg">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="ez:min-w-0">
      <h2 className="ez:m-0 ez:mb-2 ez:text-site-note ez:text-muted">{title}</h2>
      {children}
    </section>
  );
}

export type SearchPanelProps = {
  action: string;
  query?: string;
  categories: CatalogLink[];
  popular?: ReactNode;
  products?: ProductSummary[];
  narrow?: boolean;
  className?: string;
};

export function SearchPanel({ action, query = "", categories, popular, products = [], narrow, className }: SearchPanelProps) {
  const named = query ? categories.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())) : categories;
  return (
    <div data-slot="search-panel" className={cn("ez:grid ez:grid-cols-1 ez:gap-x-12 ez:gap-y-4 ez:text-fg", !narrow && named.length > 0 && "ez:md:grid-cols-[8rem_minmax(0,1fr)]", className)}>
      {named.length > 0 && (
        <Group title="카테고리">
          <div className={cn("ez:flex ez:flex-wrap ez:gap-x-8", !narrow && "ez:md:grid ez:md:justify-items-start ez:md:gap-y-1")}>
            {named.map((c) => (
              <NextLink key={c.href} href={c.href} className={cn(line, "ez:min-h-11 ez:md:min-h-8", query ? "ez:text-muted" : "ez:text-fg")}>
                <span>
                  <Typed text={c.label} query={query} />
                </span>
              </NextLink>
            ))}
          </div>
        </Group>
      )}
      {!query && popular && (
        <Group title="인기 상품">
          <div className={cn("ez:grid ez:grid-cols-2 ez:gap-x-3 ez:gap-y-8", narrow ? "ez:md:grid-cols-4" : "ez:md:grid-cols-4 ez:md:gap-x-4")}>{popular}</div>
        </Group>
      )}
      {query && (
        <div className="ez:min-w-0">
          {products.length > 0 && (
            <Group title="상품">
              <div className={cn("ez:mb-4 ez:grid ez:grid-cols-1 ez:gap-x-12 ez:gap-y-3", !narrow && "ez:md:grid-cols-2")}>
                {products.map((p) => (
                  <NextLink key={p.id} href={`/products/${p.id}`} className={cn(line, "ez:gap-3 ez:text-muted")}>
                    <Photo src={p.cover_url} alt="" sizes="56px" dim={p.sold_out} className="ez:aspect-square ez:w-14 ez:shrink-0 ez:rounded-sm" />
                    <span className="ez:min-w-0 ez:flex-1 ez:truncate">
                      <Typed text={p.name} query={query} />
                    </span>
                    <strong className="ez:font-medium ez:text-fg">
                      <Won value={won(p.sale_price)} />
                    </strong>
                  </NextLink>
                ))}
              </div>
            </Group>
          )}
          <NextLink
            href={`${action}?q=${encodeURIComponent(query)}`}
            className={cn(line, "ez:min-h-11 ez:gap-2 ez:text-fg", products.length > 0 && "ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-3")}
          >
            전체 결과 보기
            <Icon name="right" size="sm" />
          </NextLink>
        </div>
      )}
    </div>
  );
}
