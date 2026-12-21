import type { ReactNode } from "react";
import { iconStroke } from "../../components/icon/icon";

const detail = "ez:stroke-muted";

function Icon({ children, size = 40 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={iconStroke(size)}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="ez:block ez:shrink-0"
    >
      {children}
    </svg>
  );
}

export const ReceiptIcon = () => (
  <Icon>
    <path d="M7 3h10a2 2 0 0 1 2 2v15.5l-2.33-1.5-2.34 1.5-2.33-1.5-2.33 1.5-2.34-1.5L5 20.5V5a2 2 0 0 1 2-2z" />
    <path d="M9 8.5h6M9 12.5h4" className={detail} />
  </Icon>
);

export const AddressIcon = () => (
  <Icon>
    <path d="M3 15l5-3.75L13 15v6H3z" className={detail} />
    <path d="M6.5 21v-3h3v3" className={detail} />
    <path d="M15.5 17s-5-4.3-5-8a5 5 0 0 1 10 0c0 3.7-5 8-5 8z" className="ez:fill-[color-mix(in_oklab,var(--ezd-primary)_10%,var(--ezd-surface))]" />
    <circle cx="15.5" cy="9" r="1.8" />
  </Icon>
);

export const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconStroke(16)} strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export { emptyAction } from "../../components/empty-state/empty-state";
