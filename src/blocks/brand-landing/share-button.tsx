"use client";

import { useEffect, useState } from "react";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const COPIED_MS = 2000;

export const SHARE_LABEL = { share: "공유", copied: "링크를 복사했어요" } as const;

export function ShareButton({ url, title, text, className }: { url: string; title: string; text?: string | null; className?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);
  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: text ?? undefined, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <>
      <button
        type="button"
        onClick={share}
        aria-label={SHARE_LABEL.share}
        data-slot="brand-share"
        className={cn(
          "ez:inline-flex ez:shrink-0 ez:items-center ez:justify-center ez:rounded-full ez:border ez:border-solid ez:border-fg/30 ez:bg-surface ez:p-0 ez:text-fg ez:cursor-pointer",
          focusRing,
          className,
        )}
      >
        <Icon name={copied ? "check" : "upload"} />
      </button>
      <span role="status" className="ez:sr-only">
        {copied ? SHARE_LABEL.copied : ""}
      </span>
    </>
  );
}
