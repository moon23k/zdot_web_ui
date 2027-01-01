"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Button } from "../../components/button";
import { Field, TextArea } from "../../components/field";
import { Photo } from "../../components/photo";
import { STAR_PATH } from "../../components/star-row";
import type { FormAction, FormState } from "../../types";
import { cn } from "../../utils/cn";
import { fieldset } from "../parts/choice";
import { CountHint } from "../parts/count-hint";
import { form } from "../parts/form";
import { Notice } from "../parts/notice";
import { scriptOf } from "../../utils/writing";

export type ReviewFormLayout = "inline" | "stack";

const STAR = {
  inline: { row: "ez:shrink-0", cell: "ez:w-8", icon: "ez:size-6" },
  stack: { row: "ez:-ml-1.5", cell: "ez:w-11", icon: "ez:size-8" },
} as const;

function Stars({ name, value, layout, onPick }: { name: string; value: number; layout: ReviewFormLayout; onPick: (n: number) => void }) {
  const star = STAR[layout];
  return (
    <fieldset className={cn(fieldset, "ez:flex", star.row)}>
      <legend className="ez:sr-only">{name} 별점</legend>
      {[1, 2, 3, 4, 5].map((n) => (
        <label
          key={n}
          data-star={n <= value ? "on" : undefined}
          className={cn(
            "ez:flex ez:h-11 ez:cursor-pointer ez:items-center ez:justify-center ez:rounded-md",
            "ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-primary",
            star.cell,
            n <= value ? "ez:text-star" : "ez:text-site-field",
          )}
        >
          <input type="radio" name="rating" value={n} required checked={value === n} onChange={() => onPick(n)} className="ez:sr-only" />
          <span className="ez:sr-only">{n}점</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className={star.icon}>
            <path fill="currentColor" d={STAR_PATH} />
          </svg>
        </label>
      ))}
    </fieldset>
  );
}

export function ReviewForm({
  orderItemId,
  productName,
  option,
  imageSrc,
  action,
  word = "후기",
  layout = "inline",
}: {
  orderItemId: string;
  productName: string;
  option?: string | null;
  imageSrc?: string | null;
  action: FormAction;
  word?: string;
  layout?: ReviewFormLayout;
}) {
  const [state, submit, pending] = useActionState<FormState, FormData>(action, {});
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const box = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const typed = box.current?.querySelector("textarea")?.value;
    const picked = box.current?.querySelector<HTMLInputElement>('input[name="rating"]:checked')?.value;
    if (typed) setBody(typed);
    if (picked) setRating(Number(picked));
  }, []);
  if (state.ok) return <Notice tone="state">{productName} {word} 작성 완료</Notice>;
  const stack = layout === "stack";
  const stars = <Stars name={productName} value={rating} layout={layout} onPick={setRating} />;
  return (
    <form ref={box} data-slot="review-form" data-layout={layout} action={submit} className={cn(form, stack && "ez:gap-4")}>
      <input type="hidden" name="order_item_id" value={orderItemId} />
      <div className="ez:flex ez:items-center ez:gap-3">
        {imageSrc !== undefined &&
          (stack ? (
            <Photo src={imageSrc} alt="" sizes="52px" iconClassName="ez:hidden" className="ez:size-13 ez:shrink-0 ez:rounded-sm" />
          ) : (
            <Photo src={imageSrc} alt="" sizes="48px" className="ez:w-12 ez:shrink-0 ez:aspect-[4/5]" />
          ))}
        <span className={cn("ez:grid ez:min-w-0 ez:flex-1", stack && "ez:gap-1")}>
          <span className={stack ? "ez:truncate" : "ez:line-clamp-2"}>{productName}</span>
          {option && <span data-script={scriptOf(option)} className="ez:text-site-small ez:text-muted">{option}</span>}
        </span>
        {!stack && stars}
      </div>
      {stack && stars}
      <Field label={word} labelHidden={stack} hint={<CountHint min={5} length={body.length} max={2000} />}>
        <TextArea name="body" required minLength={5} maxLength={2000} value={body} onChange={(e) => setBody(e.target.value)} />
      </Field>
      {state.error && <Notice tone="error">{state.error}</Notice>}
      <div className={cn(stack && "ez:pt-4")}>
        <Button type="submit" block disabled={pending || !rating || body.trim().length < 5}>
          {word} 등록
        </Button>
      </div>
    </form>
  );
}
