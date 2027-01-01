"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PathSwitch({ prefix, below, match, rest }: { prefix: string; below?: boolean; match: ReactNode; rest: ReactNode }) {
  const path = usePathname() ?? "";
  return (!below && path === prefix) || path.startsWith(`${prefix}/`) ? match : rest;
}
