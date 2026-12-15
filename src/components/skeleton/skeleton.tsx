import { cn } from "../../utils/cn";

export type SkeletonShape = "block" | "text" | "media" | "circle" | "badge";

export type SkeletonSpan = "long" | "mid" | "short";

export type SkeletonText = "title" | "heading" | "item" | "body" | "small" | "caption";

const TEXT = {
  title: "ez:text-site-title",
  heading: "ez:text-site-heading",
  item: "ez:text-site-item",
  body: "ez:text-site-body",
  small: "ez:text-site-small",
  caption: "ez:text-site-caption",
} as const satisfies Record<SkeletonText, string>;

const SPAN = { long: "ez:w-[10em]", mid: "ez:w-[6em]", short: "ez:w-[3em]" } as const satisfies Record<SkeletonSpan, string>;

const bar = "ez:block ez:bg-fg/10 ez:animate-pulse ez:motion-reduce:animate-none";

export function Skeleton({
  shape = "block",
  text = "body",
  lines = 1,
  span,
  className,
}: {
  shape?: SkeletonShape;
  text?: SkeletonText;
  lines?: number;
  span?: SkeletonSpan;
  className?: string;
}) {
  if (shape === "text") {
    const count = Math.max(1, lines);
    return (
      <span aria-hidden="true" data-slot="skeleton" data-shape="text" className={cn("ez:block", TEXT[text], span ? SPAN[span] : "ez:w-full", className)}>
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className="ez:flex ez:h-lh ez:items-center">
            <span className={cn(bar, "ez:h-[1em] ez:rounded-sm", count > 1 && i === count - 1 ? "ez:w-[61%]" : "ez:w-full")} />
          </span>
        ))}
      </span>
    );
  }
  const shapes = {
    block: "ez:h-4 ez:w-full ez:rounded-sm",
    media: "ez:aspect-photo ez:w-full ez:rounded-md",
    circle: "ez:size-10 ez:rounded-full",
    badge: "ez:h-lh ez:w-[3em] ez:rounded-chip ez:text-site-badge",
  } as const;
  return <span aria-hidden="true" data-slot="skeleton" data-shape={shape} className={cn(bar, shapes[shape], className)} />;
}

export function SkeletonList({ rows = 4, media = false, className }: { rows?: number; media?: boolean; className?: string }) {
  return (
    <div aria-busy="true" data-slot="skeleton-list" className={cn("ez:grid ez:gap-5 ez:py-2", className)}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="ez:flex ez:items-center ez:gap-4">
          {media && <Skeleton className="ez:size-16 ez:shrink-0 ez:rounded-md" />}
          <div className="ez:grid ez:min-w-0 ez:flex-1 ez:gap-1">
            <Skeleton shape="text" text="item" span="long" className="ez:max-w-full" />
            <Skeleton shape="text" text="small" span="mid" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonDetail({ media = true, lines = 3, className }: { media?: boolean; lines?: number; className?: string }) {
  return (
    <div aria-busy="true" data-slot="skeleton-detail" className={cn("ez:grid ez:gap-6 ez:py-2", className)}>
      {media && <Skeleton shape="media" />}
      <div className="ez:grid ez:gap-3">
        <Skeleton shape="text" text="heading" span="long" className="ez:max-w-full" />
        <Skeleton shape="text" lines={lines} />
      </div>
    </div>
  );
}
