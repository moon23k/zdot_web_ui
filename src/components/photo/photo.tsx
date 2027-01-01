import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { PhotoImage } from "./photo-image";
import { iconStroke } from "../icon/icon";

const TILES = [
  "ez:bg-tile-1",
  "ez:bg-tile-2",
  "ez:bg-tile-3",
  "ez:bg-tile-4",
  "ez:bg-tile-5",
];
const STRONG_TILES = [
  "ez:bg-tile-strong-1",
  "ez:bg-tile-strong-2",
  "ez:bg-tile-strong-3",
  "ez:bg-tile-strong-4",
];

function seed(text: string): number {
  let value = 0;
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) % 9973;
  return value;
}

type PhotoPlaces = {
  topStart?: ReactNode;
  topEnd?: ReactNode;
  bottomStart?: ReactNode;
  bottomEnd?: ReactNode;
  center?: ReactNode;
  bottomBar?: ReactNode;
};

const corners = "ez:flex ez:justify-between ez:gap-2 ez:p-1 ez:@min-[85px]:p-[clamp(0.5rem,calc(var(--ezd-radius-lg)*0.293),0.625rem)]";

function Corners({ start, end, className }: { start: ReactNode; end: ReactNode; className: string }) {
  if (!start && !end) return null;
  return (
    <span className={cn(corners, className)}>
      {start && <span className="ez:flex ez:min-w-0">{start}</span>}
      {end && <span className="ez:ml-auto ez:flex ez:min-w-0">{end}</span>}
    </span>
  );
}

function Places({ topStart, topEnd, bottomStart, bottomEnd, center, bottomBar }: PhotoPlaces) {
  if (!topStart && !topEnd && !bottomStart && !bottomEnd && !center && !bottomBar) return null;
  return (
    <span data-slot="photo-places" className="ez:@container ez:absolute ez:inset-0 ez:block">
      <Corners start={topStart} end={topEnd} className="ez:absolute ez:inset-x-0 ez:top-0 ez:items-start" />
      {center && <span className="ez:absolute ez:top-1/2 ez:left-1/2 ez:flex ez:-translate-x-1/2 ez:-translate-y-1/2">{center}</span>}
      <span className="ez:absolute ez:inset-x-0 ez:bottom-0 ez:block">
        <Corners start={bottomStart} end={bottomEnd} className="ez:items-end" />
        {bottomBar}
      </span>
    </span>
  );
}

export function Photo({
  src,
  alt,
  preload,
  sizes = "(max-width: 640px) 50vw, 320px",
  className,
  tone,
  strong,
  dim,
  iconClassName,
  ...places
}: {
  src: string | null | undefined;
  alt: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
  tone?: number;
  strong?: boolean;
  dim?: boolean;
  iconClassName?: string;
} & PhotoPlaces) {
  const tiles = strong ? STRONG_TILES : TILES;
  const icon = (
    <svg
      viewBox="0 0 24 24"
      className={cn("ez:size-8 ez:max-h-2/5 ez:max-w-2/5", iconClassName)}
      fill="none"
      stroke="currentColor"
      strokeWidth={iconStroke(32)}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M21 16l-5-5-9 9" />
    </svg>
  );
  return (
    <div
      data-slot="photo"
      data-el="photo"
      data-empty={src ? undefined : ""}
      className={cn(
        "ez:relative ez:box-border ez:flex ez:w-full ez:items-center ez:justify-center ez:aspect-photo ez:overflow-hidden ez:rounded-lg",
        tiles[(tone ?? seed(alt)) % tiles.length],
        strong ? "ez:text-tile-ink-strong" : "ez:text-tile-ink",
        className
      )}
    >
      {src ? (
        <PhotoImage
          key={src}
          src={src}
          alt={alt}
          sizes={sizes}
          preload={preload}
          fallback={icon}
          dim={dim}
        />
      ) : (
        icon
      )}
      <Places {...places} />
    </div>
  );
}
