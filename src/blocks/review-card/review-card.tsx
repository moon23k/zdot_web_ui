import { Photo } from "../../components/photo";
import { StarRow } from "../../components/star-row";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";
import { Bar, BlankStars, Lines } from "../parts/blank";

export type Review = { rating: number; body: string; name: string; date?: string; product?: string | null; photos?: string[] | null };

export type ReviewProduct = { name: string; cover_url?: string | null };

export const REVIEW_PHOTO_MAX = 4;

export function ReviewPhotos({ photos, max = REVIEW_PHOTO_MAX, className }: { photos?: (string | null | undefined)[] | null; max?: number; className?: string }) {
  const shown = (photos ?? []).filter((src): src is string => Boolean(src)).slice(0, max);
  if (!shown.length) return null;
  return (
    <ul data-slot="review-photos" className={cn("ez:m-0 ez:flex ez:list-none ez:gap-2 ez:p-0", className)}>
      {shown.map((src, i) => (
        <li key={`${src}-${i}`} className="ez:w-24 ez:min-w-0 ez:shrink">
          <Photo src={src} alt="" sizes="96px" tone={i} className="ez:aspect-square ez:rounded-sm" />
        </li>
      ))}
    </ul>
  );
}

export function ReviewMeta({
  product,
  name,
  date,
  tone,
  subClassName = "ez:text-muted",
  stackMd = false,
  className,
}: {
  product?: ReviewProduct | null;
  name?: string | null;
  date?: string | null;
  tone?: number;
  subClassName?: string;
  stackMd?: boolean;
  className?: string;
}) {
  return (
    <span data-slot="review-meta" className={cn("ez:flex ez:min-w-0 ez:items-center ez:gap-x-3.5", className)}>
      {product && <Photo src={product.cover_url ?? null} alt="" sizes="52px" tone={tone} iconClassName="ez:hidden" className="ez:size-13 ez:shrink-0 ez:rounded-sm" />}
      <span className="ez:flex ez:min-w-0 ez:flex-col ez:text-site-small">
        {product && (
          <span data-script={scriptOf(product.name)} className="ez:truncate ez:text-fg">
            {product.name}
          </span>
        )}
        {(name || date) && (
          <span className={cn("ez:flex ez:min-w-0", stackMd && "ez:md:flex-col ez:lg:flex-row", subClassName)}>
            {name && <span data-script={scriptOf(name)} className="ez:min-w-0 ez:truncate">{name}</span>}
            {date && <span className="ez:num ez:shrink-0">{name && <span className={stackMd ? "ez:md:hidden ez:lg:inline" : undefined}>{"\u00a0· "}</span>}{date}</span>}
          </span>
        )}
      </span>
    </span>
  );
}

export function ReviewCard({
  review,
  product,
  tone,
  className,
}: {
  review: Review | null;
  product?: ReviewProduct | null;
  tone?: number;
  className?: string;
}) {
  return (
    <article data-slot="review-card" className={cn("ez:flex ez:flex-col ez:gap-5 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:py-8", className)}>
      {review ? <StarRow rating={review.rating} /> : <BlankStars />}
      {review ? (
        <p data-el="body" data-script={scriptOf(review.body)} className="ez:m-0 ez:min-h-18.5 ez:text-site-item ez:font-normal">
          {review.body}
        </p>
      ) : (
        <Lines />
      )}
      {review && <ReviewPhotos photos={review.photos} max={3} />}
      {review ? (
        <ReviewMeta product={product} name={review.name} date={review.date} tone={tone} />
      ) : (
        <span className="ez:text-site-small">
          <Bar size="short" />
        </span>
      )}
    </article>
  );
}
