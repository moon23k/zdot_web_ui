"use client";

import NextLink from "next/link";
import { HoverCard } from "radix-ui";
import { useContext, useRef, useState, type ReactElement } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { HeaderHost, MENU_ALL, type MenuItem } from "./header-pin";

const LOOK = {
  line: "ez:border ez:border-solid ez:border-site-line ez:bg-surface",
  raised: "ez:bg-raised",
  lift: "ez:fx-lift ez:bg-raised",
};

export type NavPanelLook = keyof typeof LOOK;

const row = cn("ez:flex ez:min-h-9 ez:items-center ez:px-4 ez:text-site-body ez:font-normal ez:whitespace-nowrap ez:no-underline", focusRing);

function Rows({ group, onPick }: { group: MenuItem; onPick: () => void }) {
  return (
    <ul className="ez:m-0 ez:grid ez:list-none ez:p-0">
      {[{ label: MENU_ALL, href: group.href }, ...(group.children ?? [])].map((item) => (
        <li key={item.href}>
          <NextLink href={item.href} onClick={onPick} className={cn(row, "ez:text-fg ez:hover:text-muted")}>
            {item.label}
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

export function NavPanel({ groups, look = "line", children }: { groups: MenuItem[]; look?: NavPanelLook; children: ReactElement }) {
  const host = useContext(HeaderHost);
  const trigger = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [gap, setGap] = useState(0);
  if (!host) return children;
  const shut = () => setOpen(false);
  const change = (next: boolean) => {
    if (next && trigger.current) setGap(host.getBoundingClientRect().top - trigger.current.getBoundingClientRect().bottom);
    setOpen(next);
  };
  return (
    <HoverCard.Root open={open} onOpenChange={change} openDelay={100} closeDelay={200}>
      <HoverCard.Trigger asChild ref={trigger} onClick={shut}>
        {children}
      </HoverCard.Trigger>
      <HoverCard.Portal container={host}>
        <HoverCard.Content data-slot="nav-panel" align="start" sideOffset={gap} collisionPadding={16} className="ez:relative ez:z-50 ez:font-body ez:text-fg">
          <span aria-hidden="true" className="ez:absolute ez:-top-0.5 ez:left-0 ez:h-0.5 ez:w-(--radix-hover-card-trigger-width) ez:bg-fg" />
          <div className={cn("ez:flex ez:w-max ez:rounded-lg ez:py-2", LOOK[look])}>
            {groups.map((group) => (
              <div key={group.href} className="ez:min-w-40">
                {groups.length > 1 && (
                  <NextLink href={group.href} onClick={shut} className={cn(row, "ez:text-muted ez:hover:text-fg")}>
                    {group.label}
                  </NextLink>
                )}
                <Rows group={group} onPick={shut} />
              </div>
            ))}
          </div>
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
