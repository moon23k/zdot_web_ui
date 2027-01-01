import type { ReactNode } from "react";

export function ActionRow({ children }: { children: ReactNode }) {
  return (
    <div data-slot="action-row" className="ez:flex ez:flex-wrap ez:items-start ez:gap-2 ez:max-md:*:flex-1">
      {children}
    </div>
  );
}

export function ActionStack({ lead, children }: { lead?: ReactNode; children?: ReactNode }) {
  return (
    <div data-slot="action-stack" className="ez:grid ez:gap-2 ez:md:flex ez:md:flex-wrap ez:md:items-start">
      {lead && <div className="ez:grid ez:md:order-last ez:md:ml-auto">{lead}</div>}
      {children}
    </div>
  );
}
