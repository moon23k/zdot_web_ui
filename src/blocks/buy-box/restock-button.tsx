"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "../../components/button";
import { Dialog } from "../../components/dialog";
import { Field, Input } from "../../components/field";
import { iconStroke } from "../../components/icon/icon";
import { Select } from "../../components/select";
import type { ProductDetail } from "../../types";
import { attempt, type DataAction } from "../../utils/attempt";

const bell = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconStroke(16)} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export function RestockButton({ product, action }: { product: ProductDetail; action: DataAction }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const data = new FormData(event.currentTarget);
    start(async () => {
      const failed = await attempt(() => action(data));
      start(() => {
        setError(failed);
        if (failed) return;
        setDone(true);
        setOpen(false);
      });
    });
  };
  return (
    <>
      <Button variant="outline" disabled={done} onClick={() => setOpen(true)} className="ez:flex-1">
        {bell}
        {done ? "재입고 알림 신청 완료" : "재입고 알림"}
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title="재입고 알림">
        <form onSubmit={submit} className="ez:grid ez:gap-6">
          <input type="hidden" name="product" value={product.id} />
          {product.variants.length > 1 ? (
            <Field label={product.option_name ?? "옵션"}>
              <Select name="variant">
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label ?? "기본"}
                  </option>
                ))}
              </Select>
            </Field>
          ) : (
            <input type="hidden" name="variant" value={product.variants[0]?.id ?? ""} />
          )}
          <Field label="휴대폰 번호" error={error ?? undefined}>
            <Input name="phone" type="tel" required inputMode="tel" autoComplete="tel" pattern="[0-9\-]{9,20}" placeholder="010-0000-0000" />
          </Field>
          <Button type="submit" block loading={pending}>
            신청
          </Button>
        </form>
      </Dialog>
    </>
  );
}
