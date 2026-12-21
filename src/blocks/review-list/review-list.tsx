import { StarRow } from "../../components/star-row";
import { kstDate } from "../../utils/format";
import { countSup, figure } from "../../utils/styles";
import { lineList } from "../parts/line-item";
import { ReviewPhotos } from "../review-card";

export type ReviewItem = {
  id: string;
  rating: number;
  body: string;
  reply?: string | null;
  created_at: string;
  author?: string | null;
  option?: string | null;
  photos?: string[] | null;
};

export function ReviewList({
  count = 0,
  average,
  items,
  title = "리뷰",
}: {
  count?: number;
  average?: number | null;
  items: ReviewItem[];
  title?: string;
}) {
  const total = Math.max(count, items.length);
  const mean = !total ? null : (average ?? (items.length ? items.reduce((sum, r) => sum + r.rating, 0) / items.length : null));
  return (
    <section data-slot="review-list" id="reviews" aria-label={title} className="ez:mx-[calc(50%-50vw)] ez:bg-surface-alt ez:text-fg">
      <div className="ez:mx-auto ez:grid ez:max-w-wrap ez:gap-10 ez:px-page ez:py-16 ez:lg:grid-cols-[180px_minmax(0,1fr)] ez:lg:gap-6 ez:lg:py-24">
        <div className="ez:flex ez:flex-col ez:items-start ez:gap-7">
          <h2 className="ez:m-0 ez:text-site-section">
            {title}
            {total > 0 && <span className={countSup}>{total}</span>}
          </h2>
          {mean !== null && (
            <div className="ez:flex ez:items-baseline ez:gap-4">
              <span className={`${figure} ez:text-site-figure-xl`}>{mean.toFixed(1)}</span>
              <StarRow rating={mean} />
            </div>
          )}
        </div>
        <div className="ez:grid ez:content-start">
          {!items.length && <p className="ez:m-0 ez:border-0 ez:border-t ez:border-solid ez:border-site-field ez:py-7 ez:text-muted">{title} 없음</p>}
          <ul className={lineList}>
            {items.map((r) => (
              <li key={r.id} className="ez:grid ez:gap-2.5 ez:border-0 ez:border-t ez:border-solid ez:border-site-field ez:py-7">
                <div className="ez:flex ez:flex-wrap ez:items-center ez:gap-x-3 ez:text-site-small">
                  <StarRow rating={r.rating} />
                  <span>{r.rating.toFixed(1)}</span>
                  <span className="ez:text-muted">{[r.author, kstDate(r.created_at)].filter(Boolean).join(" · ")}</span>
                  {r.option && <span className="ez:text-muted">{r.option}</span>}
                </div>
                <p className="ez:m-0 ez:whitespace-pre-line">{r.body}</p>
                <ReviewPhotos photos={r.photos} />
                {r.reply && (
                  <p className="ez:m-0 ez:ml-3 ez:rounded-sm ez:bg-surface ez:px-4 ez:py-3 ez:text-site-small">
                    <span>판매자</span> {r.reply}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
