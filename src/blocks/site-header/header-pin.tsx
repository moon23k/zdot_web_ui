"use client";

import NextLink from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { overlaySurface } from "../../components/dialog/dialog";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const Host = createContext<HTMLElement | null>(null);

const STUCK_AFTER = 8;

export type MenuItem = { label: string; href: string };

export function HeaderPin({ children }: { children: ReactNode }) {
  const [stuck, setStuck] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    const read = () => setStuck(window.scrollY > STUCK_AFTER);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return (
    <div data-slot="header-pin" data-stuck={stuck ? "" : undefined} className="ez:sticky ez:top-0 ez:z-40">
      <Host.Provider value={host}>{children}</Host.Provider>
      <div ref={setHost} data-slot="header-menu-host" />
    </div>
  );
}

const square = "ez:inline-flex ez:size-11 ez:shrink-0 ez:cursor-pointer ez:items-center ez:justify-center ez:border-0 ez:bg-transparent ez:p-0 ez:text-fg";

export function HeaderMenu({ items, more = [] }: { items: MenuItem[]; more?: MenuItem[] }) {
  const host = useContext(Host);
  const [open, setOpen] = useState(false);
  if (!items.length && !more.length) return null;
  const shut = () => setOpen(false);
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger data-slot="header-menu" aria-label="메뉴" className={cn(square, "ez:-ml-2.5 ez:lg:hidden", focusRing)}>
        <Icon name="menu" size="lg" />
      </DialogPrimitive.Trigger>
      {host && (
        <DialogPrimitive.Portal container={host}>
          <DialogPrimitive.Overlay className="ez:fixed ez:inset-0 ez:z-50 ez:bg-overlay" />
          <DialogPrimitive.Content
            data-slot="header-menu-panel"
            aria-describedby={undefined}
            className={cn(overlaySurface, "ez:fixed ez:inset-y-0 ez:left-0 ez:z-50 ez:flex ez:w-[min(22.5rem,calc(100vw-3.5rem))] ez:flex-col ez:overflow-y-auto ez:px-page ez:pb-10 ez:focus:outline-none")}
          >
            <div className="ez:flex ez:h-16 ez:shrink-0 ez:items-center">
              <DialogPrimitive.Title className="ez:sr-only">메뉴</DialogPrimitive.Title>
              <DialogPrimitive.Close aria-label="닫기" className={cn(square, "ez:-ml-2.5", focusRing)}>
                <Icon name="x" size="lg" />
              </DialogPrimitive.Close>
            </div>
            <nav aria-label="주요 메뉴" className="ez:grid ez:pt-4">
              {items.map((item) => (
                <NextLink key={`${item.href}-${item.label}`} href={item.href} onClick={shut} className={cn("ez:flex ez:min-h-13 ez:items-center ez:text-site-heading ez:font-normal ez:text-fg ez:no-underline", focusRing)}>
                  {item.label}
                </NextLink>
              ))}
            </nav>
            {more.length > 0 && (
              <div className="ez:mt-6 ez:grid ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-4">
                {more.map((item) => (
                  <NextLink key={`${item.href}-${item.label}`} href={item.href} onClick={shut} className={cn("ez:flex ez:min-h-11 ez:items-center ez:text-site-body ez:text-muted ez:no-underline", focusRing)}>
                    {item.label}
                  </NextLink>
                ))}
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </DialogPrimitive.Root>
  );
}
