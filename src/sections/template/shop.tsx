import { Icon } from "../../components/icon";
import type { SectionProps } from "../../renderer/registry";
import { PhotoCard, PhotoCardBlank } from "../../blocks/photo-card";
import { ButtonLink } from "../../components/button";
import { Link } from "../../components/link";
import { SectionTitle } from "../../components/section-title";
import { cn } from "../../utils/cn";
import { Bar, Pairs, Pic, type Row } from "../kit";
import type { Tile } from "./data";
import { hasCoords, StoreMap } from "../../blocks/store-map";

function GalleryTiles({ items }: { items: (Tile & { count?: number | null })[] }) {
  if (!items.length) {
    return (
      <section data-slot="category-tiles" data-variant="gallery" data-blank="" className="ez:grid ez:grid-cols-2 ez:gap-gutter ez:lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <PhotoCardBlank key={i} photo={<Pic ratio={0.8} tone={i} />} />
        ))}
      </section>
    );
  }
  return (
    <section data-slot="category-tiles" data-variant="gallery" className="ez:grid ez:grid-cols-2 ez:gap-gutter ez:lg:grid-cols-4">
      {items.slice(0, 4).map((t, i) => (
        <PhotoCard key={t.title} href={t.href ?? "/products"} title={t.title} photo={<Pic src={t.image} ratio={0.8} tone={i} />} meta={t.count ? String(t.count) : null} hover="underline" />
      ))}
    </section>
  );
}

export function CategoryTiles({ data, context }: SectionProps<"category_tiles">) {
  const items: (Tile & { count?: number | null })[] = data.items?.length
    ? data.items
    : context.categories.map((c) => ({ title: c.name, image: c.cover_url, href: `/products?category=${c.id}`, count: c.product_count }));
  return <GalleryTiles items={items} />;
}

function Bundle({ items }: { items: (Tile | null)[] }) {
  return (
    <div className="ez:grid ez:grid-cols-3 ez:gap-3 ez:rounded-lg ez:border ez:border-solid ez:border-site-line ez:p-5 ez:lg:gap-gutter ez:lg:p-8">
      {items.map((t, i) =>
        t ? (
          <PhotoCard key={`${t.title}-${i}`} href={t.href ?? "/products"} title={t.title} photo={<Pic src={t.image} alt={t.title} ratio={1} tone={i} />} hover="underline" />
        ) : (
          <PhotoCardBlank key={i} photo={<Pic ratio={1} tone={i} />} />
        ),
      )}
    </div>
  );
}

export function Curation({ data }: SectionProps<"curation">) {
  const items = data.items ?? [];
  return (
    <section data-slot="curation" data-blank={items.length ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <div className="ez:flex ez:items-end ez:justify-between ez:gap-3">
        <SectionTitle className="ez:font-display">기획전</SectionTitle>
        {items.length > 0 && (
          <Link variant="quiet" href="/products" className="ez:shrink-0 ez:text-site-small ez:text-fg">
            전체 보기
          </Link>
        )}
      </div>
      <Bundle items={items.length ? items.slice(0, 3) : [null, null, null]} />
    </section>
  );
}

function mapHref(address: string): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(address)}`;
}

function storeRows(data: SectionProps<"store_info">["data"]): Row[] {
  if (!data.address) {
    return [
      { label: "주소", value: <Bar size="long" /> },
      { label: "영업시간", value: <Bar /> },
      { label: "전화", value: <Bar /> },
    ];
  }
  return [
    { label: "주소", value: data.address },
    ...(data.hours ? [{ label: "영업시간", value: data.hours }] : []),
    ...(data.phone ? [{ label: "전화", value: data.phone }] : []),
  ];
}

function Directions({ address, className }: { address?: string | null; className?: string }) {
  if (!address) return null;
  return (
    <div className="ez:flex ez:gap-2">
      <ButtonLink href={mapHref(address)} target="_blank" rel="noopener noreferrer" variant="outline" size="sm" className={className}>
        길 찾기
      </ButtonLink>
    </div>
  );
}

function StoreTitle({ children }: { children: string }) {
  return <SectionTitle className="ez:font-display">{children}</SectionTitle>;
}

export function StoreInfo({ data, context }: SectionProps<"store_info">) {
  const empty = !data.address;
  const map = !data.image && !empty && hasCoords(data);
  const photo = data.image || empty || map;
  return (
    <section data-slot="store-info" data-blank={empty ? "" : undefined} className="ez:mx-[calc(50%-50vw)] ez:bg-surface-alt ez:text-fg">
      <div className={cn("ez:mx-auto ez:grid ez:max-w-wrap ez:gap-8 ez:px-page ez:py-16 ez:lg:items-center ez:lg:gap-gutter ez:lg:py-24", photo ? "ez:lg:grid-cols-[7fr_5fr]" : "ez:lg:grid-cols-[4fr_8fr]")}>
        {map ? (
          <StoreMap address={data.address} lat={data.lat} lng={data.lng} name={data.title ?? context.storeName} logo={context.logo} className="ez:rounded-lg" />
        ) : photo ? (
          <div className="ez:relative">
            <Pic src={data.image} ratio={1.6} tone={3} />
            {data.title && !empty && (
              <span className="ez:absolute ez:bottom-6 ez:left-6 ez:inline-flex ez:items-center ez:gap-x-2.5 ez:rounded-chip ez:bg-surface ez:py-2 ez:pr-4.5 ez:pl-3 ez:text-site-small ez:font-normal">
                <Icon name="pin" size="sm" className="ez:text-primary" />
                {data.title}
              </span>
            )}
          </div>
        ) : (
          <StoreTitle>매장 안내</StoreTitle>
        )}
        <div className={cn("ez:grid ez:gap-site-title", photo && "ez:lg:pl-14")}>
          {photo && <StoreTitle>매장 안내</StoreTitle>}
          <Pairs rows={storeRows(data)} />
          {!map && <Directions address={data.address} className="ez:bg-surface" />}
        </div>
      </div>
    </section>
  );
}
