import type { ReactNode } from "react";
import { Won } from "../../components/price";
import { cn } from "../../utils/cn";

const DOCK =
  "ez:max-lg:fixed ez:max-lg:inset-x-0 ez:max-lg:bottom-0 ez:max-lg:z-40 ez:max-lg:border-0 ez:max-lg:border-t ez:max-lg:border-solid ez:max-lg:border-site-line ez:max-lg:bg-surface ez:max-lg:px-page ez:max-lg:pt-3 ez:max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))]";

export function BuyBarAmount({ amount, unit }: { amount: string | number; unit?: string }) {
  return (
    <p data-slot="buy-bar-amount" className="ez:m-0 ez:mr-auto ez:text-site-heading ez:whitespace-nowrap ez:lg:hidden">
      {typeof amount === "number" ? <Won amount={amount} /> : <Won value={amount} />}
      {unit && <span className="ez:text-site-small ez:font-normal ez:text-muted"> / {unit}</span>}
    </p>
  );
}

export function BuyBar({
  amount,
  unit,
  mobileOnly = false,
  children,
  className,
}: {
  amount?: string | number | null;
  unit?: string;
  mobileOnly?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-slot="buy-bar" data-dock="" className={cn("ez:flex ez:items-center ez:gap-2", DOCK, mobileOnly && "ez:lg:hidden", className)}>
      {amount != null && amount !== "" && <BuyBarAmount amount={amount} unit={unit} />}
      {children}
    </div>
  );
}
