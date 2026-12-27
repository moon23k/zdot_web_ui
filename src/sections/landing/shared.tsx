import type { ReactNode } from "react";
import type { Business } from "../../types";
import type { ContactLink } from "../../components/contact-links";
import { cn } from "../../utils/cn";
import { telHref } from "../../utils/contact";
import { focusRing } from "../../utils/styles";
import { Bar } from "../kit";
import { businessRows } from "../quote/shared";
import { legalLine, termLinks } from "../shop/shared";
import type { MenuGroup, MenuItem, PlaceLink, TemplateSectionData } from "../template/data";
import type { LandingAnchor, LandingFooterProps, LandingNavItem } from "./types";

export { paragraphs, telHref } from "../../utils/contact";

export const LANDING_LABEL = {
  address: "주소",
  hours: "영업시간",
  phone: "전화",
  call: "전화하기",
  book: "예약하기",
  consult: "상담 문의",
  directions: "길 찾기",
  business: "사업자 정보",
  terms: "약관",
  links: "링크",
  all: "전체",
} as const;

export type StoreLinks = { kakao_channel?: string | null; naver_booking?: string | null; instagram?: string | null };

const LINKS: { key: keyof StoreLinks; label: string }[] = [
  { key: "naver_booking", label: "네이버 예약" },
  { key: "kakao_channel", label: "카카오톡 채널" },
  { key: "instagram", label: "인스타그램" },
];

const BOOKING = new Set<string>(["naver_booking", "kakao_channel"]);

export function landingLinks(links: StoreLinks | null | undefined): PlaceLink[] {
  return LINKS.flatMap(({ key, label }) => {
    const href = links?.[key]?.trim();
    return href ? [{ key, label, href }] : [];
  });
}

export function bookingLink(links: PlaceLink[] | null | undefined): PlaceLink | null {
  return (links ?? []).find((l) => BOOKING.has(l.key)) ?? null;
}

const CONTACT: Record<string, { icon: ContactLink["icon"]; short: string }> = {
  kakao_channel: { icon: "chat", short: "카카오톡" },
  instagram: { icon: "instagram", short: "인스타그램" },
};

export function contactItems({ phone, map, links, mapLabel = LANDING_LABEL.directions }: { phone?: string | null; map?: string | null; links?: PlaceLink[] | null; mapLabel?: string }): ContactLink[] {
  return [
    ...(map ? [{ key: "map", icon: "pin" as const, label: mapLabel, short: mapLabel, href: map, external: true }] : []),
    ...(phone ? [{ key: "phone", icon: "phone" as const, label: LANDING_LABEL.call, short: LANDING_LABEL.phone, href: telHref(phone) }] : []),
    ...(links ?? []).flatMap(({ key, label, href }) => (CONTACT[key] ? [{ key, label, href, external: true, ...CONTACT[key] }] : [])),
  ];
}

export function contactMain(links: PlaceLink[] | null | undefined, phone: string | null | undefined, label: string = LANDING_LABEL.book): ContactLink | null {
  const book = bookingLink(links);
  if (book) return { key: "book", icon: "calendar", label, short: label, href: book.href, external: true };
  return phone ? { key: "book", icon: "phone", label: LANDING_LABEL.call, short: LANDING_LABEL.call, href: telHref(phone) } : null;
}

export function anchorNav(anchors: LandingAnchor[], kinds?: string[] | null): LandingNavItem[] {
  return anchors.filter((a) => !kinds || kinds.includes(a.kind)).map(({ label, href }) => ({ label, href }));
}

export function menuItems(groups: MenuGroup[] | undefined): MenuItem[] {
  return (groups ?? []).flatMap((g) => g.items);
}

export function caseHref(id: string): string {
  return `/cases/${encodeURIComponent(id)}`;
}

type Visit = TemplateSectionData["store_info"] & TemplateSectionData["location"];

export function visitRows(data: Visit): { label: string; value: ReactNode }[] {
  const blank = !data.address;
  return [
    { label: LANDING_LABEL.address, value: data.address ?? <Bar size="long" /> },
    ...(data.hours || blank ? [{ label: LANDING_LABEL.hours, value: data.hours ?? <Bar /> }] : []),
    ...(data.phone || blank
      ? [
          {
            label: LANDING_LABEL.phone,
            value: data.phone ? (
              <a href={telHref(data.phone)} className={cn("ez:text-fg ez:no-underline", focusRing)}>
                {data.phone}
              </a>
            ) : (
              <Bar size="short" />
            ),
          },
        ]
      : []),
  ];
}

export type LandingFooterInput = {
  storeName: string;
  business: Business | null;
  hosting: string;
  policies: { key: string; title: string }[];
  hours?: string | null;
  address?: string | null;
  links?: PlaceLink[] | null;
  policyHref: (key: string) => string;
  nav: LandingNavItem[];
};

export function landingFooter({ storeName, business, hosting, policies, hours, address, links, policyHref, nav }: LandingFooterInput): LandingFooterProps {
  return {
    storeName,
    phone: business?.cs_phone ?? null,
    hours: hours ?? null,
    address: address ?? business?.address ?? null,
    legal: legalLine(storeName, business, hosting),
    business: businessRows(storeName, business, hosting),
    nav,
    links: links ?? [],
    terms: termLinks(policies, policyHref, business),
  };
}
