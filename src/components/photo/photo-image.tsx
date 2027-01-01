"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export function PhotoImage({
  src,
  alt,
  sizes,
  preload,
  fallback,
  dim,
}: {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  fallback?: ReactNode;
  dim?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback ?? null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className={cn("ez:object-cover", dim && "ez:opacity-38")}
      onError={() => setFailed(true)}
    />
  );
}
