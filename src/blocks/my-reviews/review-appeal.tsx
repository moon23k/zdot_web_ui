"use client";

import { useActionState, useState } from "react";
import { Button } from "../../components/button";
import { Field, TextArea } from "../../components/field";
import type { FormAction, FormState } from "../../types";
import { cn } from "../../utils/cn";
import { CountHint } from "../parts/count-hint";
import { form } from "../parts/form";
import { Notice } from "../parts/notice";

export function ReviewAppeal({ reviewId, action }: { reviewId: string; action: FormAction }) {
  const [state, submit, pending] = useActionState<FormState, FormData>(action, {});
  const [note, setNote] = useState("");
  return (
    <form data-slot="review-appeal" action={submit} className={cn(form, "ez:gap-4")}>
      <input type="hidden" name="review_id" value={reviewId} />
      <Field label="이의 신청 사유" labelHidden hint={<CountHint min={5} length={note.length} max={500} />}>
        <TextArea name="note" required minLength={5} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      {state.error && <Notice tone="error">{state.error}</Notice>}
      <div className="ez:pt-4">
        <Button type="submit" block disabled={pending || note.trim().length < 5}>
          이의 신청
        </Button>
      </div>
    </form>
  );
}
