import type { SectionProps } from "../../renderer/registry";
import { won } from "../../utils/format";

export function guideRows(data: SectionProps<"shop_guide">["data"], shipping: SectionProps["context"]["shipping"]) {
  const fee = shipping ? (shipping.base_fee ? won(shipping.base_fee) : "무료") : null;
  const free = shipping?.free_threshold ? `${won(shipping.free_threshold)} 이상 무료` : null;
  return {
    delivery: shipping ? { label: "배송비", value: [fee, free].filter(Boolean).join("\u00a0· ") } : null,
    exchange: shipping ? { label: "교환 배송비", value: won(shipping.exchange_fee) } : null,
    returns: shipping ? { label: "반품 배송비", value: won(shipping.return_fee), days: shipping.return_days, href: data.returns ?? null } : null,
    center: data.phone ? { label: "고객센터", value: data.phone, href: `tel:${data.phone}`, hours: data.hours ?? null } : null,
  };
}
