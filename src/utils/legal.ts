import type { Business } from "../types";
import { registrationText } from "./format";

export type FooterLink = { label: string; href: string; strong?: boolean; external?: boolean };

const LEGAL = new Set(["terms", "privacy"]);

export const BIZ_CHECK_LABEL = "사업자정보 확인";

export function bizCheckHref(registrationNo: string | null | undefined): string | null {
  const digits = registrationNo?.replace(/\D/g, "") ?? "";
  return digits ? `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=${digits}` : null;
}

export function linkTarget(link: { external?: boolean }): { target?: "_blank"; rel?: string } {
  return link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function termLinks(policies: { key: string; title: string }[], policyHref: (key: string) => string, business: Business | null): FooterLink[] {
  const check = bizCheckHref(business?.registration_no);
  const terms: FooterLink[] = policies.filter((p) => LEGAL.has(p.key)).map((p) => ({ label: p.title, href: policyHref(p.key), strong: p.key === "privacy" }));
  return check ? [...terms, { label: BIZ_CHECK_LABEL, href: check, external: true }] : terms;
}

export type LegalFacts = {
  name: string;
  ceo: string | null;
  address: string | null;
  registration: string | null;
  mailOrder: string | null;
  mailOrderExempt: boolean;
  phone: string | null;
  email: string | null;
  hosting: string;
};

export function legalFacts(storeName: string, business: Business | null, hosting: string): LegalFacts {
  return {
    name: business?.name || storeName,
    ceo: business?.ceo_name || null,
    address: business?.address || null,
    registration: business?.registration_no ? registrationText(business.registration_no) : null,
    mailOrder: business?.mail_order_no || null,
    mailOrderExempt: Boolean(business?.mail_order_exempt),
    phone: business?.cs_phone || null,
    email: business?.cs_email || null,
    hosting,
  };
}

export function legalParts(storeName: string, business: Business | null, hosting: string): string[] {
  const f = legalFacts(storeName, business, hosting);
  const parts = [
    f.name,
    f.ceo && `대표 ${f.ceo}`,
    f.address,
    f.registration && `사업자등록번호 ${f.registration}`,
    f.mailOrderExempt ? "통신판매업 신고 면제" : f.mailOrder && `통신판매업 신고 ${f.mailOrder}`,
    f.phone && `고객센터 ${f.phone}`,
    f.email && `이메일 ${f.email}`,
    `호스팅 제공 ${f.hosting}`,
  ];
  return parts.filter((p): p is string => Boolean(p));
}
