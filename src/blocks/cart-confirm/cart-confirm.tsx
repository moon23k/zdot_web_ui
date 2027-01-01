"use client";

import { Popover } from "radix-ui";
import { useMemo, type RefObject } from "react";
import { ButtonLink } from "../../components/button";
import { overlaySurface } from "../../components/dialog/dialog";
import { Icon } from "../../components/icon";
import { IconButton } from "../../components/icon-button";
import { Photo } from "../../components/photo";
import { Won } from "../../components/price";
import { cn } from "../../utils/cn";
import { won } from "../../utils/format";

export type CartAdded = { name: string; option?: string | null; photo?: string | null; quantity: number; amount: number };

export type CartSum = { count: number; total: number };

type Confirm = { added: CartAdded; cartHref?: string; onClose: () => void };

const DONE = "장바구니 담기 완료";

const HEADER = "[data-slot=header-pin]";

const SURFACE = { overlay: overlaySurface, raised: cn(overlaySurface, "ez:bg-raised") };

export type ConfirmSurface = keyof typeof SURFACE;

const toCart = "ez:min-h-11";

export function CartConfirmPanel({ added, cart, cartHref = "/cart", onClose, anchor, surface = "overlay" }: Confirm & { cart?: CartSum | null; surface?: ConfirmSurface; anchor: RefObject<HTMLElement | null> }) {
  const place = useMemo(
    () => ({
      current: {
        getBoundingClientRect() {
          const column = anchor.current?.getBoundingClientRect() ?? new DOMRect();
          const header = document.querySelector(HEADER)?.getBoundingClientRect();
          return new DOMRect(column.left, header ? header.bottom : column.top, column.width, 0);
        },
      },
    }),
    [anchor],
  );
  return (
    <Popover.Root open onOpenChange={(open) => !open && onClose()}>
      <Popover.Anchor virtualRef={place} />
      <Popover.Portal>
        <Popover.Content
          data-slot="cart-confirm"
          aria-label={DONE}
          align="start"
          avoidCollisions={false}
          onInteractOutside={(event) => event.preventDefault()}
          className={cn(
            SURFACE[surface],
            "ez:z-30 ez:grid ez:w-(--radix-popover-trigger-width) ez:gap-3 ez:rounded-b-lg ez:border ez:border-t-0 ez:border-solid ez:border-site-line ez:p-4 ez:focus:outline-none ez:max-md:hidden",
          )}
        >
          <div className="ez:flex ez:gap-4">
            <Photo src={added.photo} alt={added.name} sizes="84px" className="ez:size-21 ez:shrink-0" />
            <div className="ez:grid ez:min-w-0 ez:flex-1 ez:content-center ez:gap-1">
              <span className="ez:truncate ez:text-site-body">{added.name}</span>
              {added.option && <span className="ez:truncate ez:text-site-small ez:text-muted">{added.option}</span>}
              <span className="ez:text-site-small">
                {added.quantity}개 · {won(added.amount)}
              </span>
            </div>
            <IconButton aria-label="닫기" onClick={onClose} className="ez:-mt-3 ez:-mr-3 ez:shrink-0">
              <Icon name="x" />
            </IconButton>
          </div>
          {cart && (
            <p className="ez:m-0 ez:flex ez:items-baseline ez:justify-between ez:gap-4 ez:border-0 ez:border-t ez:border-solid ez:border-hairline ez:pt-3">
              <span className="ez:text-site-small ez:text-muted">장바구니 {cart.count}개</span>
              <strong className="ez:text-site-heading ez:font-medium">
                <Won amount={cart.total} />
              </strong>
            </p>
          )}
          <ButtonLink href={cartHref} variant="outline" block className={toCart}>
            장바구니 보기
          </ButtonLink>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function CartConfirmBar({ added, cartHref = "/cart", onClose }: Confirm) {
  return (
    <div role="status" aria-label={DONE} data-slot="cart-confirm-bar" className="ez:flex ez:min-h-(--ezd-control) ez:min-w-0 ez:flex-1 ez:items-center ez:gap-3 ez:md:hidden">
      <Photo src={added.photo} alt={added.name} sizes="48px" className="ez:size-12 ez:shrink-0" />
      <span className="ez:flex-1 ez:truncate ez:text-site-body">담기 완료</span>
      <ButtonLink href={cartHref} variant="outline" className={cn(toCart, "ez:px-4")}>
        장바구니 보기
      </ButtonLink>
      <IconButton aria-label="닫기" onClick={onClose} className="ez:-mx-3 ez:shrink-0">
        <Icon name="x" />
      </IconButton>
    </div>
  );
}
