import Image from "next/image";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export const STORE_MAP_LABEL = "지도 보기";

export type StoreMapPlace = {
  address?: string | null;
  lat?: number | null;
  lng?: number | null;
  name?: string | null;
};

export function hasCoords<T extends StoreMapPlace>(place: T | null | undefined): place is T & { lat: number; lng: number } {
  return typeof place?.lat === "number" && typeof place?.lng === "number" && Number.isFinite(place.lat) && Number.isFinite(place.lng);
}

export function storeMapHref(place: StoreMapPlace): string | null {
  const address = place.address?.trim() || null;
  if (hasCoords(place)) {
    const label = place.name?.trim() || address || "";
    return `https://map.kakao.com/link/map/${encodeURIComponent(label.replaceAll(",", " "))},${place.lat},${place.lng}`;
  }
  return address ? `https://map.naver.com/p/search/${encodeURIComponent(address)}` : null;
}

export function StorePin({ logo, className }: { logo?: string | null; className?: string }) {
  if (!logo) return <Icon name="pin" className={cn("ez:relative ez:size-8 ez:text-muted", className)} />;
  return (
    <span data-el="pin" aria-hidden="true" className={cn("ez:relative ez:flex ez:size-12 ez:items-center ez:justify-center", className)}>
      <span className="ez:absolute ez:-bottom-1.5 ez:left-1/2 ez:size-3 ez:-translate-x-1/2 ez:rotate-45 ez:border ez:border-solid ez:border-site-line ez:bg-surface" />
      <span className="ez:relative ez:block ez:size-12 ez:overflow-hidden ez:rounded-full ez:border-2 ez:border-solid ez:border-surface ez:bg-surface ez:ring-1 ez:ring-site-line">
        <Image src={logo} alt="" fill unoptimized sizes="48px" className="ez:object-cover" />
      </span>
    </span>
  );
}

export function StoreMap({
  address,
  lat,
  lng,
  name,
  logo,
  href,
  caption = true,
  className,
}: StoreMapPlace & {
  logo?: string | null;
  href?: string | null;
  caption?: boolean;
  className?: string;
}) {
  const place = { address, lat, lng, name };
  const link = href ?? storeMapHref(place);
  const coords = hasCoords(place);
  const frame = cn(
    "ez:relative ez:flex ez:aspect-[4/3] ez:w-full ez:items-center ez:justify-center ez:overflow-hidden ez:bg-surface-alt ez:text-fg ez:no-underline ez:lg:aspect-[2/1]",
    className,
  );
  const body = (
    <>
      <StorePin logo={logo} />
      {link && caption && (
        <span data-el="map-link" className="ez:absolute ez:bottom-3 ez:left-3 ez:inline-flex ez:h-8 ez:items-center ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:px-3 ez:text-site-small ez:text-fg">
          {STORE_MAP_LABEL}
        </span>
      )}
    </>
  );
  const attrs = { "data-slot": "store-map", "data-lat": coords ? place.lat : undefined, "data-lng": coords ? place.lng : undefined };
  if (!link) {
    return (
      <div {...attrs} className={frame}>
        {body}
      </div>
    );
  }
  return (
    <a {...attrs} href={link} target="_blank" rel="noopener noreferrer" aria-label={STORE_MAP_LABEL} className={cn(frame, focusRing)}>
      {body}
    </a>
  );
}
