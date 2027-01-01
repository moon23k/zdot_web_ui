"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { Icon } from "../../components/icon";
import { IconButton } from "../../components/icon-button";
import { SearchField } from "../../components/search-field";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import type { CatalogLink } from "../catalog-view";
import { HeaderHost } from "../site-header/header-pin";
import { SearchPanel } from "./search-panel";

const WAIT = 200;

const LABEL = "상품 검색";

export type SearchFormProps = {
  action: string;
  categories: CatalogLink[];
  popular?: ReactNode;
  find: (query: string) => Promise<ProductSummary[]>;
  defaultQuery?: string;
  defaultOpen?: boolean;
};

function useFound(text: string, find: SearchFormProps["find"]): ProductSummary[] {
  const query = text.trim();
  const [found, setFound] = useState<ProductSummary[]>([]);
  useEffect(() => {
    if (!query) return;
    let live = true;
    const keep = (items: ProductSummary[]) => {
      if (live) setFound(items);
    };
    const id = setTimeout(() => find(query).then(keep, () => keep([])), WAIT);
    return () => {
      live = false;
      clearTimeout(id);
    };
  }, [query, find]);
  return query ? found : [];
}

export function SearchOverlay({ action, categories, popular, find, defaultQuery = "", defaultOpen, trigger, container, field = "line" }: SearchFormProps & { trigger?: ReactNode; container?: HTMLElement | null; field?: "line" | "pill" }) {
  const host = useContext(HeaderHost);
  const [text, setText] = useState(defaultQuery);
  const products = useFound(text, find);
  return (
    <DialogPrimitive.Root defaultOpen={defaultOpen}>
      <DialogPrimitive.Trigger asChild>
        {trigger ?? (
          <IconButton tone="fg" aria-label="검색" data-search="">
            <Icon name="search" />
          </IconButton>
        )}
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal container={container ?? host}>
        <DialogPrimitive.Overlay className="ez:fixed ez:inset-0 ez:z-50 ez:bg-overlay" />
        <DialogPrimitive.Content
          data-slot="search-overlay"
          aria-describedby={undefined}
          className="ez:fixed ez:inset-x-0 ez:top-0 ez:z-50 ez:max-h-dvh ez:overflow-y-auto ez:font-body ez:focus:outline-none ez:max-md:h-dvh ez:max-md:bg-surface"
        >
          <DialogPrimitive.Title className="ez:sr-only">{LABEL}</DialogPrimitive.Title>
          <div className="ez:bg-surface">
            <div className={cn("ez:mx-auto ez:box-border ez:flex ez:max-w-wrap ez:items-center ez:px-page", field === "pill" ? "ez:pt-3 ez:lg:pt-6" : "ez:h-16 ez:lg:h-20")}>
              <SearchField
                variant={field}
                action={action}
                label={LABEL}
                placeholder="검색"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="ez:flex-1"
                end={
                  <DialogPrimitive.Close asChild>
                    <IconButton tone="fg" aria-label="닫기">
                      <Icon name="x" />
                    </IconButton>
                  </DialogPrimitive.Close>
                }
              />
            </div>
          </div>
          <div className="ez:mx-auto ez:box-border ez:max-w-wrap ez:md:px-page">
            <SearchPanel
              action={action}
              query={text.trim()}
              categories={categories}
              popular={popular}
              products={products}
              className="ez:bg-surface ez:px-page ez:pt-4 ez:pb-12 ez:md:rounded-b-lg ez:md:px-8 ez:md:pb-8"
            />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function SearchDrop({ action, categories, popular, find, defaultQuery = "", defaultOpen = false, className }: SearchFormProps & { className?: string }) {
  const [text, setText] = useState(defaultQuery);
  const [open, setOpen] = useState(defaultOpen);
  const products = useFound(text, find);
  return (
    <div
      data-slot="search-drop"
      className={cn("ez:relative", open && "ez:z-50", className)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      {open && <div aria-hidden="true" className="ez:fixed ez:inset-0 ez:bg-overlay" onClick={() => setOpen(false)} />}
      <SearchField action={action} label={LABEL} placeholder="검색" value={text} onChange={(e) => setText(e.target.value)} className="ez:relative" />
      {open && (
        <div tabIndex={-1} className="ez:absolute ez:inset-x-0 ez:top-full ez:mt-1 ez:max-h-[calc(100dvh-8rem)] ez:overflow-y-auto ez:rounded-lg ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-4 ez:outline-none">
          <SearchPanel narrow action={action} query={text.trim()} categories={categories} popular={popular} products={products} />
        </div>
      )}
    </div>
  );
}
