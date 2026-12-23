"use client";

import NextLink from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import { Button, ButtonLink } from "../../components/button";
import { Quantity } from "../../components/quantity";
import type { FormAction, FormState, ProductDetail } from "../../types";
import { StarRow } from "../../components/star-row";
import { cn } from "../../utils/cn";
import { discountRate, kstLongDay, won } from "../../utils/format";
import { chip, pointTag } from "../../utils/styles";
import { Notice } from "../parts/notice";
import { Status } from "../parts/status";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { iconStroke } from "../../components/icon/icon";

const bar =
  "ez:flex ez:gap-2 ez:max-md:fixed ez:max-md:inset-x-0 ez:max-md:bottom-0 ez:max-md:z-40 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:bg-surface ez:max-md:px-page ez:max-md:pt-3 ez:max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))] ez:md:max-lg:flex-wrap";

const bell = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconStroke(16)} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export function BuyBox({
  product,
  addAction,
  restockAction,
  selling = true,
  checkoutPath = "/checkout",
  rating,
  aside,
  lead,
}: {
  product: ProductDetail;
  addAction: FormAction;
  restockAction?: (data: FormData) => void | Promise<void>;
  selling?: boolean;
  checkoutPath?: string;
  rating?: { average: number; count: number } | null;
  aside?: ReactNode;
  lead?: string[];
}) {
  const first = product.variants.find((v) => v.in_stock) ?? product.variants[0];
  const [variantId, setVariantId] = useState(first?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [state, add, pending] = useActionState<FormState, FormData>(addAction, {});
  const sample = product.sample;
  const soldOut = product.sold_out || (product.variants.length > 0 && !product.variants.some((v) => v.in_stock));
  const upcoming = !soldOut && product.season === "upcoming";
  const variant = product.variants.find((v) => v.id === variantId);
  const blocked = !selling || soldOut || !variant?.in_stock;
  const unit = variant?.price ?? product.sale_price;
  const prices = product.variants.map((v) => v.price);
  const from = new Set(prices).size > 1 ? Math.min(...prices) : null;
  const options = product.variants.length > 1;
  const base = Math.min(...(prices.length ? prices : [unit]));
  const sale = from === null ? discountRate(product.list_price, unit) : 0;
  return (
    <form data-slot="buy-box" action={add} className="ez:grid ez:gap-6 ez:text-fg">
      <div className="ez:grid ez:gap-3">
        {sample && <span className="ez:text-site-small ez:text-muted">예시</span>}
        {upcoming && (
          <span className={pointTag}>
            <span aria-hidden="true" className="ez:size-1.25 ez:rounded-full ez:bg-primary" />
            판매 예정
          </span>
        )}
        <h1 data-script={scriptOf(product.name)} className="ez:m-0 ez:text-site-page-sm ez:lg:text-site-page">{product.name}</h1>
        {rating && rating.count > 0 && (
          <NextLink href="#reviews" className="ez:flex ez:items-center ez:gap-2 ez:text-site-small ez:text-fg ez:no-underline">
            <StarRow rating={rating.average} />
            <span>{rating.average.toFixed(1)}</span>
          </NextLink>
        )}
      </div>
      <p className="ez:m-0 ez:flex ez:flex-wrap ez:items-baseline ez:gap-2 ez:text-site-heading">
        {sale > 0 && !soldOut && <span className="ez:text-primary">{sale}%</span>}
        <span className={soldOut ? "ez:text-muted" : undefined}>
          <Won amount={from ?? unit} />
          {from !== null && <span className="ez:text-site-lead ez:font-normal ez:text-muted">부터</span>}
        </span>
        {sale > 0 && !soldOut && <s className="ez:text-site-small ez:font-normal ez:text-muted">{won(product.list_price)}</s>}
      </p>
      {lead && lead.length > 0 && (
        <div data-slot="buy-lead" className="ez:grid ez:gap-2 ez:text-site-body">
          {lead.map((line, i) => (
            <p data-script={scriptOf(line)} key={i} className={cn("ez:m-0 ez:whitespace-pre-line", i > 0 && "ez:text-muted")}>
              {line}
            </p>
          ))}
        </div>
      )}
      {options ? (
        <fieldset disabled={!selling || sample} className={cn("ez:m-0 ez:grid ez:gap-3 ez:border-0 ez:p-0", (!selling || sample) && "ez:opacity-50")}>
          <legend className="ez:mb-3 ez:flex ez:w-full ez:justify-between ez:p-0 ez:text-site-small">
            <span className="ez:text-muted">{product.option_name ?? "옵션"}</span>
          </legend>
          <div className="ez:flex ez:flex-wrap ez:gap-2">
            {product.variants.map((v) => (
              <label
                key={v.id}
                data-choice=""
                className={cn(
                  chip,
                  "ez:has-checked:border-primary ez:has-checked:text-primary ez:has-checked:font-medium ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-offset-2 ez:has-focus-visible:outline-primary",
                  "ez:has-disabled:cursor-not-allowed ez:has-disabled:text-site-off ez:has-disabled:line-through",
                )}
              >
                <input
                  type="radio"
                  name="variant_id"
                  value={v.id}
                  checked={selling && !soldOut && variantId === v.id}
                  disabled={!v.in_stock}
                  onChange={() => setVariantId(v.id)}
                  className="ez:sr-only"
                />
                {v.label ?? "기본"}
                {v.price > base && <span>+{won(v.price - base)}</span>}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <input type="hidden" name="variant_id" value={variantId} />
      )}
      {sample ? (
        <Button variant="outline" disabled block>
          구매 불가
        </Button>
      ) : soldOut ? (
        <div data-slot={restockAction ? "buy-bar" : undefined} className={restockAction ? bar : "ez:flex ez:gap-2"}>
          {restockAction ? (
            <Button type="submit" variant="outline" formAction={restockAction} className="ez:flex-1">
              {bell}
              재입고 알림
            </Button>
          ) : (
            <Button variant="outline" disabled className="ez:flex-1">
              품절
            </Button>
          )}
          {aside}
        </div>
      ) : upcoming ? (
        <div className="ez:flex ez:gap-2">
          <Button variant="outline" disabled className="ez:flex-1">
            {product.available_from ? `${kstLongDay(product.available_from)} 판매 시작` : "판매 예정"}
          </Button>
          {aside}
        </div>
      ) : selling ? (
        <>
          <div className="ez:grid ez:gap-2 ez:border-0 ez:border-y ez:border-solid ez:border-site-line ez:py-4">
            <div className="ez:flex ez:flex-wrap ez:items-center ez:justify-between ez:gap-3">
              <Quantity value={quantity} onChange={setQuantity} />
              {quantity > 1 && (
                <p className="ez:m-0 ez:flex ez:items-baseline ez:gap-x-3.5">
                  <span className="ez:text-site-small ez:text-muted">총 상품 금액</span>
                  <strong className="ez:text-site-heading ez:font-medium ez:whitespace-nowrap"><Won amount={unit * quantity} /></strong>
                </p>
              )}
            </div>
            {product.non_returnable && <Status icon="ban">교환·반품 불가</Status>}
          </div>
          {state.error && <Notice tone="error">{state.error}</Notice>}
          <div data-slot="buy-bar" className={bar}>
            <Button type="submit" variant="outline" disabled={blocked || pending} className="ez:flex-1">
              장바구니
            </Button>
            {blocked ? (
              <Button disabled className="ez:flex-1 ez:md:max-lg:order-first ez:md:max-lg:basis-full">
                바로 구매
              </Button>
            ) : (
              <ButtonLink href={`${checkoutPath}?item=${encodeURIComponent(variantId)}&qty=${quantity}`} className="ez:flex-1 ez:md:max-lg:order-first ez:md:max-lg:basis-full">
                바로 구매
              </ButtonLink>
            )}
            {aside}
          </div>
        </>
      ) : null}
    </form>
  );
}
