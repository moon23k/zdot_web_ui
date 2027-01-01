"use client";

import { useActionState } from "react";
import { Button } from "../../components/button";
import { Checkbox } from "../../components/checkbox";
import { FormStack } from "../../components/form-stack";
import type { FormAction, FormState } from "../../types";
import { AddressForm } from "../address-form";
import { Notice } from "../parts/notice";

export function AddressAdd({ action, mock, onSaved }: { action: FormAction; mock?: boolean; onSaved: () => void }) {
  const [state, submit, pending] = useActionState<FormState, FormData>(async (last, data) => {
    const next = await action(last, data);
    if (next.ok) onSaved();
    return next;
  }, {});
  return (
    <FormStack action={submit}>
      <div>
        <AddressForm mock={mock} bare />
      </div>
      <Checkbox name="is_default" label="기본 배송지로 저장" />
      {state.error && <Notice tone="error">{state.error}</Notice>}
      <Button type="submit" block loading={pending}>
        배송지 저장
      </Button>
    </FormStack>
  );
}
