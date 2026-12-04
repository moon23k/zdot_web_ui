import { NeighborCards } from "../../blocks/neighbor-card";
import type { SectionProps } from "../../renderer/registry";

export const NEIGHBOR_STORES_TITLE = "우리 동네 가게";

export function NeighborStores({ data, context }: SectionProps<"neighbor_stores">) {
  if (data.items === null) return null;
  const items = data.items ?? [];
  return (
    <section data-slot="neighbor-stores" data-variant="gallery" id="neighbors" data-blank={items.length ? undefined : ""} className="ez:grid ez:gap-6 ez:text-fg">
      <h2 data-el="title" className="ez:m-0 ez:text-site-section">{NEIGHBOR_STORES_TITLE}</h2>
      <NeighborCards items={items} from={context.storeName} />
    </section>
  );
}
