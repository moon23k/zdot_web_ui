import NextLink from "next/link";
import type { ReactNode } from "react";
import { Photo } from "../../components/photo";
import { Quantity } from "../../components/quantity";
import type { CartLineData as Line } from "../../types";
import { cn } from "../../utils/cn";
import { discountRate, won } from "../../utils/format";
import { focusRing } from "../../utils/styles";
import { Notice } from "../parts/notice";
import { Status } from "../parts/status";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { iconStroke } from "../../components/icon/icon";

const MAX = 99;

export function CartLine({
  line,
  onQuantity,
  onRemove,
  selector,
  error,
}: {
  line: Line;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
  selector?: ReactNode;
  error?: string | null;
}) {
  const available = line.sellable && line.enough_stock;
  const left = line.stock_left ?? null;
  const steppable = line.sellable && (line.enough_stock || (left !== null && left > 0));
  const listTotal = line.list_price * line.quantity;
  const discount = discountRate(listTotal, line.line_total);
  return (
    <li
      data-slot="cart-line"
      data-available={available || undefined}
      className="ez:flex ez:gap-4 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-6 ez:lg:gap-6"
    >
      {selector}
      <NextLink
        href={`/products/${line.product_id}`}
        tabIndex={-1}
        aria-hidden="true"
        className={cn("ez:w-22 ez:shrink-0 ez:lg:w-24", focusRing, !available && "ez:opacity-45")}
      >
        <Photo src={line.image_url} alt={line.name} sizes="96px" className="ez:aspect-[4/5]" />
      </NextLink>
      <div className="ez:flex ez:min-w-0 ez:flex-1 ez:flex-col">
        <div className="ez:flex ez:items-start ez:gap-1">
          <NextLink
            data-script={scriptOf(line.name)}
            href={`/products/${line.product_id}`}
            className={cn(
              "ez:flex-1 ez:text-site-item ez:font-normal ez:no-underline ez:hover:underline ez:underline-offset-4",
              available ? "ez:text-fg" : "ez:text-muted",
            )}
          >
            {line.name}
          </NextLink>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`${line.name} 삭제`}
            className={cn("ez:-my-3 ez:-mr-3.5 ez:flex ez:size-11 ez:items-center ez:justify-center ez:border-0 ez:bg-transparent ez:p-0 ez:text-muted ez:cursor-pointer", focusRing)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconStroke(16)} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="ez:mt-site-text ez:flex ez:items-baseline ez:justify-between ez:gap-2 ez:text-site-small ez:whitespace-nowrap">
          {!line.sellable ? (
            <Status icon="alert" tone="danger">판매 중지</Status>
          ) : !line.enough_stock ? (
            <Status icon="alert" tone="danger">재고 부족</Status>
          ) : (
            <span className="ez:truncate ez:text-muted">{line.option_label}</span>
          )}
          {discount > 0 && available && (
            <span className="ez:flex ez:items-baseline ez:gap-x-1.5">
              <span className="ez:font-normal ez:text-primary">{discount}%</span>
              <s className="ez:text-muted">
                <span className="ez:sr-only">정가 </span>
                {won(listTotal)}
              </s>
            </span>
          )}
        </div>
        <strong className={cn("ez:mt-1 ez:block ez:text-site-body ez:font-medium", available ? "ez:text-fg" : "ez:text-muted")}>
          {discount > 0 && available && <span className="ez:sr-only">할인가 </span>}
          <Won amount={line.line_total} />
        </strong>
        <div className="ez:mt-auto ez:flex ez:items-center ez:gap-3 ez:pt-2">
          {steppable ? (
            <Quantity label={line.name} value={line.quantity} max={Math.min(MAX, left ?? MAX)} onChange={onQuantity} />
          ) : (
            <span className="ez:text-site-small ez:text-muted">{line.quantity}개</span>
          )}
          {steppable && left !== null && line.quantity >= left && <span className="ez:text-site-small ez:text-muted">재고 {left}개</span>}
        </div>
        {error && (
          <Notice tone="error" className="ez:mt-2">
            {error}
          </Notice>
        )}
      </div>
    </li>
  );
}
