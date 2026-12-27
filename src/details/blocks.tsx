import type { ReactNode } from "react";
import { ButtonLink } from "../components/button";
import { Rows } from "../sections/kit";
import { Info } from "./interactive";

export type { DetailBlockProps } from "./interactive";
import type { DetailBlockProps } from "./interactive";
import { scriptOf } from "../utils/writing";

function ShipLine({ data, variant }: DetailBlockProps) {
  const text = variant === "status" ? [data.status, data.ship].filter(Boolean).join(" · ") : data.ship;
  if (!text) return null;
  return (
    <p className="ez:m-0 ez:inline-flex ez:items-center ez:gap-x-1.5 ez:text-site-small ez:font-normal ez:text-primary">
      <span aria-hidden="true" className="ez:size-1.25 ez:rounded-full ez:bg-primary" />
      {text}
    </p>
  );
}

function PriceTable({ data }: DetailBlockProps) {
  return <Rows rows={data.rows ?? []} />;
}

function CaseInfo({ data }: DetailBlockProps) {
  if (!data.title) return null;
  return (
    <div data-slot="case-info" className="ez:grid ez:gap-6 ez:text-fg">
      <h1 data-script={scriptOf(data.title)} className="ez:m-0 ez:font-display ez:font-title ez:text-site-section">{data.title}</h1>
      {data.status && <span data-script={scriptOf(data.status)} className="ez:text-site-small ez:text-muted">{data.status}</span>}
      <Rows rows={data.rows ?? []} />
      {data.body && <p data-script={scriptOf(data.body)} className="ez:m-0 ez:whitespace-pre-line ez:text-site-body">{data.body}</p>}
      <ButtonLink href={data.estimate?.href ?? "/quote"}>견적 요청</ButtonLink>
    </div>
  );
}

export const detailBlocks: Record<string, (p: DetailBlockProps) => ReactNode> = {
  ship_line: ShipLine,
  price_table: PriceTable,
  info: Info,
  case_info: CaseInfo,
};
