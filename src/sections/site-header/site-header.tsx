import NextLink from "next/link";
import { Suspense } from "react";
import { ButtonLink } from "../../components/button";
import { Icon, type IconName } from "../../components/icon";
import { SearchField } from "../../components/search-field";
import { SHOP_DESIGNS, shopLinks, shopMenu, shopMore, shopNav } from "../shop";
import { STAY_DESIGNS, stayLinks, stayNav } from "../stay";
import { CLASS_DESIGNS, classLinks, classNav } from "../class";
import { QUOTE_DESIGNS, quoteLinks, quoteNav } from "../quote";
import { LANDINGS, landingDesign, landingLinks, type StoreLinks } from "../landing";
import { bySkin } from "../../templates/skin";
import type { ShopSearch } from "../shop/types";
import type { HeaderVariant, ShopSkin } from "../../templates/types";
import { cn } from "../../utils/cn";
import { wordmark } from "../../utils/styles";
import { LiveNavLinks, NavLinks, type NavCategory } from "../../blocks/site-header/header-nav";
import { HeaderMenu, HeaderPin, type MenuItem } from "../../blocks/site-header/header-pin";
import { PathSwitch } from "../../blocks/site-header/path-switch";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { scriptOf } from "../../utils/writing";
import { homeAnchors, homeHref } from "../../utils/home";

const LINKS: Record<string, { label: string; signed: string; guest: string; icon?: IconName }> = {
  stay: { label: "예약 조회", signed: "/orders", guest: "/orders/lookup", icon: "calendar" },
  class: { label: "예약 조회", signed: "/orders", guest: "/orders/lookup", icon: "calendar" },
  quote: { label: "견적 조회", signed: "/quote/lookup", guest: "/quote/lookup" },
};

const CTA: Record<string, { label: string; href: string }> = {
  stay: { label: "예약하기", href: "/#rooms" },
  quote: { label: "견적 요청", href: "/quote" },
};

function IconLink({ href, icon, label, count }: { href: string; icon: IconName; label: string; count?: number }) {
  return (
    <NextLink
      href={href}
      aria-label={count ? `${label} ${count}` : label}
      className="ez:relative ez:inline-flex ez:size-11 ez:items-center ez:justify-center ez:rounded-full ez:text-fg ez:no-underline ez:hover:text-primary"
    >
      <Icon name={icon} />
      {count ? (
        <span className="ez:absolute ez:top-1.5 ez:right-0.5 ez:flex ez:h-4 ez:min-w-4 ez:items-center ez:justify-center ez:rounded-full ez:bg-point-soft ez:px-1 ez:text-site-badge ez:leading-none ez:text-primary">
          {count}
        </span>
      ) : null}
    </NextLink>
  );
}

function Logo({ name, logoUrl }: { name: string; logoUrl?: string | null }) {
  return (
    <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:block ez:min-w-0 ez:text-site-logo ez:text-fg ez:no-underline", wordmark(name))}>
      <SiteLogo name={name} src={logoUrl} />
    </NextLink>
  );
}

export function SiteHeader({
  name,
  logoUrl,
  cartCount,
  signedIn,
  variant,
  main = "shop",
  cta,
  categories,
  sections,
  phone,
  links,
  address,
  home,
  search,
  notices,
}: {
  name: string;
  logoUrl?: string | null;
  cartCount?: number;
  signedIn?: boolean;
  variant?: HeaderVariant;
  main?: string;
  cta?: { label: string; href: string } | null;
  categories?: NavCategory[];
  sections?: string[] | null;
  phone?: string | null;
  links?: StoreLinks | null;
  address?: string | null;
  home?: string | null;
  search?: ShopSearch | null;
  notices?: boolean;
}) {
  const shop = main === "shop";
  const link = LINKS[main];
  const picked = cta ?? CTA[main] ?? null;
  const action = picked && { ...picked, href: homeHref(picked.href, home) };
  const nav = (
    <Suspense fallback={<NavLinks main={main} categories={categories} home={home} />}>
      <LiveNavLinks main={main} categories={categories} home={home} />
    </Suspense>
  );
  const actions = (
    <div className="ez:flex ez:items-center ez:justify-end ez:gap-1">
      {link?.icon && <IconLink href={signedIn ? link.signed : link.guest} icon={link.icon} label={link.label} />}
      {link && !link.icon && (
        <NextLink href={signedIn ? link.signed : link.guest} className="ez:mr-4 ez:text-site-small ez:text-fg ez:no-underline ez:hover:text-primary ez:max-md:hidden">
          {link.label}
        </NextLink>
      )}
      {shop && <IconLink href="/products?search=1" icon="search" label="검색" />}
      <IconLink href={signedIn ? "/me" : "/login"} icon="user" label={signedIn ? "마이페이지" : "로그인"} />
      {shop && <IconLink href={signedIn ? "/me/likes" : "/login"} icon="heart" label="찜" />}
      {shop && <IconLink href="/cart" icon="bag" label="장바구니" count={cartCount} />}
      {action && (
        <ButtonLink href={action.href} size="sm" className="ez:ml-2 ez:max-md:hidden">
          {action.label}
        </ButtonLink>
      )}
    </div>
  );
  const shopItems = shopNav(categories ?? []);
  const classMenu = homeAnchors(classNav(sections, categories), home);
  const items: MenuItem[] = shop
    ? shopMenu(shopItems)
    : main === "stay"
      ? homeAnchors(stayNav(sections), home)
      : main === "class"
        ? [classMenu.classes, ...classMenu.anchors]
        : main === "quote"
          ? homeAnchors(quoteNav(sections), home)
          : [];
  const menu = shop ? (
    <HeaderMenu items={items} more={shopMore(signedIn, { notices })} name={name} search={<SearchField action="/products" label="상품 검색" placeholder="검색" />} instagram={links?.instagram} />
  ) : (
    <HeaderMenu items={items} more={main === "quote" ? [quoteLinks(signedIn).lookup] : []} />
  );
  const Skin = (shop && bySkin(SHOP_DESIGNS, variant)?.Header) || null;
  const row = "ez:mx-auto ez:grid ez:max-w-wrap ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-3 ez:px-page ez:py-2 ez:min-h-16";
  const split = variant === "dark" || variant === "band";
  const StaySkin = (main === "stay" && bySkin(STAY_DESIGNS, variant)?.Header) || null;
  const ClassSkin = (main === "class" && bySkin(CLASS_DESIGNS, variant)?.Header) || null;
  const QuoteSkin = (main === "quote" && bySkin(QUOTE_DESIGNS, variant)?.Header) || null;
  const LandingSkin = landingDesign(main, variant)?.Header ?? null;
  const full = Skin ? (
    <Skin name={name} logoUrl={logoUrl} cartCount={cartCount} signedIn={signedIn} categories={categories ?? []} nav={shopItems} links={shopLinks(signedIn)} menu={menu} search={search} />
  ) : StaySkin ? (
    <StaySkin name={name} logoUrl={logoUrl} signedIn={signedIn} nav={homeAnchors(stayNav(sections), home)} links={homeAnchors(stayLinks(signedIn), home)} menu={menu} />
  ) : ClassSkin ? (
    <ClassSkin name={name} logoUrl={logoUrl} signedIn={signedIn} nav={homeAnchors(classNav(sections, categories), home)} links={homeAnchors(classLinks(signedIn), home)} menu={menu} />
  ) : QuoteSkin ? (
    <QuoteSkin name={name} logoUrl={logoUrl} signedIn={signedIn} phone={phone ?? null} nav={homeAnchors(quoteNav(sections), home)} links={homeAnchors(quoteLinks(signedIn), home)} menu={menu} />
  ) : LandingSkin ? (
    <LandingSkin name={name} logoUrl={logoUrl} phone={phone ?? null} address={address ?? null} nav={homeAnchors(LANDINGS[main].nav(sections, variant as ShopSkin), home)} links={landingLinks(links)} />
  ) : variant === "center" ? (
      <header data-slot="site-header" data-variant="center" className="ez:bg-surface">
        <div className={cn(row, "ez:lg:min-h-21 ez:lg:grid-cols-[minmax(max-content,1fr)_max-content_minmax(max-content,1fr)]")}>
          <span aria-hidden="true" className="ez:max-lg:hidden" />
          <span className="ez:min-w-0 ez:lg:justify-self-center">
            <Logo name={name} logoUrl={logoUrl} />
          </span>
          {actions}
        </div>
        <nav aria-label="주요 메뉴" className="ez:flex ez:min-h-13 ez:items-end ez:justify-center ez:gap-x-11 ez:border-0 ez:border-y ez:border-solid ez:border-site-line ez:pb-1 ez:text-site-lead ez:max-lg:hidden">
          {nav}
        </nav>
      </header>
    ) : (
      <header data-slot="site-header" data-variant={variant === "transparent" ? "overlay" : split ? "split" : "site"} className="ez:bg-surface">
        <div className="ez:border-0 ez:border-b ez:border-solid ez:border-site-line">
          <div className={cn(row, split ? "ez:lg:grid-cols-[minmax(0,1fr)_max-content_minmax(max-content,1fr)]" : "ez:lg:grid-cols-[minmax(max-content,1fr)_minmax(0,max-content)_minmax(max-content,1fr)]")}>
            {split ? (
              <>
                <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:text-site-lead ez:max-lg:hidden">
                  {nav}
                </nav>
                <span className="ez:min-w-0 ez:max-lg:order-first ez:lg:justify-self-center">
                  <Logo name={name} logoUrl={logoUrl} />
                </span>
              </>
            ) : (
              <>
                <Logo name={name} logoUrl={logoUrl} />
                <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:justify-center ez:gap-6 ez:overflow-hidden ez:whitespace-nowrap ez:text-site-lead ez:max-lg:hidden ez:xl:gap-10">
                  {nav}
                </nav>
              </>
            )}
            {actions}
          </div>
        </div>
      </header>
    );
  const login = (
    <header data-slot="site-header" data-variant="login" className="ez:bg-surface">
      <div className="ez:mx-auto ez:flex ez:max-w-wrap ez:items-center ez:justify-between ez:gap-3 ez:px-page ez:py-2 ez:min-h-16">
        <Logo name={name} logoUrl={logoUrl} />
        <IconLink href="/" icon="x" label="닫기" />
      </div>
    </header>
  );
  if (!shop) {
    return (
      <HeaderPin>
        <PathSwitch prefix="/login" match={login} rest={full} />
      </HeaderPin>
    );
  }
  const compact = (
    <header data-slot="site-header" data-variant="checkout" className="ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:bg-surface">
      <div className="ez:mx-auto ez:flex ez:max-w-wrap ez:items-center ez:px-page ez:py-2 ez:min-h-16">
        <Logo name={name} logoUrl={logoUrl} />
      </div>
    </header>
  );
  return (
    <HeaderPin>
      <PathSwitch prefix="/login" match={login} rest={<PathSwitch prefix="/checkout" match={compact} rest={full} />} />
    </HeaderPin>
  );
}
