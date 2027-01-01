import { EmptyState } from "../../components/empty-state";
import { SkeletonList } from "../../components/skeleton";
import type { FormAction } from "../../types";
import { AnchorTabs } from "../anchor-tabs";
import { ReviewWriteList, type ReviewWriteRow } from "../review-form";
import { MyReviewList, type MyReview } from "./my-review-list";

export type MyReviewsTab = "write" | "written";

export function MyReviews({
  tab = "write",
  href,
  word = "후기",
  writable,
  reviews,
  createAction,
  appealAction,
}: {
  tab?: MyReviewsTab;
  href: string;
  word?: string;
  writable?: ReviewWriteRow[];
  reviews?: MyReview[];
  createAction: FormAction;
  appealAction: FormAction;
}) {
  const written = `${href}?tab=written`;
  const tabs = (
    <AnchorTabs
      label={word}
      current={tab === "written" ? written : href}
      items={[
        { href, label: `작성할 ${word}`, count: writable?.length },
        { href: written, label: `작성한 ${word}`, count: reviews?.length },
      ]}
    />
  );
  if (!writable || !reviews) {
    return (
      <div data-slot="my-reviews" className="ez:grid ez:md:max-w-180">
        {tabs}
        <div className="ez:pt-4">
          <SkeletonList media />
        </div>
      </div>
    );
  }
  return (
    <div data-slot="my-reviews" className="ez:grid ez:md:max-w-180">
      {tabs}
      {tab === "written" ? (
        reviews.length ? (
          <MyReviewList items={reviews} appealAction={appealAction} />
        ) : (
          <EmptyState title={`작성한 ${word} 없음`} />
        )
      ) : (
        <ReviewWriteList items={writable} action={createAction} word={word} empty={<EmptyState title={`작성할 ${word} 없음`} />} />
      )}
    </div>
  );
}
