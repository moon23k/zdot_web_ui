import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "../../components/icon";
import { Photo } from "../../components/photo";
import { Won } from "../../components/price";
import { mapHref } from "../../sections/class/shared";
import { paragraphs, telHref } from "../../sections/landing/shared";
import { NEIGHBOR_STORES_TITLE } from "../../sections/neighbor-stores";
import { ScopedRoot, scopedVars } from "../../theme/theme-root";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { legalFacts, termLinks } from "../../sections/shop/shared";
import { BrandFooter } from "./brand-footer";
import { ShareButton } from "./share-button";
import type { BrandLegal, BrandLinks, BrandPage, BrandVisit } from "./types";

export const BRAND_LABEL = {
  story: "STORY",
  signature: "SIGNATURE",
  scenes: "EVERYDAY",
  visit: "VISIT",
  neighbors: NEIGHBOR_STORES_TITLE,
  courses: "우리 동네 요일 코스",
  shop: "스토어 둘러보기",
  address: "주소",
  hours: "영업시간",
  closed: "쉬는 날",
  open: "영업 중",
  business: "사업자 정보",
  privacy: "개인정보처리방침",
} as const;

const BRAND_ID = { story: "story", signature: "signature", visit: "visit" } as const;

const CONTACT_LABEL = { phone: "전화", map: "지도", instagram: "인스타그램", kakao: "카카오톡 채널", booking: "네이버 예약" } as const;

const OUTER = ["--ezd-surface", "--ezd-surface-alt", "--ezd-text", "--ezd-muted", "--ezd-primary", "--ezd-on-primary", "--ezd-primary-hover", "--ezd-primary-tint", "--ezd-primary-border", "--ezd-point-soft"];

const VEIL = { "--ez-color-site-line": 16, "--ez-color-hairline": 14, "--ez-color-border": 16 } as const;

const HERO_PHOTOS = 3;

const clean = (value: string) => value.replace(/[<>{};]/g, "");

function outerCss(vars: Record<string, string>): string {
  const text = vars["--ezd-text"];
  const veils = Object.entries(VEIL).map(([name, share]) => `${name}:color-mix(in srgb, ${text} ${share}%, transparent)`);
  const own = OUTER.filter((name) => vars[name]).map((name) => `${name}:${vars[name]}`);
  return `.ez-root:has(> .ez-main [data-slot="brand-landing"]){${[...own, ...veils].map(clean).join(";")}}`;
}

function external(value: string, base: string, domain: string): string {
  const v = value.trim();
  if (/^https?:/i.test(v)) return v;
  if (v.includes("/") || v.includes(domain)) return `https://${v.replace(/^\/+/, "")}`;
  return `${base}${v.replace(/^@/, "")}`;
}

type Contact = { key: string; icon: IconName; label: string; href: string; out: boolean };

function contactsOf(links: BrandLinks, visit: BrandVisit | null): Contact[] {
  const list: (Contact | null)[] = [
    links.phone?.trim() ? { key: "phone", icon: "phone", label: CONTACT_LABEL.phone, href: telHref(links.phone), out: false } : null,
    visit?.address?.trim() ? { key: "map", icon: "pin", label: CONTACT_LABEL.map, href: mapHref(visit.address), out: true } : null,
    links.instagram?.trim() ? { key: "instagram", icon: "instagram", label: CONTACT_LABEL.instagram, href: external(links.instagram, "https://www.instagram.com/", "instagram.com"), out: true } : null,
    links.kakao?.trim() ? { key: "kakao", icon: "chat", label: CONTACT_LABEL.kakao, href: external(links.kakao, "https://pf.kakao.com/", "kakao.com"), out: true } : null,
    links.naver_booking?.trim() ? { key: "booking", icon: "calendar", label: CONTACT_LABEL.booking, href: external(links.naver_booking, "https://booking.naver.com/", "naver.com"), out: true } : null,
  ];
  return list.filter((c): c is Contact => c !== null);
}

function Contacts({ items, className }: { items: Contact[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul data-slot="brand-contacts" className={cn("ez:m-0 ez:flex ez:list-none ez:flex-wrap ez:justify-center ez:gap-3.5 ez:p-0", className)}>
      {items.map((c) => (
        <li key={c.key}>
          <a
            href={c.href}
            aria-label={c.label}
            {...(c.out ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn("ez:inline-flex ez:size-13 ez:items-center ez:justify-center ez:rounded-full ez:border ez:border-solid ez:border-fg/30 ez:text-fg ez:no-underline ez:hover:border-fg", focusRing)}
          >
            <Icon name={c.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function metaLine(meta: BrandPage["meta"]): string | null {
  const parts = [meta.industry, meta.area].map((v) => v?.trim()).filter((v): v is string => Boolean(v));
  return parts.length ? parts.join(" · ").toUpperCase() : null;
}

function scenesLabel(name: string): string {
  return scriptOf(name) === "latin" ? `${name.toUpperCase()} IN ${BRAND_LABEL.scenes}` : BRAND_LABEL.scenes;
}

function Label({ children }: { children: ReactNode }) {
  return <h2 className="ez:m-0 ez:mb-4.5 ez:font-body ez:brand-label ez:font-normal ez:text-fg/60 ez:lg:pt-1.5">{children}</h2>;
}

const wrap = "ez:mx-auto ez:w-full ez:max-w-2xl ez:px-7 ez:lg:max-w-5xl ez:lg:px-10";

function Section({ id, label, slot, children, bleed }: { id?: string; label: ReactNode; slot: string; children: ReactNode; bleed?: ReactNode }) {
  return (
    <section id={id} data-slot={slot} className="ez:pt-14 ez:pb-2 ez:lg:pt-24">
      <div className={cn(wrap, "ez:lg:grid ez:lg:grid-cols-4 ez:lg:gap-10")}>
        <Label>{label}</Label>
        <div className="ez:min-w-0 ez:lg:col-span-3">{children}</div>
      </div>
      {bleed}
    </section>
  );
}

function Logo({ name, src, className }: { name: string; src: string | null; className?: string }) {
  if (!src) {
    return (
      <span data-script={scriptOf(name)} className={cn("ez:flex ez:items-center ez:justify-center ez:px-7 ez:font-display ez:text-site-display-sm ez:font-normal ez:text-fg ez:lg:text-site-display", className)}>
        {name}
      </span>
    );
  }
  return (
    <span className={cn("ez:relative ez:block ez:w-full", className)}>
      <Image src={src} alt={name} fill unoptimized preload sizes="(max-width: 1024px) 100vw, 50vw" className="ez:object-contain" />
    </span>
  );
}

function ShopLink({ href, className }: { href: string; className?: string }) {
  return (
    <NextLink
      href={href}
      data-slot="brand-shop"
      className={cn("ez:inline-flex ez:items-center ez:justify-center ez:gap-2 ez:rounded-button ez:bg-primary ez:text-site-body ez:text-on-primary ez:no-underline ez:hover:bg-primary-hover", focusRing, className)}
    >
      {BRAND_LABEL.shop}
      <Icon name="right" size="sm" />
    </NextLink>
  );
}

function HeroPhotos({ urls, name }: { urls: string[]; name: string }) {
  if (!urls.length) return null;
  const cell = "ez:relative ez:min-h-0 ez:overflow-hidden ez:rounded-sm";
  return (
    <div data-slot="brand-cover" className={cn("ez:hidden ez:gap-2.5 ez:p-2.5 ez:lg:grid", urls.length > 1 && "ez:grid-rows-2", urls.length > 2 && "ez:grid-cols-2")}>
      {urls.map((url, i) => (
        <div key={url} className={cn(cell, urls.length > 2 && i === 0 && "ez:col-span-2")}>
          <Image src={url} alt={i === 0 ? name : ""} fill unoptimized sizes="50vw" className="ez:object-cover" />
        </div>
      ))}
    </div>
  );
}

function Signature({ items }: { items: BrandPage["signature"] }) {
  return (
    <ul className={cn("ez:m-0 ez:grid ez:list-none ez:grid-cols-2 ez:gap-x-3 ez:gap-y-3.5 ez:p-0 ez:lg:gap-x-6 ez:lg:gap-y-10", items.length === 4 ? "ez:lg:grid-cols-4" : "ez:lg:grid-cols-3")}>
      {items.map((p, i) => {
        const sale = p.sale_price !== null && p.sale_price < p.price;
        return (
          <li key={p.id} className="ez:min-w-0">
            <NextLink href={p.url} className={cn("ez:group ez:block ez:text-fg ez:no-underline", focusRing)}>
              {p.image_url ? (
                <span className="ez:relative ez:block ez:aspect-4/5 ez:overflow-hidden ez:rounded-sm">
                  <Image src={p.image_url} alt={p.name} fill unoptimized sizes="(max-width: 1024px) 50vw, 300px" className="ez:object-cover" />
                </span>
              ) : (
                <Photo src={null} alt={p.name} tone={i} className="ez:aspect-4/5 ez:rounded-sm" />
              )}
              <span data-script={scriptOf(p.name)} className="ez:mt-2.5 ez:block ez:text-site-note ez:font-normal ez:group-hover:underline ez:underline-offset-4">
                {p.name}
              </span>
              <span className="ez:mt-0.5 ez:flex ez:items-baseline ez:gap-1.5 ez:text-site-note">
                <span className="ez:text-fg/65">
                  <Won amount={sale ? p.sale_price : p.price} />
                </span>
                {sale && <s className="ez:text-fg/40"><Won amount={p.price} /></s>}
              </span>
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}

const row = "ez:flex ez:items-baseline ez:justify-between ez:gap-6 ez:border-0 ez:border-t ez:border-solid ez:border-fg/15 ez:py-4 ez:text-site-body ez:last:border-b";

function Visit({ visit, contacts }: { visit: BrandVisit; contacts: Contact[] }) {
  const hours = visit.hours?.trim() || null;
  const rows: [string, ReactNode][] = [];
  if (visit.address?.trim()) rows.push([BRAND_LABEL.address, visit.address]);
  if (hours || visit.open_now) {
    rows.push([
      BRAND_LABEL.hours,
      <>
        {visit.open_now && (
          <span data-slot="brand-open" className="ez:inline-flex ez:items-center ez:gap-1.5">
            <i aria-hidden="true" className="ez:size-1.5 ez:rounded-full ez:bg-success" />
            {BRAND_LABEL.open}
          </span>
        )}
        {visit.open_now && hours ? " · " : null}
        {hours}
      </>,
    ]);
  }
  if (visit.closed?.trim()) rows.push([BRAND_LABEL.closed, visit.closed]);
  return (
    <>
      <dl className="ez:m-0">
        {rows.map(([label, value]) => (
          <div key={label} className={row}>
            <dt className="ez:shrink-0 ez:text-fg/60">{label}</dt>
            <dd className="ez:m-0 ez:text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <Contacts items={contacts} className="ez:mt-8 ez:hidden ez:justify-start ez:lg:flex" />
    </>
  );
}

function Neighbors({ items }: { items: NonNullable<NonNullable<BrandPage["neighbors"]>["items"]> }) {
  return (
    <ul className="ez:m-0 ez:list-none ez:p-0">
      {items.map((s, i) => (
        <li key={`${s.url}-${i}`} className={cn(row, "ez:block ez:p-0")}>
          <a href={s.url} className={cn("ez:flex ez:items-baseline ez:justify-between ez:gap-6 ez:py-4 ez:text-fg ez:no-underline", focusRing)}>
            <span className="ez:flex ez:min-w-0 ez:items-baseline ez:gap-2.5">
              <span data-script={scriptOf(s.name)} className="ez:truncate">{s.name}</span>
              {s.dong && <span className="ez:shrink-0 ez:text-site-note ez:text-fg/60">{s.dong}</span>}
            </span>
            <span className="ez:shrink-0 ez:text-site-note ez:text-primary">{s.perk}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Courses({ items }: { items: NonNullable<BrandPage["courses"]> }) {
  return (
    <ol className="ez:m-0 ez:mt-1 ez:flex ez:list-none ez:p-0">
      {items.map((c, i) => {
        const body = (
          <>
            <span className="ez:relative ez:mx-auto ez:block ez:size-15 ez:overflow-hidden ez:rounded-full ez:border ez:border-solid ez:border-fg/10 ez:bg-surface-alt">
              {c.image_url && <Image src={c.image_url} alt="" fill unoptimized sizes="60px" className="ez:object-cover" />}
            </span>
            <span className="ez:mt-2.5 ez:block ez:font-display ez:text-site-item ez:font-normal">{c.day}</span>
            <span data-script={scriptOf(c.name)} className="ez:mt-0.5 ez:block ez:truncate ez:text-site-badge ez:font-normal ez:text-fg/65">{c.name}</span>
          </>
        );
        return (
          <li key={`${c.day}-${i}`} className="ez:relative ez:min-w-0 ez:flex-1 ez:text-center">
            {i < items.length - 1 && <span aria-hidden="true" className="ez:absolute ez:top-7.5 ez:left-3/5 ez:-right-2/5 ez:h-px ez:bg-fg/25" />}
            {c.url ? (
              <a href={c.url} className={cn("ez:relative ez:block ez:px-1 ez:text-fg ez:no-underline", focusRing)}>
                {body}
              </a>
            ) : (
              <span className="ez:relative ez:block ez:px-1">{body}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function legalOf({ storeName, business, hosting, policies }: BrandLegal) {
  const f = legalFacts(storeName, business, hosting);
  const facts = [
    f.ceo && `대표자 ${f.ceo}`,
    f.address && `주소 ${f.address}`,
    f.phone && `전화 ${f.phone}`,
    f.email && `이메일 ${f.email}`,
    f.registration && `사업자등록번호 ${f.registration}`,
    f.mailOrderExempt ? "통신판매업 신고 면제" : f.mailOrder && `통신판매업 신고번호 ${f.mailOrder}`,
    `호스팅 제공 ${f.hosting}`,
  ].filter((v): v is string => Boolean(v));
  const links = termLinks(policies, (key) => `/policy/${key}`, business).map((l) => (l.strong ? { ...l, label: BRAND_LABEL.privacy } : l));
  return { title: `${f.name} ${BRAND_LABEL.business}`, links, facts };
}

export function BrandLanding({ brand, shopHref = "/shop", legal }: { brand: BrandPage; shopHref?: string; legal?: BrandLegal | null }) {
  const vars = scopedVars(brand.design);
  const meta = metaLine(brand.meta);
  const tagline = brand.tagline?.trim() || null;
  const story = paragraphs(brand.intro);
  const contacts = contactsOf(brand.links, brand.visit);
  const visit = brand.visit && (brand.visit.address?.trim() || brand.visit.hours?.trim() || brand.visit.closed?.trim() || brand.visit.open_now) ? brand.visit : null;
  const neighbors = brand.neighbors?.items?.length ? brand.neighbors.items : null;
  const courses = brand.courses?.length ? brand.courses : null;
  const photos = [brand.cover?.url, ...brand.scenes.map((s) => s.url), ...brand.signature.map((p) => p.image_url)]
    .filter((url, i, all): url is string => Boolean(url) && all.indexOf(url) === i)
    .slice(0, HERO_PHOTOS);
  const sceneInHero = brand.scenes.every((s) => photos.includes(s.url));
  const nav: { href: string; label: string }[] = [
    story.length ? { href: `#${BRAND_ID.story}`, label: BRAND_LABEL.story } : null,
    brand.signature.length ? { href: `#${BRAND_ID.signature}`, label: BRAND_LABEL.signature } : null,
    visit ? { href: `#${BRAND_ID.visit}`, label: BRAND_LABEL.visit } : null,
  ].filter((n) => n !== null);
  return (
    <ScopedRoot design={brand.design} slot="brand-landing" className="ez:relative ez:bg-surface ez:font-body ez:text-fg">
      <style>{outerCss(vars)}</style>
      <header className={cn("ez:absolute ez:inset-x-0 ez:top-0 ez:z-10 ez:hidden ez:h-18 ez:items-center ez:justify-between ez:px-12 ez:lg:flex", photos.length ? "ez:lg:right-1/2" : "")}>
        <span data-script={scriptOf(brand.name)} className="ez:brand-label ez:text-fg">
          {brand.name.toUpperCase()}
        </span>
        {nav.length > 0 && (
          <nav aria-label={brand.name} className="ez:flex ez:gap-7">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={cn("ez:brand-label ez:text-fg ez:no-underline ez:hover:text-fg/60", focusRing)}>
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <section data-slot="brand-hero" className={cn("ez:lg:grid ez:lg:h-svh ez:lg:min-h-160", photos.length ? "ez:lg:grid-cols-2" : "ez:lg:grid-cols-1")}>
        <div className="ez:flex ez:flex-col ez:items-center ez:pt-18 ez:pb-10 ez:text-center ez:lg:justify-center ez:lg:p-15">
          <h1 className="ez:m-0 ez:w-full ez:font-display ez:text-site-heading ez:font-normal">
            <Logo name={brand.name} src={brand.logo_url} className={brand.logo_url ? "ez:h-70 ez:lg:h-95" : "ez:min-h-40 ez:lg:min-h-60"} />
          </h1>
          {meta && <p className="ez:m-0 ez:mt-2 ez:font-body ez:brand-label ez:text-fg/70">{meta}</p>}
          {tagline && (
            <p data-script={scriptOf(tagline)} className="ez:m-0 ez:mx-8 ez:mt-7 ez:font-display ez:text-site-heading ez:font-normal ez:whitespace-pre-line ez:lg:text-site-title ez:lg:font-normal ez:lg:whitespace-normal">
              {tagline}
            </p>
          )}
          <Contacts items={contacts} className="ez:mt-7.5 ez:lg:hidden" />
          <div className="ez:mt-9 ez:hidden ez:items-center ez:gap-3 ez:lg:flex">
            <ShopLink href={shopHref} className="ez:h-13 ez:px-7" />
            <ShareButton url={brand.share.url} title={brand.name} text={tagline} className="ez:size-13" />
          </div>
        </div>
        <HeroPhotos urls={photos} name={brand.name} />
      </section>
      {story.length > 0 && (
        <Section id={BRAND_ID.story} slot="brand-story" label={BRAND_LABEL.story}>
          <div className="ez:grid ez:gap-5">
            {story.map((p) => (
              <p key={p} data-script={scriptOf(p)} className="ez:m-0 ez:font-display ez:text-site-item ez:leading-8 ez:font-normal ez:whitespace-pre-line ez:lg:text-site-heading ez:lg:leading-10">
                {p}
              </p>
            ))}
          </div>
        </Section>
      )}
      {brand.signature.length > 0 && (
        <Section id={BRAND_ID.signature} slot="brand-signature" label={BRAND_LABEL.signature}>
          <Signature items={brand.signature} />
        </Section>
      )}
      {brand.scenes.length > 0 && (
        <section data-slot="brand-scenes" className={cn("ez:pt-14", sceneInHero && "ez:lg:hidden")}>
          <div className={wrap}>
            <Label>{scenesLabel(brand.name)}</Label>
          </div>
          <ul className="ez:m-0 ez:flex ez:list-none ez:snap-x ez:snap-mandatory ez:gap-3 ez:overflow-x-auto ez:scroll-px-7 ez:px-7 ez:py-0 ez:lg:mx-auto ez:lg:max-w-5xl ez:lg:px-10">
            {brand.scenes.map((s) => (
              <li key={s.scene} className="ez:relative ez:h-75 ez:w-62.5 ez:shrink-0 ez:snap-start ez:overflow-hidden ez:rounded-sm ez:lg:h-96 ez:lg:w-80">
                <Image src={s.url} alt={s.label} fill unoptimized sizes="320px" className="ez:object-cover" />
              </li>
            ))}
          </ul>
        </section>
      )}
      {visit && (
        <Section id={BRAND_ID.visit} slot="brand-visit" label={BRAND_LABEL.visit}>
          <Visit visit={visit} contacts={contacts} />
        </Section>
      )}
      {neighbors && (
        <Section slot="brand-neighbors" label={BRAND_LABEL.neighbors}>
          <Neighbors items={neighbors} />
        </Section>
      )}
      {courses && (
        <Section slot="brand-courses" label={BRAND_LABEL.courses}>
          <Courses items={courses} />
        </Section>
      )}
      {legal ? <BrandFooter {...legalOf(legal)} className={cn(wrap, "ez:pt-14 ez:pb-8 ez:lg:pt-24 ez:lg:pb-14")} /> : <div className="ez:h-14 ez:lg:h-24" />}
      <div data-slot="brand-bar" className="ez:sticky ez:bottom-0 ez:z-10 ez:mt-auto ez:flex ez:gap-2.5 ez:bg-linear-to-t ez:from-surface ez:from-70% ez:to-transparent ez:px-4 ez:pt-3 ez:pb-[max(1.625rem,env(safe-area-inset-bottom))] ez:lg:hidden">
        <ShopLink href={shopHref} className="ez:h-13.5 ez:flex-1" />
        <ShareButton url={brand.share.url} title={brand.name} text={tagline} className="ez:size-13.5" />
      </div>
    </ScopedRoot>
  );
}
