"use client";

import { startTransition, useOptimistic, useState } from "react";
import { Button } from "../../components/button";
import { EmptyState } from "../../components/empty-state";
import { Icon } from "../../components/icon";
import { Sheet } from "../../components/sheet";
import type { FormAction, Schemas } from "../../types";
import { attempt, formOf, type DataAction } from "../../utils/attempt";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { AddressText } from "../parts/address-text";
import { lineList } from "../parts/line-item";
import { Notice } from "../parts/notice";
import { AddressAdd } from "./address-add";

export type AddressRow = Schemas["AddressOut"];

const small = cn(
  "ez:inline-flex ez:h-8 ez:items-center ez:whitespace-nowrap ez:rounded-md ez:border ez:border-solid ez:border-primary-border ez:bg-transparent ez:px-3 ez:font-body ez:text-site-small ez:text-fg ez:no-underline ez:cursor-pointer ez:hover:bg-primary-tint",
  focusRing,
);

export function AddressBook({
  addresses: saved,
  removeAction,
  defaultAction,
  addAction,
  mock,
}: {
  addresses: AddressRow[];
  removeAction: DataAction;
  defaultAction?: DataAction;
  addAction?: FormAction;
  mock?: boolean;
}) {
  const [addresses, patch] = useOptimistic(saved, (rows, { id, removed }: { id: string; removed: boolean }) =>
    removed ? rows.filter((a) => a.id !== id) : rows.map((a) => ({ ...a, is_default: a.id === id })),
  );
  const [failed, setFailed] = useState<{ id: string; error: string } | null>(null);
  const [adding, setAdding] = useState(false);
  const sheet = addAction && (
    <Sheet open={adding} title="새 배송지" onOpenChange={setAdding} tall>
      <AddressAdd action={addAction} mock={mock} onSaved={() => setAdding(false)} />
    </Sheet>
  );
  const run = (id: string, removed: boolean, action: DataAction) =>
    startTransition(async () => {
      patch({ id, removed });
      const error = await attempt(() => action(formOf({ id })));
      startTransition(() => setFailed(error ? { id, error } : null));
    });
  if (!addresses.length) {
    return (
      <>
        <EmptyState
          title="저장한 배송지 없음"
          action={addAction && { label: "새 배송지", icon: <Icon name="plus" />, variant: "primary", onPress: () => setAdding(true) }}
        />
        {sheet}
      </>
    );
  }
  return (
    <div data-slot="address-book" className="ez:grid ez:gap-3 ez:text-fg">
      <ul className={cn(lineList, "ez:grid ez:gap-3")}>
        {addresses.map((a) => (
          <li
            key={a.id}
            data-default={a.is_default || undefined}
            className={cn(
              "ez:grid ez:gap-3 ez:rounded-lg ez:border ez:border-solid ez:p-4",
              a.is_default ? "ez:border-primary ez:bg-primary-tint" : "ez:border-primary-border",
            )}
          >
            <div className="ez:grid ez:gap-site-text">
              <span className="ez:flex ez:items-baseline ez:justify-between ez:gap-3">
                <span>{a.recipient}</span>
                {a.is_default && <span className="ez:shrink-0 ez:text-site-small ez:text-muted">기본 배송지</span>}
              </span>
              <span className="ez:text-site-small ez:text-muted">{a.phone}</span>
              <AddressText recipient="" postalCode={a.postal_code} address={a.address} detail={a.address_detail} />
            </div>
            {!a.is_default && (
              <div className="ez:flex ez:flex-wrap ez:items-center ez:gap-2">
                {defaultAction && (
                  <button type="button" onClick={() => run(a.id, false, defaultAction)} className={small}>
                    기본으로 설정
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => run(a.id, true, removeAction)}
                  aria-label={`${a.recipient} 배송지 삭제`}
                  className={cn(small, "ez:border-transparent ez:px-2 ez:text-muted")}
                >
                  삭제
                </button>
              </div>
            )}
            {failed?.id === a.id && <Notice tone="error">{failed.error}</Notice>}
          </li>
        ))}
      </ul>
      {addAction && (
        <Button variant="outline" block onClick={() => setAdding(true)} className="ez:border-dashed">
          <Icon name="plus" />
          새 배송지
        </Button>
      )}
      {sheet}
    </div>
  );
}
