"use client";

import NextLink from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { overlaySurface } from "../../components/dialog/dialog";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export const HeaderHost = createContext<HTMLElement | null>(null);

const STUCK_AFTER = 8;

export const MENU_ALL = "전체 보기";

export type MenuItem = { label: string; href: string; children?: { label: string; href: string }[] };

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
      <HeaderHost.Provider value={host}>{children}</HeaderHost.Provider>
      <div ref={setHost} data-slot="header-menu-host" />
    </div>
  );
}

const square = "ez:inline-flex ez:size-11 ez:shrink-0 ez:cursor-pointer ez:items-center ez:justify-center ez:border-0 ez:bg-transparent ez:p-0 ez:text-fg";

const row = cn("ez:flex ez:min-h-12 ez:items-center ez:justify-between ez:text-site-body ez:font-normal ez:text-fg ez:no-underline", focusRing);

const quiet = cn("ez:flex ez:min-h-11 ez:items-center ez:text-site-body ez:text-muted ez:no-underline", focusRing);

function MenuGroup({ item, open, onPick }: { item: MenuItem; open: boolean; onPick: () => void }) {
  return (
    <details open={open} className="ez:group">
      <summary className={cn(row, "ez:cursor-pointer ez:list-none ez:[&::-webkit-details-marker]:hidden")}>
        {item.label}
        <Icon name="down" className="ez:text-muted ez:transition-transform ez:group-open:rotate-180" />
      </summary>
      <div className="ez:grid ez:pb-4 ez:pl-4">
        {[{ label: MENU_ALL, href: item.href }, ...(item.children ?? [])].map((child) => (
          <NextLink key={child.href} href={child.href} onClick={onPick} className={quiet}>
            {child.label}
          </NextLink>
        ))}
      </div>
    </details>
  );
}

export type HeaderMenuProps = { items: MenuItem[]; more?: MenuItem[]; name?: string; search?: ReactNode; instagram?: string | null };

export function HeaderMenu({ items, more = [], name, search, instagram }: HeaderMenuProps) {
  const host = useContext(HeaderHost);
  const [open, setOpen] = useState(false);
  if (!items.length && !more.length) return null;
  const shut = () => setOpen(false);
  const first = items.findIndex((item) => item.children?.length);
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
            onOpenAutoFocus={(e) => e.preventDefault()}
            className={cn(overlaySurface, "ez:fixed ez:inset-y-0 ez:left-0 ez:z-50 ez:flex ez:w-full ez:flex-col ez:overflow-y-auto ez:px-page ez:pb-4 ez:focus:outline-none ez:md:w-90")}
          >
            <div className="ez:flex ez:h-16 ez:shrink-0 ez:items-center ez:gap-x-1">
              <DialogPrimitive.Close aria-label="닫기" className={cn(square, "ez:-ml-2.5", focusRing)}>
                <Icon name="x" size="lg" />
              </DialogPrimitive.Close>
              <DialogPrimitive.Title className={name ? "ez:m-0 ez:min-w-0 ez:truncate ez:text-site-heading ez:font-normal" : "ez:sr-only"}>{name ?? "메뉴"}</DialogPrimitive.Title>
            </div>
            {search && <div className="ez:shrink-0 ez:pt-2">{search}</div>}
            <nav aria-label="주요 메뉴" className="ez:grid ez:py-4">
              {items.map((item, i) =>
                item.children?.length ? (
                  <MenuGroup key={`${item.href}-${item.label}`} item={item} open={i === first} onPick={shut} />
                ) : (
                  <NextLink key={`${item.href}-${item.label}`} href={item.href} onClick={shut} className={row}>
                    {item.label}
                  </NextLink>
                ),
              )}
            </nav>
            {(more.length > 0 || instagram) && (
              <div className="ez:mt-auto ez:flex ez:min-h-16 ez:shrink-0 ez:items-center ez:gap-x-8 ez:border-0 ez:border-t ez:border-solid ez:border-site-line">
                {more.map((item) => (
                  <NextLink key={`${item.href}-${item.label}`} href={item.href} onClick={shut} className={quiet}>
                    {item.label}
                  </NextLink>
                ))}
                {instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="인스타그램" className={cn(square, "ez:-mr-2.5 ez:ml-auto", focusRing)}>
                    <Icon name="instagram" size="lg" />
                  </a>
                )}
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </DialogPrimitive.Root>
  );
}
