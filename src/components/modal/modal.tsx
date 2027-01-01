"use client";

import { useSyncExternalStore } from "react";
import { Dialog } from "../dialog/dialog";
import type { OverlayProps } from "../dialog/dialog";
import { Sheet } from "../sheet/sheet";

const WIDE = "(min-width: 48rem)";

function media(): MediaQueryList | null {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia(WIDE) : null;
}

function watch(changed: () => void) {
  const wide = media();
  wide?.addEventListener("change", changed);
  return () => wide?.removeEventListener("change", changed);
}

export function Modal(props: Omit<OverlayProps, "warning">) {
  const wide = useSyncExternalStore(
    watch,
    () => media()?.matches ?? false,
    () => false,
  );
  return wide ? <Dialog {...props} /> : <Sheet {...props} />;
}
