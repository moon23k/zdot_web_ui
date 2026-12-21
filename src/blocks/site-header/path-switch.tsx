"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PathSwitch({ prefix, match, rest }: { prefix: string; match: ReactNode; rest: ReactNode }) {
  const path = usePathname() ?? "";
  return path === prefix || path.startsWith(`${prefix}/`) ? match : rest;
}
