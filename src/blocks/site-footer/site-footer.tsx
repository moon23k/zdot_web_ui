import NextLink from "next/link";
import type { Business } from "../../types";
import { ButtonLink } from "../../components/button";
import { cn } from "../../utils/cn";
import { footerMark } from "../../utils/styles";
import { SHOP_DESIGNS, shopFooter } from "../../sections/shop";
import { bizCheckHref, BIZ_CHECK_LABEL, legalParts, linkTarget, termLinks } from "../../sections/shop/shared";
import { DotLine } from "../../components/dot-line";
import { STAY_DESIGNS, stayFooter } from "../../sections/stay";
import { CLASS_DESIGNS, classFooter } from "../../sections/class";
import { QUOTE_DESIGNS, quoteFooter } from "../../sections/quote";
import { LANDINGS, landingDesign, landingFooter, landingLinks, type StoreLinks } from "../../sections/landing";
import { bySkin } from "../../templates/skin";
import type { ShopSkin } from "../../templates/types";
import type { FooterLink } from "../../sections/shop/types";
import { PathSwitch } from "../site-header/path-switch";
import { scriptOf } from "../../utils/writing";
import { homeAnchors, homeHref } from "../../utils/home";
import { ActionBar } from "../action-bar";
import { contactMain, LANDING_LABEL, telHref } from "../../sections/landing/shared";
import { FootFold } from "./foot-fold";

const link = "ez:text-fg ez:no-underline ez:hover:text-primary";

const GUIDE: Record<string, { returns: string; account: [string, string][]; lookup: [string, string] }> = {
  shop: { returns: "교환 · 반품", account: [["주문 내역", "/orders"], ["찜", "/me/likes"]], lookup: ["비회원 주문 조회", "/orders/lookup"] },
  stay: { returns: "취소 · 환불 규정", account: [["예약 내역", "/orders"]], lookup: ["예약 조회", "/orders/lookup"] },
  class: { returns: "예약 변경 · 취소", account: [["예약 내역", "/orders"]], lookup: ["예약 조회", "/orders/lookup"] },
  quote: { returns: "취소 · 환불 규정", account: [], lookup: ["견적 조회", "/quote/lookup"] },
};

const BAR: Record<string, { label: string; href: string; yieldTo: string }> = {
  stay: { label: "예약하기", href: "/#rooms", yieldTo: "[data-slot=site-renderer] form" },
  quote: { label: "견적 요청", href: "/quote", yieldTo: "[data-slot=quote-starter]" },
};

const LEGAL = new Set(["terms", "privacy"]);

export function SiteFooter({
  storeName,
  business,
  hosting,
  policies,
  hours,
  policyHref = (key) => `/policy/${key}`,
  main = "shop",
  skin,
  sections,
  address,
  links,
  home,
}: {
  storeName: string;
  business: Business | null;
  hosting: string;
  policies: { key: string; title: string }[];
  hours?: string | null;
  policyHref?: (key: string) => string;
  main?: string;
  skin?: ShopSkin;
  sections?: string[] | null;
  address?: string | null;
  links?: StoreLinks | null;
  home?: string | null;
}) {
  const Skin = main === "shop" ? bySkin(SHOP_DESIGNS, skin)?.Footer : undefined;
  const StaySkin = main === "stay" ? bySkin(STAY_DESIGNS, skin)?.Footer : undefined;
  const ClassSkin = main === "class" ? bySkin(CLASS_DESIGNS, skin)?.Footer : undefined;
  const QuoteSkin = main === "quote" ? bySkin(QUOTE_DESIGNS, skin)?.Footer : undefined;
  const LandingSkin = landingDesign(main, skin)?.Footer;
  const guide = GUIDE[main] ?? GUIDE.shop;
  const parts = legalParts(storeName, business, hosting);
  const legal = <DotLine items={parts} />;
  const check = bizCheckHref(business?.registration_no);
  const checkLink = check ? (
    <a key="check" href={check} {...linkTarget({ external: true })} className={link}>
      {BIZ_CHECK_LABEL}
    </a>
  ) : null;
  const columns: { title: string; items: FooterLink[] }[] = [
    { title: "이용 안내", items: policies.filter((p) => !LEGAL.has(p.key)).map((p) => ({ label: p.key === "returns" ? guide.returns : p.title, href: policyHref(p.key) })) },
    { title: "마이페이지", items: [{ label: "로그인", href: "/login" }, ...guide.account.map(([label, href]) => ({ label, href }))] },
    { title: "약관", items: termLinks(policies, policyHref, business) },
  ];
  const line = (
    <footer data-slot="site-footer" data-variant="line" className="ez:border-0 ez:border-t ez:border-solid ez:border-site-line">
      <p data-script={scriptOf(legal)} className="ez:m-0 ez:mx-auto ez:max-w-wrap ez:px-page ez:py-10 ez:text-site-small ez:text-muted">
        <DotLine items={checkLink ? [...parts, checkLink] : parts} />
      </p>
    </footer>
  );
  const full = Skin ? (
    <Skin {...shopFooter({ storeName, business, hosting, policies, hours, policyHref })} />
  ) : StaySkin ? (
    <StaySkin {...homeAnchors(stayFooter({ storeName, business, hosting, policies, hours, policyHref, kinds: sections }), home)} />
  ) : ClassSkin ? (
    <ClassSkin {...homeAnchors(classFooter({ storeName, business, hosting, policies, hours, policyHref, kinds: sections }), home)} />
  ) : QuoteSkin ? (
    <QuoteSkin {...homeAnchors(quoteFooter({ storeName, business, hosting, policies, hours, policyHref, kinds: sections }), home)} />
  ) : LandingSkin ? (
    <LandingSkin {...homeAnchors(landingFooter({ storeName, business, hosting, policies, hours, address, links: landingLinks(links), policyHref, nav: LANDINGS[main].nav(sections, skin) }), home)} />
  ) : (
    <footer data-slot="site-footer" data-variant="full" className="ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:text-site-lead">
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-12 ez:pb-10 ez:lg:pt-16">
        <div className="ez:grid ez:md:grid-cols-[5fr_2fr_2fr_2fr] ez:md:gap-6">
          <div className="ez:flex ez:flex-col ez:gap-3 ez:max-md:pb-4">
            {business?.cs_phone && (
              <>
                <span className="ez:text-site-small ez:text-muted">고객센터</span>
                <a href={`tel:${business.cs_phone}`} className="ez:text-site-name ez:text-fg ez:no-underline">
                  {business.cs_phone}
                </a>
              </>
            )}
            {hours && <span data-script={scriptOf(hours)} className="ez:text-site-small ez:text-muted">{hours}</span>}
            <div className="ez:mt-3 ez:flex ez:flex-wrap ez:gap-2">
              <ButtonLink href="/inquiries/new" variant="outline" size="sm">
                1:1 문의
              </ButtonLink>
              <ButtonLink href={guide.lookup[1]} variant="outline" size="sm">
                {guide.lookup[0]}
              </ButtonLink>
            </div>
          </div>
          {columns.map((c) => {
            const terms = c.title === "약관";
            const nav = (
              <nav
                key={c.title}
                aria-label={c.title}
                className={cn("ez:flex ez:flex-col ez:gap-3", terms && "ez:max-md:flex-row ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3")}
              >
                <span data-script={scriptOf(c.title)} className="ez:mb-1 ez:text-site-small ez:text-muted ez:max-md:hidden">{c.title}</span>
                {c.items.map((l) => (
                  <NextLink key={l.href} href={l.href} {...linkTarget(l)} className={cn(link, l.strong && "ez:font-medium")}>
                    {l.label}
                  </NextLink>
                ))}
              </nav>
            );
            return terms ? (
              nav
            ) : (
              <FootFold key={c.title} title={c.title}>
                {nav}
              </FootFold>
            );
          })}
        </div>
        <div className="ez:mt-3 ez:flex ez:flex-wrap ez:items-end ez:justify-between ez:gap-10 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-6 ez:md:mt-12 ez:lg:mt-16">
          <div className="ez:grid ez:max-w-180 ez:gap-2 ez:text-site-small ez:text-muted">
            <p className="ez:m-0">{legal}</p>
          </div>
          <span data-script={scriptOf(storeName)} aria-hidden="true" className={cn("ez:text-site-faint ez:max-md:hidden", footerMark(storeName))}>
            {storeName}
          </span>
        </div>
      </div>
    </footer>
  );
  const tel = business?.cs_phone ? telHref(business.cs_phone) : null;
  const fixed = BAR[main];
  const lead = LANDINGS[main] ? contactMain(landingLinks(links), business?.cs_phone, main === "office" ? LANDING_LABEL.consult : undefined) : null;
  const action = fixed ? { label: fixed.label, href: homeHref(fixed.href, home) } : lead;
  const bar = action && <ActionBar action={action} tel={action.href === tel ? null : tel} yieldTo={fixed?.yieldTo} />;
  if (main !== "shop") return <PathSwitch prefix="/login" match={null} rest={<>{full}{bar}</>} />;
  return <PathSwitch prefix="/login" match={null} rest={<PathSwitch prefix="/checkout" match={line} rest={full} />} />;
}
