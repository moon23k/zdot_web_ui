import Image from "next/image";
import type { NeighborStore } from "../../renderer/registry";
import { Bar } from "../../sections/kit";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

export function distanceText(meters: number | null | undefined): string | null {
  if (typeof meters !== "number" || !Number.isFinite(meters) || meters < 0) return null;
  if (meters < 1000) return `${Math.round(meters)}m`;
  return `${(meters / 1000).toFixed(1).replace(/\.0$/, "")}km`;
}

const card = "ez:flex ez:h-full ez:flex-col ez:overflow-hidden ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:text-fg ez:no-underline";

const cover = "ez:relative ez:block ez:aspect-[4/3] ez:w-full ez:overflow-hidden ez:bg-surface-alt";

const tile = "ez:absolute ez:bottom-3 ez:left-3 ez:block ez:size-10 ez:overflow-hidden ez:rounded-md ez:border-2 ez:border-solid ez:border-surface ez:bg-surface-alt";

const foot = "ez:mt-auto ez:flex ez:items-baseline ez:justify-between ez:gap-3 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-3 ez:text-site-small";

function Cover({ store }: { store: NeighborStore }) {
  const photo = store.cover_url || null;
  const logo = store.logo_url || null;
  return (
    <span data-el="cover" data-empty={photo || logo ? undefined : ""} className={cover}>
      {photo ? (
        <Image src={photo} alt="" fill unoptimized sizes="(max-width: 768px) 80vw, 400px" className="ez:object-cover" />
      ) : logo ? (
        <Image src={logo} alt="" fill unoptimized sizes="(max-width: 768px) 80vw, 400px" className="ez:object-contain ez:p-[12%]" />
      ) : null}
      {photo && (
        <span data-el="logo" data-empty={logo ? undefined : ""} className={tile}>
          {logo && <Image src={logo} alt="" fill unoptimized sizes="40px" className="ez:object-cover" />}
        </span>
      )}
    </span>
  );
}

export function NeighborCard({ store, from, className }: { store: NeighborStore; from?: string | null; className?: string }) {
  const meta = [store.trade, store.dong, distanceText(store.distance_m)].filter((v): v is string => Boolean(v?.trim()));
  const guest = from?.trim() ? `${from.trim()} 손님` : null;
  return (
    <a href={store.url} data-slot="neighbor-card" className={cn(card, "ez:group", focusRing, className)}>
      <Cover store={store} />
      <span className="ez:flex ez:flex-1 ez:flex-col ez:gap-3 ez:px-4 ez:pt-3.5 ez:pb-4">
        <span className="ez:grid ez:gap-0.5">
          <span data-el="body" data-script={scriptOf(store.name)} className="ez:truncate ez:text-site-item ez:font-normal ez:underline-offset-4 ez:group-hover:underline">
            {store.name}
          </span>
          {meta.length > 0 && <span className="ez:truncate ez:text-site-small ez:text-muted">{meta.join(" · ")}</span>}
        </span>
        <span className={foot}>
          {guest && <span data-script={scriptOf(guest)} className="ez:min-w-0 ez:truncate ez:text-muted">{guest}</span>}
          <span className={cn("ez:shrink-0 ez:text-fg", !guest && "ez:ml-auto")}>{store.perk}</span>
        </span>
      </span>
    </a>
  );
}

export function BlankNeighborCard({ className }: { className?: string }) {
  return (
    <span data-slot="neighbor-card" data-blank="" aria-hidden="true" className={cn(card, className)}>
      <span className={cover} />
      <span className="ez:flex ez:flex-1 ez:flex-col ez:gap-3 ez:px-4 ez:pt-3.5 ez:pb-4">
        <span className="ez:grid ez:gap-2 ez:text-site-item">
          <Bar size="mid" block />
          <span className="ez:text-site-small">
            <Bar size="short" block />
          </span>
        </span>
        <span className={foot}>
          <Bar size="short" />
          <Bar size="short" />
        </span>
      </span>
    </span>
  );
}

const list = "ez:m-0 ez:flex ez:list-none ez:snap-x ez:snap-mandatory ez:gap-3 ez:overflow-x-auto ez:p-0 ez:md:grid ez:md:grid-cols-3 ez:md:gap-5 ez:md:overflow-visible";

const cell = "ez:w-[78%] ez:max-w-80 ez:shrink-0 ez:snap-start ez:md:w-auto ez:md:max-w-none";

export function NeighborCards({ items, from, className }: { items: NeighborStore[]; from?: string | null; className?: string }) {
  return (
    <ul data-slot="neighbor-cards" className={cn(list, className)}>
      {items.length
        ? items.map((s, i) => (
            <li key={`${s.url}-${i}`} className={cell}>
              <NeighborCard store={s} from={from} />
            </li>
          ))
        : [0, 1, 2].map((i) => (
            <li key={i} className={cell}>
              <BlankNeighborCard />
            </li>
          ))}
    </ul>
  );
}
