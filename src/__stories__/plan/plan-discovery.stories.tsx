import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import NextLink from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { BuyBox } from "../../blocks/buy-box";
import { ProductGallery } from "../../blocks/product-gallery";
import { Button } from "../../components/button";
import { Input } from "../../components/field";
import { Icon } from "../../components/icon";
import { IconButton } from "../../components/icon-button";
import { Photo } from "../../components/photo";
import { Won } from "../../components/price";
import { Sheet } from "../../components/sheet";
import { DetailLayout } from "../../details";
import { CatalogView } from "../../sections/catalog-view/catalog-view";
import { SHOP_DESIGNS } from "../../sections/shop";
import { categoryHref, productView } from "../../sections/shop/shared";
import { SiteFooter } from "../../sections/site-footer/site-footer";
import { SiteHeader } from "../../sections/site-header/site-header";
import { resolveTemplate } from "../../templates";
import { ThemeRoot } from "../../theme/theme-root";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { business, productDetail } from "../fixtures/commerce";
import { detailData } from "../fixtures/templates";

const meta: Meta = { title: "Plan/Discovery", parameters: { layout: "fullscreen" } };
export default meta;

type Badge = "SALE" | "NEW" | "BEST";

const item = (n: string, name: string, list_price: number, sale_price = list_price, sold_out = false): ProductSummary => ({
  id: `f${n}`,
  name,
  list_price,
  sale_price,
  cover_url: `/sample/food/${n}.jpg`,
  sold_out,
  sample: false,
  slot_scope: "none",
});

const ade = item("01", "자몽 에이드 원액", 24000, 19000);
const salad = item("02", "연어 샐러드볼", 13900);
const grape = item("03", "샤인머스캣 1송이", 28000, 22400);
const bread = item("04", "우유 모닝빵 6개", 6000);
const macaron = item("05", "자몽 마카롱 세트", 32000, 27200);
const cake = item("06", "레터링 케이크", 45000);
const choco = item("07", "자몽 초콜릿 4구", 18000, 15300);
const coffee = item("08", "콜롬비아 원두 200g", 16000);
const tea = item("09", "제주 녹차 잎", 21000, 16800);
const bar = item("10", "자몽 그래놀라 바", 12000, 10200);

const all = [ade, salad, grape, bread, macaron, cake, choco, coffee, tea, bar];
const related = [cake, choco, coffee, tea];
const popular = [ade, macaron, tea, grape];
const typed = [ade, macaron, choco, bar];
const filtered = all.filter((p) => p.sale_price < p.list_price && p.sale_price >= 10000 && p.sale_price <= 30000);
const badged = [{ ...cake, sold_out: true }, ade, coffee, bread, macaron, salad, choco, tea];
const badges: Record<string, Badge> = { [ade.id]: "SALE", [coffee.id]: "NEW", [bread.id]: "BEST" };

const categories = [
  { id: "c1", name: "과일청" },
  { id: "c2", name: "디저트" },
  { id: "c3", name: "차 · 커피" },
];

const policies = [
  { key: "returns", title: "교환·반품 안내" },
  { key: "terms", title: "이용약관" },
  { key: "privacy", title: "개인정보처리방침" },
];

const css = `
.plan-row [data-slot="product-grid"] > :last-child > * { scroll-snap-align: none; }
@media (max-width: 767px) {
  .plan-row section > div:last-of-type { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); overflow: visible; }
  .plan-row section > div:last-of-type > * { width: auto; }
  .plan-row.plan-slide section > div:last-of-type { gap: 2rem .75rem; margin-inline: 0; padding-right: 0; }
  .plan-row.plan-slide section > div:last-of-type > * { padding-inline: 0; }
}
[data-plan] { --line: var(--color-site-line, var(--ez-color-site-line)); --tone: var(--ezd-surface-alt); }
[data-plan="d"] { --tone: var(--ezd-stage); }
[data-plan="e"] { --tone: var(--ezd-select); }
[data-plan="f"] { --tone: var(--ezd-stage); }
[data-slot="catalog-view"] h1, .plan-row h2 { font-size: 1.5rem !important; line-height: 2rem !important; font-weight: 400 !important; }
@media (max-width: 767px) { [data-slot="catalog-view"] h1, .plan-row h2 { font-size: 1.375rem !important; } }
[data-slot="product-card"] .ez\\:name-2 { min-height: 0; font-size: 1rem; line-height: 1.5rem; color: var(--ezd-text); }
[data-slot="product-card"] > :last-child:not([data-slot="photo"]) { padding-top: .75rem; row-gap: .25rem; }
[data-plan="b"] [data-slot="product-card"] > :last-child { padding-top: 0; }
[data-slot="product-card"] .ez\\:mt-site-text { margin-top: 0; }
[data-slot="product-card"] :has(> [data-slot="won"]), [data-slot="product-card"] [data-slot="won"] { font-size: 1rem; line-height: 1.5rem; color: var(--ezd-text); }
[data-slot="product-card"] [data-slot="won"], [data-slot="product-card"] .ez-won-unit { font-weight: 500; }
[data-slot="product-card"] .ez\\:text-primary { font-size: 1rem; line-height: 1.5rem; font-weight: 400; color: var(--ezd-muted); }

.only-m { display: none !important; }
@media (max-width: 767px) { .only-d { display: none !important; } .only-m { display: revert !important; } }

.pf-list:not([data-skin="b"]) nav[aria-label="카테고리"] + * { display: none; }
.pf-list:not([data-skin="b"]) h1 + span { display: none; }
.pf-bar { display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
.pf-chips { display: flex; align-items: center; gap: .5rem; }
.pf-end { display: flex; align-items: center; gap: 2rem; white-space: nowrap; }
.pf-sorts { display: flex; gap: 1rem; }
.pf-text { display: inline-flex; align-items: center; gap: .25rem; min-height: 2.75rem; padding: 0; border: 0; background: none; font: inherit; color: var(--ezd-muted); white-space: nowrap; cursor: pointer; }
.pf-text[data-on] { color: var(--ezd-text); }
.pf-chip { display: inline-flex; align-items: center; gap: .5rem; height: 2.25rem; flex-shrink: 0; box-sizing: border-box; padding: 0 .75rem; border: 1px solid var(--line); border-radius: var(--ezd-radius-md); background: none; font: inherit; font-size: .875rem; color: var(--ezd-muted); white-space: nowrap; cursor: pointer; }
.pf-chip[data-on] { color: var(--ezd-text); background: var(--tone); border-color: transparent; }
.pf-reset { display: inline-flex; align-items: center; gap: .25rem; min-height: 2.75rem; flex-shrink: 0; margin-left: .5rem; padding: 0; border: 0; background: none; font: inherit; font-size: .875rem; color: var(--ezd-muted); white-space: nowrap; cursor: pointer; }
.pf-side .pf-chips { flex-wrap: wrap; }
.pf-side .pf-reset { justify-self: start; margin: 0; }
[data-plan="d"] .pf-chip { border-radius: 999px; }
.pf-side { display: grid; gap: .5rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--line); }
.pf-apply > * { height: 2.75rem; border: 1px solid color-mix(in srgb, var(--ezd-muted) 60%, transparent) !important; color: var(--ezd-text); font-weight: 400; }
.pf-panel { display: grid; grid-template-columns: repeat(auto-fill, var(--col, 100%)); align-items: center; column-gap: var(--gap, 1rem); padding-block: .5rem 1rem; }
.pf-side .pf-panel { grid-template-columns: minmax(0, 1fr); row-gap: .75rem; padding-block: .5rem 0; }
.pf-track { position: relative; height: 2rem; margin-inline: .625rem; }
.pf-track::before, .pf-track i { content: ""; position: absolute; top: calc(50% - 1px); height: 2px; border-radius: 2px; }
.pf-track::before { inset-inline: -.625rem; background: var(--line); }
.pf-track i { left: 10.3%; right: 38.5%; background: var(--ezd-primary); }
.pf-track button { position: absolute; top: 50%; width: 1.25rem; height: 1.25rem; padding: 0; transform: translate(-50%, -50%); border: 1px solid var(--ezd-muted); border-radius: 50%; background: var(--ezd-surface); cursor: grab; }
[data-plan="a"] .pf-track button { width: .75rem; border-radius: 0; }
[data-plan="c"] .pf-track button, [data-plan="f"] .pf-track button { border-color: var(--line); box-shadow: 0 2px 8px rgb(0 0 0 / .24); }
[data-plan="d"] .pf-track button { border-color: transparent; box-shadow: 0 0 10px 1px var(--ezd-glow); }
[data-plan="e"] .pf-track button { border-color: transparent; background: var(--ezd-text); }
.pf-pair { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1rem; }
.pf-pair > :last-child { text-align: right; }
.pf-list:not([data-skin="b"]) [data-slot="catalog-bar"] { display: none; }
.pf-sheet { display: grid; gap: 1rem; padding-top: .5rem; }
@media (max-width: 767px) {
  [data-plan="c"] :has(> nav[aria-label="카테고리"]), [data-plan="d"] :has(> nav[aria-label="카테고리"]), [data-plan="e"] :has(> nav[aria-label="카테고리"]) { flex-wrap: wrap; justify-content: flex-end; row-gap: .25rem; }
  [data-plan="c"] nav[aria-label="카테고리"], [data-plan="d"] nav[aria-label="카테고리"], [data-plan="e"] nav[aria-label="카테고리"] { flex: 0 0 calc(100% + var(--ezd-pad) * 2); box-sizing: border-box; }
  .pf-list nav[aria-label="정렬"], .pf-list h1 + span, .pf-list nav .pf-side { display: none; }
  .pf-list nav[aria-label="카테고리"] { max-width: none; }
  .pf-list[data-skin="a"] nav[aria-label="카테고리"] { border: 0; }
  .pf-bar { display: grid; grid-template-columns: minmax(0, 1fr); gap: .25rem; }
  .pf-chips { margin-inline: calc(var(--ezd-pad) * -1); padding-inline: var(--ezd-pad); overflow-x: auto; scrollbar-width: none; }
  .pf-chip { gap: .25rem; }
  .pf-reset { margin-left: 0; }
  .pf-end { justify-content: space-between; }
  .pf-track button { width: 1.75rem; height: 1.75rem; }
}

.pb-off [data-slot="photo"] img { opacity: .38; }
.pb-off [data-slot="photo"] [data-slot="photo-places"]:not([data-plan-badge]) { visibility: hidden; }
.pb { display: inline-flex; align-items: center; height: 1.5rem; padding: 0 .5rem; border-radius: min(var(--ezd-radius-sm), .375rem); font-size: .75rem; line-height: 1; white-space: nowrap; }
[data-plan="d"] .pb, [data-plan="f"] .pb { border-radius: 999px; }
[data-plan="d"] .pb-at { padding: .75rem; }
.pb[data-kind="품절"] { background: var(--ezd-surface); color: var(--ezd-text); }
[data-plan="e"] .pb[data-kind="품절"] { background: var(--ezd-raised); }
.pb[data-kind="SALE"] { background: var(--ezd-primary); color: var(--ezd-on-primary); }
[data-plan="d"] .pb[data-kind="SALE"] { background: var(--ezd-aurora-1); color: var(--ezd-text); }
[data-plan="f"] .pb[data-kind="NEW"] { background: oklch(from var(--ezd-primary) .87 .06 h); color: var(--ezd-text); }
[data-plan="f"] .pb[data-kind="BEST"] { background: var(--ezd-surface); color: var(--ezd-text); box-shadow: inset 0 0 0 1px oklch(from var(--ezd-primary) .8 .07 h); }
[data-plan="f"] .pb[data-kind="품절"] { background: var(--ezd-surface-alt); color: var(--ezd-muted); }
[data-plan]:not([data-plan="f"]) .pb:is([data-kind="NEW"], [data-kind="BEST"]) { background: rgb(255 255 255 / .74); color: #41413f; backdrop-filter: blur(8px); }

[data-searching] { position: relative; }
[data-searching] > :not(.ps-head) { visibility: hidden; }
[data-plan="d"] [data-searching] { border-color: var(--line); }
.ps-head { position: absolute; inset: 0; display: flex; align-items: center; gap: .75rem; padding-inline: inherit; margin: 0; }
.ps-head input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: 0; background: none; color: var(--ezd-text); font: inherit; font-size: 1rem; font-weight: 400; }
.ps-head input::placeholder { color: var(--ezd-muted); opacity: .6; }
.ps-head::after { content: ""; position: absolute; inset-inline: var(--ezd-pad); bottom: .5rem; height: 1px; background: var(--ezd-muted); opacity: .5; }
[data-plan="a"] .ps-head::after, [data-plan="d"] .ps-head::after { display: none; }
.ps-panel { position: absolute; inset-inline: var(--ezd-pad); top: 100%; z-index: 30; background: var(--ezd-surface); border-radius: 0 0 var(--ezd-radius-lg) var(--ezd-radius-lg); }
.ps-in { display: grid; gap: 1rem 3rem; grid-template-columns: 8rem minmax(0, 1fr); box-sizing: border-box; padding: 1rem 2rem 2rem; }
.ps-label { margin: 0 0 .75rem; font-size: .875rem; line-height: 1.25rem; font-weight: 400; color: var(--ezd-muted); }
.ps-cats { display: grid; justify-items: start; gap: .25rem; }
.ps-cat, .ps-hit, .ps-more { display: flex; align-items: center; color: var(--ezd-text); font-size: 1rem; line-height: 1.5rem; text-decoration: none; }
.ps-cat { min-height: 2rem; }
.ps-hits { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .75rem 3rem; }
.ps-in .plan-row section > * { margin-top: 0; padding-top: 0; }
.ps-hit { gap: .75rem; }
.ps-thumb { display: block; flex-shrink: 0; width: 3.5rem; overflow: hidden; border-radius: var(--ezd-radius-sm); }
.ps-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ezd-muted); }
.ps-name mark { background: none; color: var(--ezd-text); }
.ps-hit [data-slot="won"] { font-weight: 500; }
.ps-more { gap: .5rem; box-sizing: border-box; min-height: 2.75rem; margin-top: 1rem; padding-top: .75rem; border-top: 1px solid var(--line); }
.ps-drop { position: absolute; top: calc(100% + .25rem); left: 0; right: 0; z-index: 50; box-sizing: border-box; border: 1px solid var(--line); border-radius: var(--ezd-radius-lg); background: var(--ezd-surface); color: var(--ezd-text); }
.ps-drop .ps-in { grid-template-columns: minmax(0, 1fr); padding: 1rem; }
.ps-drop .ps-label { margin-bottom: .5rem; }
.ps-drop .ps-cats { display: flex; gap: 2rem; }
.ps-drop .ps-hits { grid-template-columns: minmax(0, 1fr); }
.ps-drop .ps-more { padding-top: 1rem; }
.ps-drop .plan-row section > div:last-of-type { column-gap: .75rem; }
.ps-drop [data-slot="product-card"] :is(.ez\\:name-2, .ez\\:text-primary, [data-slot="won"]), .ps-drop [data-slot="product-card"] :has(> [data-slot="won"]) { font-size: .875rem; line-height: 1.25rem; letter-spacing: -.02em; }
@media (max-width: 767px) {
  .ps-panel { inset-inline: 0; min-height: 100vh; border-radius: 0; }
  .ps-in { grid-template-columns: minmax(0, 1fr); padding: 1rem var(--ezd-pad) 3rem; }
  .ps-label { margin-bottom: .5rem; }
  .ps-cats { display: flex; gap: 2rem; }
  .ps-cat { min-height: 2.75rem; }
  .ps-hits { grid-template-columns: minmax(0, 1fr); }
}
`;

function Shell({ letter, children, over, search }: { letter: string; children: ReactNode; over?: boolean; search?: ReactNode }) {
  const t = resolveTemplate("shop", letter);
  return (
    <ThemeRoot template={t}>
      <style>{css}</style>
      <div data-plan={letter} style={{ margin: -16, background: "var(--ezd-surface)", color: "var(--ezd-text)", fontFamily: "var(--ezd-font-body)" }}>
        <div style={{ position: "relative", zIndex: 40 }}>
          <SiteHeader name="스토어 이름" variant={t.header} main="shop" cartCount={2} categories={categories} />
          {search}
        </div>
        <div style={{ position: "relative" }}>
          <main className="ez:mx-auto ez:grid ez:w-full ez:max-w-wrap ez:px-page ez:py-8">{children}</main>
          {over && <div className="ez:bg-overlay" style={{ position: "absolute", inset: 0, zIndex: 20 }} />}
        </div>
        <SiteFooter storeName="스토어 이름" business={business} hosting="몰닷" policies={policies} main="shop" skin={t.skin} />
      </div>
    </ThemeRoot>
  );
}

function SkinRow({ letter, title, items }: { letter: string; title: string | null; items: ProductSummary[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = resolveTemplate("shop", letter);
  const Row = SHOP_DESIGNS[t.skin as keyof typeof SHOP_DESIGNS].sections.product_grid as ComponentType<Record<string, unknown>>;
  useLayoutEffect(() => {
    const root = ref.current;
    const head = root?.querySelector<HTMLElement>("h2");
    if (!root || !head) return;
    if (title) head.textContent = title;
    else (head.closest("section > div") as HTMLElement | null)?.style.setProperty("display", "none");
    root.querySelectorAll("a").forEach((a) => {
      if (a.textContent?.trim() === "전체 보기") (a.parentElement?.children.length === 1 ? a.parentElement : a).style.display = "none";
    });
  }, [title]);
  return (
    <div ref={ref} data-plan-row="" className={cn("plan-row", !["a", "b"].includes(letter) && "plan-slide")}>
      <Row data={{ count: 4 }} context={{ products: items, categories, faqs: [], shipping: null, storeName: "스토어 이름" }} grid={{ m: 2, pc: 4, ratio: 0.8 }} />
    </div>
  );
}

function RelatedPage({ letter }: { letter: string }) {
  const t = resolveTemplate("shop", letter);
  const slots = [...t.detail.filter((s) => s.kind !== "related"), { kind: "related", full: true } as (typeof t.detail)[number]];
  const product = { ...productDetail, ...macaron, option_name: "구성", variants: [{ id: "v1", label: "6구", price: 27200, in_stock: true, arrivals: 0 }, { id: "v2", label: "12구", price: 49000, in_stock: true, arrivals: 0 }] };
  return (
    <Shell letter={letter}>
      <DetailLayout
        slots={slots}
        data={{
          ...detailData,
          info: [
            { title: "상품 정보 고시", node: null },
            { title: "배송", node: null },
            { title: "교환 · 반품", node: null },
          ],
        }}
        nodes={{
          gallery: <ProductGallery images={[macaron.cover_url, cake.cover_url, choco.cover_url]} name={macaron.name} />,
          buy: <BuyBox product={product} addAction={async () => ({ ok: true })} />,
          body: (
            <div style={{ maxWidth: 744, marginInline: "auto" }}>
              <Photo src={macaron.cover_url} alt={macaron.name} sizes="744px" />
            </div>
          ),
          related: <SkinRow letter={letter} title="관련 상품" items={related} />,
        }}
      />
    </Shell>
  );
}

const sorts = [
  { label: "신상품순", href: "/products", on: true },
  { label: "인기순", href: "/products?sort=popular" },
  { label: "낮은 가격순", href: "/products?sort=price_asc" },
  { label: "높은 가격순", href: "/products?sort=price_desc" },
];

const tabs = [
  { label: "전체", href: "/products", on: true },
  { label: "과일청", href: "/products?category=c1", count: 3 },
  { label: "디저트", href: "/products?category=c2", count: 5 },
  { label: "차 · 커피", href: "/products?category=c3", count: 2 },
];

function List({ letter, products, count = products.length }: { letter: string; products: ProductSummary[]; count?: number }) {
  const t = resolveTemplate("shop", letter);
  return (
    <CatalogView
      skin={t.skin}
      title="전체 상품"
      count={count}
      crumbs={[{ label: "홈", href: "/" }]}
      chips={tabs}
      sorts={sorts}
      products={products}
    />
  );
}

function BadgePage({ letter }: { letter: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<{ el: HTMLElement; kind: string }[]>([]);
  useEffect(() => {
    const kinds: Record<string, string> = { ...badges, [cake.id]: "품절" };
    const made = Object.entries(kinds).flatMap(([id, kind]) => {
      const card = ref.current?.querySelector(`a[href="/products/${id}"]`)?.closest('[data-slot="product-card"]');
      const photo = card?.querySelector('[data-slot="photo"]');
      if (!card || !photo) return [];
      if (kind === "품절") card.classList.add("pb-off");
      const el = document.createElement("span");
      el.dataset.planBadge = "";
      el.className = "ez:absolute ez:inset-0 ez:block";
      photo.appendChild(el);
      return [{ el, kind }];
    });
    setSpots(made);
    return () => made.forEach((m) => m.el.remove());
  }, []);
  return (
    <Shell letter={letter}>
      <div ref={ref}>
        <List letter={letter} products={badged} />
      </div>
      {spots.map(({ el, kind }) =>
        createPortal(
          <span className="pb-at ez:flex ez:p-2">
            <span className="pb" data-kind={kind}>
              {kind}
            </span>
          </span>,
          el,
          kind,
        ),
      )}
    </Shell>
  );
}

function PriceRange() {
  return (
    <>
      <div className="pf-track">
        <i />
        <button type="button" role="slider" aria-label="최소 가격" aria-valuemin={6000} aria-valuemax={45000} aria-valuenow={10000} style={{ left: "10.3%" }} />
        <button type="button" role="slider" aria-label="최대 가격" aria-valuemin={6000} aria-valuemax={45000} aria-valuenow={30000} style={{ left: "61.5%" }} />
      </div>
      <div className="pf-pair">
        <Input aria-label="최소 가격 입력" inputMode="numeric" defaultValue="10,000원" />
        <Input aria-label="최대 가격 입력" inputMode="numeric" defaultValue="30,000원" />
      </div>
      <div className="pf-apply">
        <Button variant="outline" block>
          적용
        </Button>
      </div>
    </>
  );
}

const priceValue = "1만원 – 3만원";

function Reset() {
  return (
    <button type="button" className="pf-reset">
      초기화
    </button>
  );
}

function Chips({ price, aside }: { price?: boolean; aside?: boolean }) {
  return (
    <div className="pf-chips">
      <button type="button" className="pf-chip" data-on="" aria-label={`가격 ${priceValue}`} aria-expanded={Boolean(price)}>
        {priceValue}
        <Icon name="x" size="sm" />
      </button>
      <button type="button" className="pf-chip" data-on="" aria-pressed="true">
        할인 중
        <Icon name="x" size="sm" />
      </button>
      <button type="button" className="pf-chip" aria-pressed="false">
        품절 제외
      </button>
      {!aside && <Reset />}
    </div>
  );
}

function Toolbar({ letter, price }: { letter: string; price?: boolean }) {
  const menu = (
    <button type="button" className="pf-text" data-on="" aria-label="정렬">
      {sorts[0].label}
      <Icon name="down" size="sm" />
    </button>
  );
  return (
    <div className="pf-bar ez:text-site-body">
      <Chips price={price} />
      <div className="pf-end">
        <span style={{ color: "var(--ezd-muted)" }}>{filtered.length}개</span>
        {["a", "f"].includes(letter) ? (
          <>
            <nav aria-label="정렬 순서" className="pf-sorts only-d">
              {sorts.map((o) => (
                <NextLink key={o.href} href={o.href} className="pf-text ez:no-underline" data-on={o.on ? "" : undefined}>
                  {o.label}
                </NextLink>
              ))}
            </nav>
            <span className="only-m">{menu}</span>
          </>
        ) : (
          menu
        )}
      </div>
    </div>
  );
}

function SideFilter({ price }: { price?: boolean }) {
  return (
    <div className="pf-side ez:text-site-body">
      <Chips price={price} aside />
      {price && (
        <div className="pf-panel">
          <PriceRange />
        </div>
      )}
      <Reset />
    </div>
  );
}

function FilterPage({ letter, price, sheet }: { letter: string; price?: boolean; sheet?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hosts, setHosts] = useState<{ bar: HTMLElement; side: HTMLElement | null } | null>(null);
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const aside = letter === "b";
  useEffect(() => {
    const root = ref.current;
    const grid = root?.querySelector('[data-slot="product-card"]')?.parentElement;
    const before = aside ? grid : grid?.parentElement;
    if (!root || !before) return;
    const bar = document.createElement("div");
    bar.style.cssText = `min-width:0;margin-top:${aside ? 0 : ".75rem"};margin-bottom:${aside ? "1rem" : "-.5rem"}`;
    if (aside) bar.className = "only-m";
    before.parentElement?.insertBefore(bar, before);
    const side = aside ? document.createElement("div") : null;
    if (side) root.querySelector('nav[aria-label="카테고리"]')?.appendChild(side);
    const card = root.querySelector('[data-slot="product-card"]');
    if (card && grid) {
      bar.style.setProperty("--col", `${Math.floor(card.getBoundingClientRect().width)}px`);
      bar.style.setProperty("--gap", getComputedStyle(grid).columnGap);
    }
    setHosts({ bar, side });
    return () => {
      bar.remove();
      side?.remove();
    };
  }, [aside]);
  return (
    <Shell letter={letter}>
      <div ref={ref} className="pf-list" data-skin={letter}>
        <List letter={letter} products={filtered} />
      </div>
      {hosts &&
        createPortal(
          <>
            <Toolbar letter={letter} price={price} />
            {price && !aside && (
              <div className="pf-panel ez:text-site-body">
                <PriceRange />
              </div>
            )}
          </>,
          hosts.bar,
        )}
      {hosts?.side && createPortal(<SideFilter price={price} />, hosts.side)}
      <div ref={setBox} />
      {sheet && box && (
        <Sheet open title="가격" onOpenChange={() => {}} container={box}>
          <div className="pf-sheet">
            <PriceRange />
          </div>
        </Sheet>
      )}
    </Shell>
  );
}

function Typed({ name, query }: { name: string; query: string }) {
  const [head, ...rest] = name.split(query);
  return rest.length ? (
    <>
      {head}
      <mark>{query}</mark>
      {rest.join(query)}
    </>
  ) : (
    <>{name}</>
  );
}

function Thumb({ src }: { src: string | null }) {
  return (
    <span className="ps-thumb">
      <Photo src={src} alt="" sizes="56px" className="ez:aspect-square" />
    </span>
  );
}

function SearchBody({ letter, query }: { letter: string; query?: string }) {
  if (query) {
    return (
      <div className="ps-in">
        <div>
          <h2 className="ps-label">카테고리</h2>
          <div className="ps-cats">
            <NextLink href={categoryHref("c1-1")} className="ps-cat">
              <span className="ps-name">
                <Typed name="자몽청" query={query} />
              </span>
            </NextLink>
          </div>
        </div>
        <div>
          <h2 className="ps-label">상품</h2>
          <div className="ps-hits">
            {typed.map(productView).map((v) => (
              <NextLink key={v.href} href={v.href} className="ps-hit">
                <Thumb src={v.cover} />
                <span className="ps-name">
                  <Typed name={v.name} query={query} />
                </span>
                <Won value={v.price} />
              </NextLink>
            ))}
          </div>
          <NextLink href={`/products?q=${query}`} className="ps-more">
            전체 결과 보기
            <Icon name="right" size="sm" />
          </NextLink>
        </div>
      </div>
    );
  }
  return (
    <div className="ps-in">
      <div>
        <h2 className="ps-label">카테고리</h2>
        <div className="ps-cats" data-all="">
          {categories.map((c) => (
            <NextLink key={c.id} href={categoryHref(c.id)} className="ps-cat">
              {c.name}
            </NextLink>
          ))}
        </div>
      </div>
      <div style={{ minWidth: 0 }}>
        <h2 className="ps-label">인기 상품</h2>
        <SkinRow letter={letter} title={null} items={popular} />
      </div>
    </div>
  );
}

function SearchPage({ letter, query }: { letter: string; query?: string }) {
  const [row, setRow] = useState<HTMLElement | null>(null);
  const [form, setForm] = useState<HTMLElement | null>(null);
  const field = letter === "b";
  useEffect(() => {
    const wide = typeof window.matchMedia === "function" && window.matchMedia("(min-width: 1024px)").matches;
    const header = document.querySelector<HTMLElement>('[data-slot="site-header"]');
    if (field && wide) {
      const el = header?.querySelector<HTMLElement>('form[role="search"]');
      if (!el) return;
      el.style.position = "relative";
      const input = el.querySelector("input");
      if (input && query) input.value = query;
      const id = requestAnimationFrame(() => setForm(el));
      return () => cancelAnimationFrame(id);
    }
    const el = header?.querySelector<HTMLElement>(".ez\\:group");
    if (!el) return;
    el.dataset.searching = "";
    const id = requestAnimationFrame(() => setRow(el));
    return () => cancelAnimationFrame(id);
  }, [field, query]);
  return (
    <Shell
      letter={letter}
      over
      search={
        row && (
          <div className="ps-panel" data-plan-hits={query ? "" : undefined}>
            <SearchBody letter={letter} query={query} />
          </div>
        )
      }
    >
      <List letter={letter} products={all} />
      {row &&
        createPortal(
          <form role="search" className="ps-head">
            <Icon name="search" size="lg" />
            <input aria-label="상품 검색" placeholder="검색" defaultValue={query} />
            <IconButton aria-label="닫기" tone="fg">
              <Icon name="x" />
            </IconButton>
          </form>,
          row,
        )}
      {form &&
        createPortal(
          <div className="ps-drop">
            <SearchBody letter={letter} query={query} />
          </div>,
          form,
        )}
    </Shell>
  );
}

const rel = (letter: string): StoryObj => ({ name: `관련 상품 · ${letter}`, render: () => <RelatedPage letter={letter} /> });
const badge = (letter: string): StoryObj => ({ name: `카드 배지 · ${letter}`, render: () => <BadgePage letter={letter} /> });
const filter = (letter: string, more: { price?: boolean; sheet?: boolean } = {}): StoryObj => ({ name: `목록 필터 · ${letter}${more.price ? " · 가격" : more.sheet ? " · 시트" : ""}`, render: () => <FilterPage letter={letter} {...more} /> });
const search = (letter: string, query?: string): StoryObj => ({ name: `검색 · ${letter}${query ? " · 입력 중" : ""}`, render: () => <SearchPage letter={letter} query={query} /> });

export const RelA = rel("a");
export const BadgeA = badge("a");
export const FilterA = filter("a");
export const FilterPriceA = filter("a", { price: true });
export const SearchA = search("a");
export const SearchTypingA = search("a", "자몽");
export const RelB = rel("b");
export const BadgeB = badge("b");
export const FilterB = filter("b");
export const FilterPriceB = filter("b", { price: true });
export const SearchB = search("b");
export const SearchTypingB = search("b", "자몽");
export const RelC = rel("c");
export const BadgeC = badge("c");
export const FilterC = filter("c");
export const FilterPriceC = filter("c", { price: true });
export const SearchC = search("c");
export const SearchTypingC = search("c", "자몽");
export const RelD = rel("d");
export const BadgeD = badge("d");
export const FilterD = filter("d");
export const FilterPriceD = filter("d", { price: true });
export const SearchD = search("d");
export const SearchTypingD = search("d", "자몽");
export const RelE = rel("e");
export const BadgeE = badge("e");
export const FilterE = filter("e");
export const FilterPriceE = filter("e", { price: true });
export const SearchE = search("e");
export const SearchTypingE = search("e", "자몽");
export const RelF = rel("f");
export const BadgeF = badge("f");
export const FilterF = filter("f");
export const FilterPriceF = filter("f", { price: true });
export const SearchF = search("f");
export const SearchTypingF = search("f", "자몽");
export const FilterSheetA = filter("a", { sheet: true });
export const FilterSheetE = filter("e", { sheet: true });
