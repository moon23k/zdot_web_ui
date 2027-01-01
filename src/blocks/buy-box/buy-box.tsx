"use client";

import NextLink from "next/link";
import { useActionState, useRef, useState, type ReactNode } from "react";
import { Button, ButtonLink } from "../../components/button";
import { Breadcrumbs, type BreadcrumbItem } from "../../components/breadcrumbs";
import { PageTitle } from "../../components/page-title";
import { Quantity } from "../../components/quantity";
import type { FormState, ProductDetail } from "../../types";
import { StarRow } from "../../components/star-row";
import { cn } from "../../utils/cn";
import { discountRate, kstLongDay, won } from "../../utils/format";
import { chip } from "../../utils/styles";
import { CartConfirmBar, CartConfirmPanel, type CartAdded, type CartSum, type ConfirmSurface } from "../cart-confirm";
import { Notice } from "../parts/notice";
import { Status } from "../parts/status";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import type { DataAction } from "../../utils/attempt";
import { RestockButton } from "./restock-button";

const bar =
  "ez:flex ez:gap-2 ez:max-md:fixed ez:max-md:inset-x-0 ez:max-md:bottom-0 ez:max-md:z-40 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:bg-surface ez:max-md:px-page ez:max-md:pt-3 ez:max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))] ez:md:max-lg:flex-wrap";

export type CartState = FormState & { cart?: CartSum | null };

export type CartAction = (state: CartState, data: FormData) => Promise<CartState>;

type Added = CartState & { added?: CartAdded };

export function BuyBox({
  product,
  addAction,
  restockAction,
  selling = true,
  checkoutPath = "/checkout",
  rating,
  aside,
  lead,
  confirm,
  crumbs,
}: {
  product: ProductDetail;
  addAction: CartAction;
  restockAction?: DataAction;
  selling?: boolean;
  checkoutPath?: string;
  rating?: { average: number; count: number } | null;
  aside?: ReactNode;
  lead?: string[];
  confirm?: ConfirmSurface;
  crumbs?: BreadcrumbItem[];
}) {
  const first = product.variants.find((v) => v.in_stock) ?? product.variants[0];
  const [variantId, setVariantId] = useState(first?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const box = useRef<HTMLFormElement>(null);
  const [closed, setClosed] = useState<Added>();
  const sample = product.sample;
  const soldOut = product.sold_out || (product.variants.length > 0 && !product.variants.some((v) => v.in_stock));
  const upcoming = !soldOut && product.season === "upcoming";
  const restock = soldOut && !sample && !product.season ? restockAction : undefined;
  const variant = product.variants.find((v) => v.id === variantId);
  const blocked = !selling || soldOut || !variant?.in_stock;
  const unit = variant?.price ?? product.sale_price;
  const [state, add, pending] = useActionState<Added, FormData>(async (last, data) => {
    const next = await addAction(last, data);
    if (!next.ok) return next;
    return { ...next, added: { name: product.name, option: variant?.label, photo: product.cover_url, quantity, amount: unit * quantity } };
  }, {});
  const added = state === closed ? undefined : state.added;
  const close = () => setClosed(state);
  const prices = product.variants.map((v) => v.price);
  const from = new Set(prices).size > 1 ? Math.min(...prices) : null;
  const options = product.variants.length > 1;
  const base = Math.min(...(prices.length ? prices : [unit]));
  const sale = from === null ? discountRate(product.list_price, unit) : 0;
  return (
    <form ref={box} data-slot="buy-box" action={add} className="ez:grid ez:gap-6 ez:text-fg">
      <div className="ez:grid ez:gap-3">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {sample && <span className="ez:text-site-small ez:text-muted">예시</span>}
        <PageTitle data-el={undefined}>{product.name}</PageTitle>
        {rating && rating.count > 0 && (
          <NextLink href="#reviews" className="ez:flex ez:items-center ez:gap-2 ez:text-site-small ez:text-fg ez:no-underline">
            <StarRow rating={rating.average} />
            <span>{rating.average.toFixed(1)}</span>
          </NextLink>
        )}
      </div>
      <p data-slot="buy-price" className="ez:m-0 ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-1 ez:text-site-heading">
        {sale > 0 && !soldOut && <s className="ez:basis-full ez:text-site-small ez:font-normal ez:text-muted">{won(product.list_price)}</s>}
        {sale > 0 && !soldOut && <span className="ez:text-primary">{sale}%</span>}
        <span className={soldOut ? "ez:text-muted" : undefined}>
          <Won amount={from ?? unit} />
          {from !== null && <span className="ez:text-site-lead ez:font-normal ez:text-muted">부터</span>}
        </span>
        {restock && <span className="ez:text-site-small ez:font-normal ez:text-muted">품절</span>}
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
        <fieldset disabled={!selling || sample} className="ez:m-0 ez:grid ez:gap-3 ez:border-0 ez:p-0">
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
        <div data-slot={restock ? "buy-bar" : undefined} className={restock ? bar : "ez:flex ez:gap-2"}>
          {restock ? (
            <RestockButton product={product} action={restock} />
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
        <div className="ez:grid ez:gap-3">
          <div className="ez:grid ez:gap-2">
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
            {added && <CartConfirmBar added={added} onClose={close} />}
            <div className={cn("ez:contents", added && "ez:max-md:hidden")}>
              <Button type="submit" variant="outline" disabled={blocked} loading={pending} className="ez:flex-1">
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
          </div>
          {added && <CartConfirmPanel anchor={box} added={added} cart={state.cart} surface={confirm} onClose={close} />}
        </div>
      ) : null}
    </form>
  );
}
