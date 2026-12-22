import { EmptyState } from "../../components/empty-state";
import type { Schemas } from "../../types";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { AddressText } from "../parts/address-text";
import { AddressIcon } from "../parts/empty-icons";
import { lineList } from "../parts/line-item";

export type AddressRow = Schemas["AddressOut"];

type Action = (data: FormData) => void | Promise<void>;

const small = cn(
  "ez:inline-flex ez:h-8 ez:items-center ez:whitespace-nowrap ez:rounded-md ez:border ez:border-solid ez:border-primary-border ez:bg-transparent ez:px-3 ez:font-body ez:text-site-small ez:text-fg ez:no-underline ez:cursor-pointer ez:hover:bg-primary-tint",
  focusRing,
);

export function AddressBook({
  addresses,
  removeAction,
  defaultAction,
}: {
  addresses: AddressRow[];
  removeAction: Action;
  defaultAction?: Action;
}) {
  if (!addresses.length) {
    return (
      <EmptyState icon={<AddressIcon />} title="저장한 배송지 없음" align="start" />
    );
  }
  return (
    <div data-slot="address-book" className="ez:grid ez:gap-2 ez:text-fg">
      <ul className={lineList}>
        {addresses.map((a) => (
          <li key={a.id} className="ez:grid ez:gap-3 ez:border-0 ez:border-b ez:border-solid ez:border-primary-border ez:py-4">
            <div className="ez:grid ez:gap-site-text">
              <span>
                <span>{a.recipient}</span>
                {a.is_default && <span className="ez:ml-1.5 ez:text-site-small ez:font-normal ez:text-muted">기본 배송지</span>}
              </span>
              <span className="ez:text-site-small ez:text-muted">{a.phone}</span>
              <AddressText recipient="" postalCode={a.postal_code} address={a.address} detail={a.address_detail} />
            </div>
            <div className="ez:flex ez:flex-wrap ez:items-center ez:gap-2">
              {!a.is_default && defaultAction && (
                <form action={defaultAction}>
                  <input type="hidden" name="id" value={a.id} />
                  <button type="submit" className={small}>
                    기본으로 설정
                  </button>
                </form>
              )}
              {!a.is_default && (
                <form action={removeAction}>
                  <input type="hidden" name="id" value={a.id} />
                  <button
                    type="submit"
                    aria-label={`${a.recipient} 배송지 삭제`}
                    className={cn(small, "ez:border-transparent ez:px-2 ez:text-muted")}
                  >
                    삭제
                  </button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
