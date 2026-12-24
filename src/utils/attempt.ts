import { unstable_rethrow } from "next/navigation";
import type { FormState } from "../types";

export type DataAction = (data: FormData) => Promise<FormState | void>;

export function formOf(fields: Record<string, string | number | string[]>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) for (const one of [value].flat()) data.append(name, String(one));
  return data;
}

export async function attempt(work: () => Promise<FormState | void>): Promise<string | null> {
  try {
    return (await work())?.error ?? null;
  } catch (error) {
    unstable_rethrow(error);
    return "저장하지 못했어요. 다시 시도해 주세요.";
  }
}
